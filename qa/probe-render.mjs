/* ═══════════════════════════════════════════════════════════════════
   qa/probe-render.mjs — the render probe: the one instrument that reads
   what the compositor actually returns. NOT in the zero-dep verify path
   — playwright resolves from a sibling install (Lab/corvus) or a global
   one; when it cannot, this prints SKIP and names what went unrun
   (a SKIP is never a pass).

   THE PROBE SERVES dist/ OVER LOCAL HTTP, deliberately: Chromium blocks
   CSS mask fetches on file:// (opaque origin), which made the masthead
   glyph render empty under a file:// probe while being fine deployed —
   a probe manufacturing the defect it looks for. Measured 2026-08-12.

   node qa/probe-render.mjs
   → qa/shots/*.png + computed-typography readout + the masthead
     flex-row assertion (the scout's known defect, pinned here).
   ═══════════════════════════════════════════════════════════════════ */
import { fileURLToPath } from "node:url";
import { dirname, join, extname } from "node:path";
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
let chromium;
try {
  const req = createRequire(join(ROOT, "..", "corvus", "package.json"));
  ({ chromium } = req("playwright"));
} catch {
  try { ({ chromium } = await import("playwright")); }
  catch {
    console.log("SKIP probe-render — playwright unresolvable from ../corvus or globally.");
    console.log("     UNRUN, not a pass: both-theme screenshots · computed typography · masthead flex-row · glyph asset.");
    process.exit(0);
  }
}

const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = createServer((q, s) => {
  const p = q.url.split("?")[0];
  const f = join(ROOT, "dist", p === "/" ? "index.html" : decodeURIComponent(p));
  try { s.writeHead(200, { "content-type": MIME[extname(f)] || "application/octet-stream" }); s.end(readFileSync(f)); }
  catch { s.writeHead(404); s.end(); }
});
await new Promise((res) => srv.listen(0, res));
const BASE = `http://localhost:${srv.address().port}`;
const url = (p, theme) => `${BASE}/${p}${theme ? `?theme=${theme}` : ""}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
let failed = 0;
const say = (ok, msg) => { console.log(`  ${ok ? "PASS" : "FAIL"}  ${msg}`); if (!ok) failed++; };

for (const [file, theme, shot] of [
  ["index.html", null, "index-aurora.png"],
  ["index.html", "feather", "index-feather.png"],
  ["hear-him.html", null, "hear-him-aurora.png"],
  ["hear-him.html", "feather", "hear-him-feather.png"],
]) {
  await page.goto(url(file, theme), { waitUntil: "networkidle" });
  await page.waitForTimeout(400); /* let transitions settle — a probe that
    measures a transitioned element too early manufactures its defect */
  await page.screenshot({ path: join(ROOT, "qa/shots", shot), fullPage: true });
  console.log(`  shot  qa/shots/${shot}`);
}

/* computed readouts on the front door, Aurora */
await page.goto(url("index.html"), { waitUntil: "networkidle" });
const r = await page.evaluate(async () => {
  const cs = (el) => getComputedStyle(el);
  const bar = document.querySelector(".masthead .bar");
  const p = document.querySelector(".page-prose p");
  const h1 = document.querySelector("h1");
  const mark = await fetch("assets/mark/corvus-mark.svg").then((x) => x.status).catch(() => 0);
  return {
    barFlexDir: cs(bar).flexDirection, barDisplay: cs(bar).display,
    proseFont: cs(p).fontFamily.split(",")[0], proseSize: cs(p).fontSize,
    proseLeading: cs(p).lineHeight, proseWidthPx: p.getBoundingClientRect().width,
    proseMaxW: cs(p).maxWidth,
    h1Font: cs(h1).fontFamily.split(",")[0], h1Size: cs(h1).fontSize,
    glyphW: document.querySelector(".glyph").getBoundingClientRect().width,
    markStatus: mark,
    aurBg: cs(document.body).backgroundColor,
  };
});
say(r.barDisplay === "flex" && r.barFlexDir === "row", `masthead .bar lays out flex-row (was the scout's stacking defect) — display:${r.barDisplay}, direction:${r.barFlexDir}`);
say(r.markStatus === 200 && r.glyphW > 0, `masthead glyph asset serves (HTTP ${r.markStatus}) and boxes ${r.glyphW.toFixed(1)}px — paint confirmed by eye in the shots`);
const sizePx = parseFloat(r.proseSize);
const chPx = await page.evaluate(() => {
  const p = document.querySelector(".page-prose p");
  const s = document.createElement("span"); s.textContent = "0";
  s.style.position = "absolute"; s.style.visibility = "hidden"; p.appendChild(s);
  const w = s.getBoundingClientRect().width; s.remove(); return w;
});
const measureCh = r.proseWidthPx / chPx;
say(measureCh >= 60 && measureCh <= 70, `reading measure ${measureCh.toFixed(1)}ch — the 60–70ch band is the district's named bar (cap ${r.proseMaxW}, rendered ${r.proseWidthPx.toFixed(0)}px)`);
const leading = parseFloat(r.proseLeading) / sizePx;
say(leading >= 1.5, `reading leading ${leading.toFixed(2)} at ${r.proseSize} ${r.proseFont} — generous (>= 1.5)`);
say(/Bricolage/.test(r.h1Font), `apex heading rides the display face (${r.h1Font} at ${r.h1Size})`);

/* theme parity is a rendered fact, not just a token claim */
await page.goto(url("index.html", "feather"), { waitUntil: "networkidle" });
const feaBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
say(feaBg !== r.aurBg, `the two themes render distinct grounds (aurora ${r.aurBg} vs feather ${feaBg})`);

await browser.close();
srv.close();
console.log(failed ? `probe: ${failed} FAILURE(s)` : "probe: all rendered assertions hold");
process.exit(failed ? 1 : 0);
