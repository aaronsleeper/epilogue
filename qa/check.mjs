/* ═══════════════════════════════════════════════════════════════════
   qa/check.mjs — the writing district's gate suite. Zero dependencies.

   node qa/check.mjs           # gates over the repo + built dist/

   EVERY GATE CARRIES AN INLINE PLANTED-VIOLATION PROOF that runs before
   the gate does (plant → must FIRE; escape valve → must PASS). A gate
   that cannot fail is not a gate — the vacuous pass is the failure this
   suite is built to refuse (Corvus digest 13; invariant-tripwires).

   NULL-RESULT CONTRACT: any enumerator that can come up empty says
   which of these it means — "nothing exists (by design)" / "nothing
   matched my bound" / "I could not read it". A bare silent pass over
   nothing is never printed.
   ═══════════════════════════════════════════════════════════════════ */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

/* ── detectors (pure, provable) ─────────────────────────────────── */

/* Gate 1 — a district stylesheet, should one ever exist, inherits the
   Corvus token foundation: no hex, no raw font-size/border-radius px,
   no token definitions (a :root / [data-theme] block here would be a
   second, competing token source — theme parity is inherited BY
   CONSTRUCTION only while the district defines nothing). */
export function cssViolations(css) {
  const f = [];
  if (/#[0-9a-fA-F]{3,8}\b/.test(css)) f.push("raw hex value (compose var(--*), never a hex)");
  if (/(?:font-size|border-radius)\s*:\s*[\d.]+(?:px|rem|em)/.test(css)) f.push("raw dimension (compose the --text-*/--radius-* tiers)");
  if (/:root\s*\{|\[data-theme/.test(css)) f.push("token definition block (the district inherits Corvus's foundation; it defines no tokens)");
  return f;
}

/* Gate 2 — emitted pages compose REGISTERED canon only: no <style>, no
   class outside the composition set. The set is enforcement-side: an
   unknown class FAILS LOUDLY (it never silently passes as unchecked). */
export const REGISTERED_CLASSES = new Set([
  // brand core (brand.css)
  "masthead", "wrap", "bar", "brandmark", "glyph", "folio", "tick",
  "toggle", "dot", "skip-link", "rail", "h1", "lede", "eyebrow",
  "block", "grid", "panel", "chip", "foot",
  // vendored shared page shell (proof-page.css)
  "page", "page-head", "page-prose", "page-subhead", "page-subhead--wide",
]);
export const styleTagPresent = (html) => /<style[\s>]/i.test(html);
export function unregisteredClasses(html) {
  const found = new Set();
  for (const m of html.matchAll(/class="([^"]*)"/g))
    for (const c of m[1].split(/\s+/)) if (c && !REGISTERED_CLASSES.has(c)) found.add(c);
  return [...found];
}

/* Gate 3 — every internal .html href resolves to an emitted page (the
   depth-link floor re-checked at the artifact, one moment after M2). */
export function danglingHrefs(html, pageFiles) {
  const bad = [];
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const h = m[1];
    if (/^(https?:|#|mailto:)/.test(h) || !h.endsWith(".html")) continue;
    if (!pageFiles.includes(h)) bad.push(h);
  }
  return bad;
}

/* Gate 4 — exactly one apex heading per page. */
export const h1Count = (html) => (html.match(/<h1[\s>]/g) || []).length;

/* Gate 5 — the a11y floor is present in the artifact: skip link, its
   target, a lang. Composed by page-shell (M2); this is the M3 belt. */
export function a11yFindings(html) {
  const f = [];
  if (!/class="skip-link"/.test(html)) f.push("no skip link");
  if (!/<main class="page" id="main"/.test(html)) f.push("no main#main skip target");
  if (!/<html lang=/.test(html)) f.push("no lang attribute");
  return f;
}

/* ── inline proofs — run first, every run ───────────────────────── */
function prove() {
  const cases = [
    ["gate1 plant: hex fires", cssViolations("a{color:#fff}").length > 0],
    ["gate1 plant: raw font-size fires", cssViolations("p{font-size:13px}").length > 0],
    ["gate1 plant: token block fires", cssViolations(":root{--x:1px}").length > 0],
    ["gate1 valve: var() composition passes", cssViolations("p{color:var(--ink);font-size:var(--text-body)}").length === 0],
    ["gate2 plant: <style> fires", styleTagPresent("<style>p{}</style>")],
    ["gate2 plant: unregistered class fires", unregisteredClasses('<div class="epi-rogue panel">').length === 1],
    ["gate2 valve: registered classes pass", unregisteredClasses('<div class="wrap bar"><i class="chip">').length === 0],
    ["gate3 plant: dangling href fires", danglingHrefs('<a href="nope.html">', ["index.html"]).length === 1],
    ["gate3 valve: resolving + external pass", danglingHrefs('<a href="index.html"><a href="https://x.y/a.html">', ["index.html"]).length === 0],
    ["gate4 plant: zero h1 fires", h1Count("<h2>x</h2>") === 0],
    ["gate4 plant: two h1 fires", h1Count("<h1>a</h1><h1>b</h1>") === 2],
    ["gate5 plant: missing skip link fires", a11yFindings("<html lang='en'><main class=\"page\" id=\"main\">").includes("no skip link")],
    ["gate5 valve: full floor passes", a11yFindings('<html lang="en"><a class="skip-link"><main class="page" id="main">').length === 0],
  ];
  const bad = cases.filter(([, ok]) => !ok);
  if (bad.length) {
    for (const [name] of bad) console.error(`  PROOF FAILED  ${name} — a gate lost its teeth; fix the detector before trusting any result below`);
    return false;
  }
  console.log(`  proofs    ${cases.length}/${cases.length} planted violations fire; escape valves pass`);
  return true;
}

/* ── the run ────────────────────────────────────────────────────── */
export function runChecks(ROOT) {
  let ok = prove();
  const say = (g, pass, msg) => { console.log(`  ${pass ? "PASS" : "FAIL"}      ${g} — ${msg}`); if (!pass) ok = false; };

  /* gate 1 — district sheets */
  const sheets = [];
  (function walk(d) {
    for (const e of readdirSync(d)) {
      const p = join(d, e);
      if (["vendor", "dist", "node_modules", ".git"].includes(e)) continue;
      if (statSync(p).isDirectory()) walk(p);
      else if (e.endsWith(".css")) sheets.push(p);
    }
  })(ROOT);
  if (!sheets.length) {
    say("district-css", true, "0 district stylesheets found — BY DESIGN (the family composes canon and authors no CSS); gate arms the day one appears");
  } else {
    for (const s of sheets) {
      const v = cssViolations(readFileSync(s, "utf8"));
      say("district-css", v.length === 0, `${s.slice(ROOT.length + 1)}${v.length ? ": " + v.join("; ") : " clean"}`);
    }
  }

  /* gates 2–5 — the built artifact */
  const DIST = join(ROOT, "dist");
  const pages = existsSync(DIST) ? readdirSync(DIST).filter((f) => f.endsWith(".html")) : [];
  if (!pages.length) {
    say("dist", false, "dist/ holds no pages — nothing was emitted, so gates 2–5 ran over NOTHING (not a pass); run node render/emit.mjs");
  } else {
    for (const p of pages) {
      const html = readFileSync(join(DIST, p), "utf8");
      const un = unregisteredClasses(html);
      say("canon-composition", !styleTagPresent(html) && un.length === 0,
        `${p}${styleTagPresent(html) ? ": <style> tag emitted" : ""}${un.length ? ": unregistered class(es) " + un.join(", ") : " — registered canon only"}`);
      const dang = danglingHrefs(html, pages);
      say("depth-links", dang.length === 0, `${p}${dang.length ? ": dangling " + dang.join(", ") : " — every edge resolves"}`);
      say("apex-heading", h1Count(html) === 1, `${p} — ${h1Count(html)} h1`);
      const a11y = a11yFindings(html);
      say("a11y-floor", a11y.length === 0, `${p}${a11y.length ? ": " + a11y.join("; ") : " — skip link + target + lang"}`);
    }
  }

  /* gate 6 — vendored bundle currency (WARN, a re-vendor target, never
     a commit blocker: upstream Corvus moving is expected, not a defect) */
  const UP = join(ROOT, "..", "corvus");
  const map = [["brand.css", "brand.css"], ["brand.js", "brand.js"],
    ["proof-page.css", "proof-surface/proof-page.css"], ["mark/corvus-mark.svg", "mark/corvus-mark.svg"]];
  if (!existsSync(UP)) {
    console.log("  SKIP      vendor-verbatim — upstream Lab/corvus not present beside this repo; currency UNCHECKED (not a pass). The vendored copy still serves.");
  } else {
    for (const [v, u] of map) {
      const a = createHash("sha256").update(readFileSync(join(ROOT, "vendor/corvus", v))).digest("hex");
      const b = createHash("sha256").update(readFileSync(join(UP, u))).digest("hex");
      if (a === b) console.log(`  PASS      vendor-verbatim — ${v} byte-identical to upstream`);
      else console.log(`  WARN      vendor-verbatim — ${v} drifted from Lab/corvus/${u}: upstream moved; re-vendor (never hand-merge)`);
    }
  }

  console.log(ok ? "check: all gates hold" : "check: FAILURES above");
  return ok;
}

/* CLI */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
  process.exit(runChecks(ROOT) ? 0 : 1);
}
