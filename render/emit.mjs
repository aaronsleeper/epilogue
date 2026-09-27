#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   render/emit.mjs — the Epilogue site emitter. Zero dependencies.

   node render/emit.mjs        # wireframes/*.md → dist/*.html + assets

   THE MANIFEST IS DERIVED, NEVER TYPED: the set of pages is the set of
   wireframe files, so a depth link resolves against what actually exists
   (closed-set-discovery: the discovery set is enumerated from the tree,
   not hand-maintained — it cannot silently trail the site).

   ALL-OR-NOTHING: every page renders in memory before anything is
   written, so a refusal on page 3 never leaves a half-updated dist/.

   NEVER EDIT dist/ BY HAND — fix the wireframe or the renderer and
   re-emit (no-build-output).

   THE VERIFY REFLEX RIDES THE EMIT (I11 M2): after writing, the emitter
   runs qa/check.mjs's gates itself. Emitting and verifying are one act.
   ═══════════════════════════════════════════════════════════════════ */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, basename } from "node:path";
import { renderPage } from "./wireframe.mjs";
import { runChecks } from "../qa/check.mjs";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const WIRE = join(ROOT, "wireframes");
const DIST = join(ROOT, "dist");
const VENDOR = join(ROOT, "vendor", "corvus");

const files = readdirSync(WIRE).filter((f) => f.endsWith(".md")).sort();
if (!files.length) {
  console.error("emit: wireframes/ holds no .md files — nothing exists to emit (not a pass)");
  process.exit(2);
}
const pages = files.map((f) => basename(f, ".md"));

/* render all in memory; refuse before any write */
const out = [];
let failed = 0;
for (const f of files) {
  const slug = basename(f, ".md");
  try {
    out.push([`${slug}.html`, renderPage(readFileSync(join(WIRE, f), "utf8"), { slug, pages })]);
    console.log(`  rendered  ${slug}.html`);
  } catch (e) {
    failed++;
    console.error(`  REFUSED   ${f}\n            → ${e.message}`);
  }
}
if (failed) {
  console.error(`emit: ${failed} page(s) refused — nothing written`);
  process.exit(1);
}

/* write dist fresh: pages + the vendored brand bundle */
rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, "assets"), { recursive: true });
for (const [name, html] of out) writeFileSync(join(DIST, name), html);
for (const a of ["brand.css", "brand.js", "proof-page.css"])
  cpSync(join(VENDOR, a), join(DIST, "assets", a));
cpSync(join(ROOT, "writing.css"), join(DIST, "assets", "writing.css"));
cpSync(join(VENDOR, "mark"), join(DIST, "assets", "mark"), { recursive: true });
console.log(`emit: ${out.length} pages + assets → dist/`);

/* the verify reflex — emit runs the gates itself */
const ok = runChecks(ROOT);
process.exit(ok ? 0 : 1);
