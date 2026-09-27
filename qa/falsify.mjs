/* ═══════════════════════════════════════════════════════════════════
   qa/falsify.mjs — the family's refusal harness. Zero dependencies.

   node qa/falsify.mjs

   Each planted violation MUST refuse; the control MUST emit. A renderer
   that emits a planted violation has lost the contract, and the harness
   exits nonzero so the loss is loud (invariant-tripwires: prove every
   gate falsifiable — plant a violation, see it FAIL).
   ═══════════════════════════════════════════════════════════════════ */
import { renderPage } from "../render/wireframe.mjs";

const PAGES = ["index", "hear-him", "the-ideas", "carry-it-forward"];
const head = `:::page{title="T · Epilogue"}\n:::\n`;
const mast = `:::masthead{title="Epilogue" by="Aaron Sleeper" system="Corvus"}\n:::\n`;
const open = `:::opening{title="T"}\n:::\n`;
const foot = `:::foot{chip="Epilogue"}\n:::\n`;
const doors2 = `:::doors{heading="D"}\n- [X](hear-him) — body\n- [Y](the-ideas) — body\n:::\n`;

const cases = [
  // [name, source, mustRefuse]
  ["dangling depth link (door onto nothing)", head + mast + open + `:::doors{heading="D"}\n- [X](no-such-page) — body\n- [Y](the-ideas) — body\n:::\n` + foot, true],
  ["dangling depth link in prose", head + mast + open + `:::prose\nSee [this](missing-page) for more.\n:::\n` + foot, true],
  ["unregistered directive", head + mast + open + `:::hero-banner\nstuff\n:::\n` + foot, true],
  ["bare door, no body", head + mast + open + `:::doors{heading="D"}\n- [X](hear-him)\n- [Y](the-ideas) — body\n:::\n` + foot, true],
  ["one door (below the 2..5 band)", head + mast + open + `:::doors{heading="D"}\n- [X](hear-him) — body\n:::\n` + foot, true],
  ["six doors (above the band = a nav menu)", head + mast + open + `:::doors{heading="D"}\n` + Array(6).fill("- [X](hear-him) — b").join("\n") + `\n:::\n` + foot, true],
  ["content outside a block", head + mast + open + `stray prose\n` + foot, true],
  ["missing opening (heading-less page)", head + mast + doors2 + foot, true],
  ["two openings (two apex regions)", head + mast + open + open + foot, true],
  ["opening with two paragraphs (second hero)", head + mast + `:::opening{title="T"}\nOne.\n\nTwo.\n:::\n` + foot, true],
  ["masthead not first", head + open + mast + foot, true],
  ["missing masthead", head + open + doors2 + foot, true],
  ["foot not last", head + mast + open + foot + doors2, true],
  ["missing foot", head + mast + open + doors2, true],
  ["status without label", head + mast + open + `:::status\n:::\n` + foot, true],
  ["no :::page head", mast + open + foot, true],
  ["CONTROL: valid full page", head + mast + open + `:::status{label="This door opens soon"}\n:::\n:::prose\nA paragraph with a [link](index) and **bold**.\n:::\n` + doors2 + foot, false],
];

let bad = 0;
for (const [name, src, mustRefuse] of cases) {
  let refused = null;
  try { renderPage(src, { slug: "index", pages: PAGES }); refused = false; }
  catch (e) { refused = e.message; }
  const ok = mustRefuse ? !!refused : !refused;
  if (!ok) bad++;
  if (refused) console.log(`  ${ok ? "REFUSED " : "!! EMITTED-EXPECTED"} ${name}\n            → ${String(refused).slice(0, 110)}`);
  else console.log(`  ${ok ? "EMITTED " : "!! REFUSAL-LOST"}  ${name}`);
}
console.log(bad ? `falsify: ${bad} case(s) violated the contract` : `falsify: ${cases.length}/${cases.length} cases hold (planted violations refuse; control emits)`);
process.exit(bad ? 1 : 0);
