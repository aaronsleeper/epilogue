/* ═══════════════════════════════════════════════════════════════════
   render/page-shell.mjs — THE EMITTED PAGE SHELL for the Epilogue site,
   the writing district's re-realization of Corvus's H9 partial
   (Lab/corvus/proof-surface — same shape, adapted paths).

   WHAT IT PREVENTS: per-page a11y and asset omissions. The skip link is
   emitted by bodyOpen(), which every caller uses to open <body> — so a
   page built through this partial cannot omit it (I11 forcing moment M2:
   composed in, not gated after the fact).

   PATHS: the emitted site is FLAT (dist/*.html) with one assets/ dir the
   emitter fills from vendor/corvus/, so every href here is relative to
   the page and identical on every page. brand.css's own mark mask
   (mask:url(mark/corvus-mark.svg)) resolves against the STYLESHEET, so
   the mark lives at assets/mark/corvus-mark.svg.
   ═══════════════════════════════════════════════════════════════════ */

/* The four brand faces, one CDN request, display=swap — Corvus canon
   (each --font-* token in brand.css carries its measured fallback stack,
   so a blocked CDN degrades to a defensible equivalent, not another brand). */
const FONT_HREF = "https://fonts.googleapis.com/css2"
  + "?family=Bricolage+Grotesque:opsz,wght@12..96,400..700"
  + "&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400"
  + "&family=Instrument+Serif:ital@1"
  + "&family=Space+Mono:ital,wght@0,400;0,700;1,400"
  + "&display=swap";

/* Always loaded, in cascade order: brand core → the vendored shared page
   shell → the district's own sheet (one rule; see writing.css's header —
   the district otherwise authors no CSS, per WRITING-INDEX.md). */
const BASE_SHEETS = ["assets/brand.css", "assets/proof-page.css", "assets/writing.css"];

/** The full <!doctype>→</head> block. `title` arrives already escaped. */
export function docHead({ title, sheets = [] }) {
  const links = [...BASE_SHEETS, ...sheets]
    .map((href) => `<link rel="stylesheet" href="${href}">`).join("\n");
  return `<!doctype html>
<html lang="en" data-theme="aurora">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<link rel="icon" href="assets/mark/corvus-mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONT_HREF}" rel="stylesheet">
${links}
</head>`;
}

/* The skip link — visually hidden until focused, never display:none
   (that would remove it from the tab order, the one thing it exists for).
   .skip-link lives in brand.css; this partial only composes it. */
export const skipLink = () => `<a class="skip-link" href="#main">Skip to content</a>`;

/** Opens <body> with the a11y floor composed in — the skip link FIRST,
    then the interference rail. Every caller pairs this with
    `<main id="main">` (the skip target). */
export const bodyOpen = () => `<body>
${skipLink()}
<div class="rail" id="rail"></div>`;
