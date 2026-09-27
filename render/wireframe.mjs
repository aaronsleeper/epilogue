/* ═══════════════════════════════════════════════════════════════════
   render/wireframe.mjs — THE EPILOGUE WIREFRAME FAMILY.
   First consumer of the Corvus WRITING DISTRICT (reading-first surfaces:
   Epilogue now; articles/wiki later). One markdown wireframe in reading
   order → one HTML page, composed ENTIRELY from Corvus canon.

   THE LOAD-BEARING PRIMITIVE is the depth link: `[label](slug)` is a
   resolvable edge in the site's page tree. The manifest of pages is
   DERIVED from the wireframe directory by the emitter — never hand-typed
   — and a link to a page that does not exist REFUSES at emit. That is
   what makes "every deep end is one link away" checkable rather than
   hoped.

   THE VOCABULARY IS CLOSED: an unregistered directive refuses to emit.
   Adding one is a deliberate act — CODIFICATION walk (Lab/corvus) +
   handler here + a falsify.mjs case + a WRITING-INDEX.md row.

   THIS FILE AUTHORS NO CSS AND NO CLASS. Every class name it composes is
   Corvus brand core (brand.css) or the vendored shared page shell
   (proof-page.css). The district's design IS that restraint — see
   WRITING-INDEX.md § The district authors no CSS.

   THE PAGE CONTRACT (enforced, M2 — a page cannot emit without it):
     masthead FIRST · opening SECOND (exactly one — the single apex h1)
     · foot LAST. The cc-front defect class (a page shipping 20% of its
     length heading-less) is impossible by construction here.
   ═══════════════════════════════════════════════════════════════════ */

/* ── parser — the same contract as Corvus's generic family ── */
function parseAttrs(s) {
  const attrs = {};
  for (const m of (s || "").matchAll(/([\w-]+)(?:="([^"]*)")?/g)) attrs[m[1]] = m[2] ?? true;
  return attrs;
}

export function parse(src) {
  const blocks = [];
  let cur = null, inComment = false;
  for (const line of src.split("\n")) {
    if (!cur && inComment) { if (/-->\s*$/.test(line)) inComment = false; continue; }
    if (!cur && /^<!--/.test(line.trim())) { if (!/-->\s*$/.test(line)) inComment = true; continue; }
    const open = line.match(/^:::([\w-]+)(?:\{(.*)\})?\s*$/);
    if (open && !cur) { cur = { name: open[1], attrs: parseAttrs(open[2]), body: [] }; continue; }
    if (/^:::\s*$/.test(line) && cur) { blocks.push(cur); cur = null; continue; }
    if (cur) cur.body.push(line);
    else if (line.trim())
      throw new Error(`wireframe: content outside a directive block: "${line.slice(0, 60)}"`);
  }
  if (inComment) throw new Error("wireframe: unclosed HTML comment");
  if (cur) throw new Error(`wireframe: unclosed :::${cur.name}`);
  return blocks;
}

/* ── text helpers ── */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paras = (body) => body.join("\n").split(/\n{2,}/)
  .map((p) => p.replace(/\n/g, " ").trim()).filter(Boolean);

/* ── the DEPTH LINK — the district's first-class edge ──
   `[label](slug)` resolves against the derived site manifest; a door
   that opens onto nothing is the half-state this family refuses. ── */
function depthHref(ctx, slug) {
  if (!ctx.pages.includes(slug))
    throw new Error(`wireframe: depth link -> "${slug}" names no page in the site (pages: ${ctx.pages.join(", ")}) — a door that opens onto nothing is the half-state this family refuses`);
  return `${slug}.html`;
}
/* inline register: **bold** · `code` · the depth link. Deliberately
   minimal — growing it is a canon change, not a parser default. */
const inline = (ctx, s) => esc(s)
  .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
  .replace(/`([^`\n]+)`/g, (_, c) => `<code>${c}</code>`)
  .replace(/\[([^\]]+)\]\(([a-z0-9-]+)\)/g, (_, label, slug) =>
    `<a href="${depthHref(ctx, slug)}">${label}</a>`);

const prose = (ctx, ps) =>
  `<div class="page-prose">${ps.map((p) => `<p>${inline(ctx, p)}</p>`).join("")}</div>`;
const subhead = (t) => `<h2 class="page-subhead page-subhead--wide">${esc(t)}</h2>`;

/* ── the handlers — each composes canon and enforces its own contract ── */
export const HANDLERS = {
  /* Standing orientation chrome: what this place is (brandmark), who is
     speaking, which system it belongs to. Composes brand core's canonical
     masthead arrangement — `.wrap.bar` ON ONE ELEMENT is what lays the
     row out (`.masthead .bar` owns the flex row; the scout's vertical-
     stack defect was a masthead composed with `.wrap` alone). */
  masthead(ctx, b) {
    for (const k of ["title", "by", "system"]) if (!b.attrs[k])
      throw new Error(`wireframe: :::masthead needs ${k}=`);
    return `<header class="masthead">
  <div class="wrap bar">
    <div class="brandmark"><span class="glyph" aria-hidden="true"></span>${esc(b.attrs.title)}</div>
    <div class="folio">
      <span class="tick">${esc(b.attrs.by)}</span><span>${esc(b.attrs.system)}</span>
      <button class="toggle" id="toggle" aria-label="Switch theme"><span class="dot"></span><span id="toggle-label">Aurora</span></button>
    </div>
  </div>
</header>`;
  },

  /* The page's opening region — the single apex h1, an optional accent
     eyebrow, at most ONE lede paragraph (.lede is a compressed thesis,
     not a second hero). Required on every page, directly after masthead. */
  opening(ctx, b) {
    if (!b.attrs.title) throw new Error("wireframe: :::opening needs title=");
    const ps = paras(b.body);
    if (ps.length > 1) throw new Error(`wireframe: :::opening carries ${ps.length} paragraphs — .lede is a compressed thesis, not a second hero`);
    const eyebrow = b.attrs.eyebrow ? `\n  <p class="eyebrow">${esc(b.attrs.eyebrow)}</p>` : "";
    const lede = ps.length ? `\n  <p class="lede">${inline(ctx, ps[0])}</p>` : "";
    return `<div class="page-head">${eyebrow}
  <h1 class="h1">${esc(b.attrs.title)}</h1>${lede}
</div>`;
  },

  /* Multi-paragraph reading prose, paragraphs PRESERVED. Renders BARE
     (no section frame): running prose is continuation of the page's
     flow, not a new hairline-ruled region — .block's rule + section
     rhythm belong to heading-bearing regions only. */
  prose(ctx, b) {
    const ps = paras(b.body);
    if (!ps.length) throw new Error("wireframe: :::prose carries no paragraphs");
    return prose(ctx, ps);
  },

  /* ── THE DOORS — the district's index shape, first-class ──
     A door: a named way in, one line of what is behind it, and the page
     that holds it. Rows are `- [label](slug) — body`. The contract:
       · every door resolves to a real page (depthHref)
       · every door carries a body (a bare link is not a door)
       · a doors block carries 2..5 doors (one is a link; six is a nav)
     Composes brand core ONLY: .grid + .panel + the reading register.
     Non-row paragraphs before the first row render as intro prose;
     after the last row, as outro prose. */
  doors(ctx, b) {
    if (!b.attrs.heading) throw new Error("wireframe: :::doors needs heading=");
    const firstRow = b.body.findIndex((l) => /^\s*-\s/.test(l));
    const lastRow = b.body.length - 1 - [...b.body].reverse().findIndex((l) => /^\s*-\s/.test(l));
    const rows = b.body.filter((l) => /^\s*-\s/.test(l)).map((l) => {
      const m = l.replace(/^\s*-\s*/, "").match(/^\[([^\]]+)\]\(([a-z0-9-]+)\)\s+—\s+(.+)$/);
      if (!m) throw new Error(`wireframe: :::doors row is not "[label](slug) — body": "${l.slice(0, 60)}"`);
      const [, label, slug, body] = m;
      return `<article class="panel">
      <h3><a href="${depthHref(ctx, slug)}">${esc(label)}</a></h3>
      <div class="page-prose"><p>${inline(ctx, body)}</p></div>
    </article>`;
    });
    if (rows.length < 2 || rows.length > 5)
      throw new Error(`wireframe: :::doors carries ${rows.length} doors — a doors block is 2..5 (one is a link; six is a navigation menu, which is not this primitive)`);
    const introPs = firstRow === -1 ? [] : paras(b.body.slice(0, firstRow));
    const outroPs = paras(b.body.slice(lastRow + 1));
    return `<section class="block">
  ${subhead(b.attrs.heading)}${introPs.length ? `\n  ${prose(ctx, introPs)}` : ""}
  <div class="grid">
    ${rows.join("\n    ")}
  </div>${outroPs.length ? `\n  ${prose(ctx, outroPs)}` : ""}
</section>`;
  },

  /* A question- or name-headed prose section; `panel` flags a quiet
     bounded surface (the grief-conditional section's register). */
  section(ctx, b) {
    if (!b.attrs.heading) throw new Error("wireframe: :::section needs heading=");
    const inner = prose(ctx, paras(b.body));
    return `<section class="block">
  ${subhead(b.attrs.heading)}
  ${b.attrs.panel ? `<article class="panel">\n    ${inner}\n  </article>` : inner}
</section>`;
  },

  /* The HONEST NOT-YET marker — a door that is not open says so, in
     chrome, before the reader invests (half-state-promises: the demoted
     affordance's plainly-visible label). Composes .chip. */
  status(ctx, b) {
    if (!b.attrs.label) throw new Error("wireframe: :::status needs label=");
    return `<p><span class="chip"><i></i>${esc(b.attrs.label)}</span></p>`;
  },

  /* Brand-core footer only — a page-local foot class is the drift shape
     Corvus digest 8 refuses. Required last on every page. */
  foot(ctx, b) {
    if (!b.attrs.chip) throw new Error("wireframe: :::foot needs chip=");
    return `<footer><div class="page"><div class="foot">
  <span class="chip"><i></i>${esc(b.attrs.chip)}</span>
</div></div></footer>`;
  },
};

/* ── the page contract + assembly ── */
export function renderPage(src, { slug, pages }) {
  const blocks = parse(src);
  const page = blocks.find((b) => b.name === "page");
  if (!page) throw new Error("wireframe: no :::page head block");
  if (!page.attrs.title) throw new Error("wireframe: :::page carries no title");
  const ctx = {
    title: page.attrs.title,
    sheets: (page.attrs.sheets || "").split(",").map((s) => s.trim()).filter(Boolean),
    slug, pages,
  };
  const rest = blocks.filter((b) => b !== page);

  for (const b of rest) if (!HANDLERS[b.name])
    throw new Error(`wireframe: no handler for :::${b.name} — the vocabulary is closed; add the pattern deliberately (CODIFICATION walk + handler + falsify case + WRITING-INDEX row)`);

  /* masthead FIRST · opening SECOND (exactly one) · foot LAST */
  if (rest.length < 3 || rest[0].name !== "masthead")
    throw new Error("wireframe: :::masthead must be the first block — every page carries who-is-speaking chrome");
  const openings = rest.filter((b) => b.name === "opening");
  if (openings.length !== 1)
    throw new Error(`wireframe: a page carries exactly one :::opening (found ${openings.length}) — the single apex heading is the contract`);
  if (rest[1].name !== "opening")
    throw new Error("wireframe: :::opening must directly follow :::masthead — a page never runs content above its own heading");
  if (rest[rest.length - 1].name !== "foot")
    throw new Error("wireframe: :::foot must be the last block");
  if (rest.filter((b) => b.name === "masthead").length > 1)
    throw new Error("wireframe: one :::masthead per page");

  const masthead = HANDLERS.masthead(ctx, rest[0]);
  const opening = HANDLERS.opening(ctx, rest[1]);
  const foot = HANDLERS.foot(ctx, rest[rest.length - 1]);
  const inner = rest.slice(2, -1).map((b) => HANDLERS[b.name](ctx, b)).join("\n\n  ");

  return `${docHeadRef({ title: esc(ctx.title), sheets: ctx.sheets })}
${bodyOpenRef()}
${masthead}

<main class="page" id="main">
  ${opening}${inner ? `\n\n  ${inner}` : ""}
</main>

${foot}

<script src="assets/brand.js"></script>
</body>
</html>`;
}

/* page-shell is imported indirectly so falsify.mjs can exercise the
   renderer without touching the shell (and the shell stays define-once). */
import { docHead as docHeadRef, bodyOpen as bodyOpenRef } from "./page-shell.mjs";
