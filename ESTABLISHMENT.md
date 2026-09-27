---
artifact: district-establishment-record
system: corvus
district: writing
created: 2026-08-12
status: established — first consumer live (Epilogue skeleton); registrations proposed, not written
trigger: haven-family-contract.md § Trigger B — new district within the established Corvus DS
owner: Design System Steward — Corvus (experts/corvus-design-system-steward.md)
authorization: Aaron 2026-08-12 — writing-district ratification ("a district for writing or something… beautiful typography and design as always are a requirement"), ~/.claude/plans/epilogue.md § Decisions
consumes:
  - vendor/corvus/brand.css        # Corvus brand core, vendored VERBATIM — the token foundation this district inherits
  - vendor/corvus/proof-page.css   # the shared page shell + reading registers, vendored VERBATIM
  - vendor/corvus/brand.js         # theme toggle · rail · reveal behavior
  - vendor/corvus/mark/corvus-mark.svg
produces:
  - WRITING-INDEX.md               # the district's discovery index (M1)
  - render/wireframe.mjs           # the Epilogue wireframe family (M2)
  - qa/falsify.mjs + qa/check.mjs  # the gate suite, planted-violation proven (M3)
---

# Corvus writing district — establishment record

## What this record is, and where it honestly sits

The establishment record for the **writing district** of the Corvus design system: reading-first surfaces (the Epilogue site now; hosted articles and a wiki later). The district lives **inside the established Corvus DS** — this is haven-family-contract's trigger B in its *new-district* case, **not** a new-system establishment: Corvus's token foundation (I10), theme model, and gate discipline are inherited, not re-derived.

**Interim home, named plainly:** the district's canonical home is the Corvus DS (`Lab/corvus`), but this establishment ran **propose-not-write** — no file outside `Lab/epilogue/` was touched — so the record lives with the district's first consumer, and § Proposed registrations lists every row the Corvus and vault docs are owed. On Aaron's go those rows land and this record is adopted (referenced or moved) into `Lab/corvus`.

## 1. Three strata (I1), instantiated for the writing district

### Stratum 1 — Content types

- **front door** — the welcome that orients a context-zero reader: apex greeting + reading prose + the doors. Renders via `opening` + `prose` + `doors`.
- **prose piece** — a short reading page: apex heading, optional accent eyebrow, running prose, name-headed sections. Renders via `opening` + `prose` + `section`.
- **index** — a doors-led list page: 2..5 named ways in, each with one line of what is behind it, each resolving to a real page. Renders via `doors` (the front door composes one).
- **door-status** — the honest not-yet marker on a door that is not open. Renders via `status` (`.chip`).
- **site identity** — who is speaking and what this place is (masthead), plus the closing chip (foot). Renders via `masthead` + `foot`.

### Stratum 2 — Primitives

The district authors **no visual primitives of its own** — its primitive stratum is the **emission vocabulary**: the eight registered directives in [WRITING-INDEX.md](WRITING-INDEX.md), each composing Corvus brand core + the vendored shared page shell. The reserved canon prefix `wr-` is unused; the day a genuinely new shape is earned it arrives via Corvus `CODIFICATION.md` (T1–T3 placement walked first).

### Stratum 3 — Usage principles

- **Reading-first.** The typographic contract is a named bar (WRITING-INDEX § The typographic contract): measure 60–70ch, leading ≥1.5, hierarchy from the modular scale, mono as label voice only, the accent voice at most once per page.
- **Depth-linked.** Every deep end is one link away, and every depth link resolves — a dangling edge refuses at emit. The manifest is derived from the tree, never typed.
- **Small.** Every page is short; doors are 2..5; one apex heading; the ramp stays rationed (no `.btn-bold`, no `.shimmer` on reading pages — the gradient fires only where brand core already earns it: rail, bookmarks, focus).
- **Honest doors.** A door that is not open says so in chrome (`status`), never fake content (half-state-promises: the demoted affordance carries its label).
- **Not the proof district.** No `pr-` canon, no confidence machinery, no verdict vocabulary. A future piece needing epistemic weight routes to the proof district; it does not import it here.
- **Both themes co-equal.** Aurora and Feather, verified rendered (Corvus digest 1).

## 2. Token foundation (I10) — inherited, not established

The district composes Corvus's foundation and defines **zero tokens**: no new hexes, no new dimensional values, no semantic-alias layer (single-consumer, single-axis → the scale-gate says optional, and none was built). `qa/check.mjs` gate 1 holds this mechanically — a district stylesheet carrying a hex, a raw dimension, or a `:root`/`[data-theme]` block fails. **Any future genuinely-new token is a CANDIDATE marked for Aaron** (Corvus digest 2); none was authored in this establishment.

## 3. Forcing-coverage table (I11) — what holds each inherited invariant, per moment

Moments: **M1** authoring context · **M2** emission path (prefer-M2: composed in, so the failure cannot occur) · **M3** check-time chokepoint · **M4** between slices. Every M3 gate is planted-violation proven (13 inline proofs in `qa/check.mjs`, run every invocation; 17 refusal cases in `qa/falsify.mjs`).

<!-- table-ok: true matrix — invariant × (mechanism · moment · status), the I11 ledger form -->

| # | Invariant | Mechanism here | Moment | Status |
|---|---|---|---|---|
| W1 | Catalog visible before authoring | [WRITING-INDEX.md](WRITING-INDEX.md) — vocabulary, contracts, refusal conditions, typographic bar | M1 | ✅ |
| W2 | Rulings salient at the keystroke | `Lab/epilogue/CLAUDE.md` (harness auto-loads on file-touch); token-match injection needs the `area-digest-map.json` row → § Proposed registrations | M1 | 🟡 file-touch channel live; hook channel proposed |
| W3 | Placement answered before authoring | Corvus `CODIFICATION.md` binds; the family's own placement walk is recorded below (§ 4) | M1 | ✅ |
| W4 | A11y floor automatic | `render/page-shell.mjs` — skip link emitted by `bodyOpen()`; a page cannot omit it | M2 | ✅ |
| W5 | Apex heading cannot be omitted | `opening` required, exactly one, position-enforced (the cc-front heading-less defect class, made impossible) | M2 | ✅ |
| W6 | Depth links resolve | derived manifest + `depthHref()` refusal at emit; re-checked on the artifact by gate 3 | M2 + M3 | ✅ |
| W7 | Closed vocabulary | unregistered directive refuses to emit | M2 | ✅ |
| W8 | Copy canon, never regenerate | vendored bundle copied byte-for-byte at emit; renderer authors no CSS and no class; gate 2 refuses `<style>`/unregistered classes in the artifact | M2 + M3 | ✅ |
| W9 | Emit runs verify reflexively | `render/emit.mjs` runs `runChecks()` itself — emitting and verifying are one act | M2 | ✅ |
| W10 | Gate suite + one command | `npm run verify` (falsify + check); every gate planted-violation proven with escape valves | M3 | ✅ |
| W11 | Detection actually runs | `.githooks/pre-commit` armed (`core.hooksPath`) — falsify + check at every commit | M3 | ✅ |
| W12 | Token-foundation adherence | gate 1: district sheets carry no hex, no raw dimension, no token definitions (named honest state when zero sheets exist) | M3 | ✅ |
| W13 | Theme parity | inherited BY CONSTRUCTION (zero district tokens — gate 1's token-definition detector is what keeps that true) + rendered both-theme assertion in the probe | M3 | ✅ construction · 🟡 rendered check rides the probe |
| W14 | Render regressions are seen | `qa/probe-render.mjs` — both-theme screenshots + computed typography + masthead flex-row + glyph asset, over local HTTP (a file:// probe manufactures a mask defect — measured). Playwright resolves from a sibling install; SKIP prints what went unrun, never a pass | M3 | 🟡 on-demand, not chokepointed (playwright is not a dependency of this zero-dep repo — deliberate; harden at deploy time, the `verify:ship` posture) |
| W15 | Vendored-bundle currency | gate 6 sha-compare vs `../corvus` — WARN on drift (a re-vendor target, never a hand-merge), loud SKIP when upstream absent (the public-clone case) | M3 | ✅ WARN-class by design |
| W16 | A steward holds the district | Design System Steward — Corvus (this seat); manager tier Aaron; system-shaping changes route to him | M4 | ✅ |
| W17 | Decision state legible | CANDIDATE convention inherited; zero new values this establishment; `writing.css`'s one rule carries provenance + retire-trigger inline | M4 | ✅ |

**Residuals, named:** W2's hook channel and W14's chokepoint are the two 🟡 rows; both carry their trigger in-row. No invariant is held by convention alone.

## 4. The family's placement, walked (Corvus CODIFICATION T1–T3)

- **T1 (vocabulary):** every directive's contract states without proof-district vocabulary (a front door, a door, a reading page) → generic by contract, writing-district by consumer.
- **T2 (transplant):** the vocabulary holds on any Corvus reading surface; the family composes brand core + the shared page shell and authors zero CSS and zero classes → sited with its first consumer (`Lab/epilogue/render/`), **promotion-eligible on the second reading-class consumer** (articles/wiki) — promote, never copy.
- **T3 (residue):** the split already exists — brand core owns every composed shape; the family owns only composition. The one authored rule (`writing.css`) is a shim over a measured upstream defect, staged to retire (its header carries the trigger).
- **Sibling, not reuse:** the cc-offer generic wireframe family **refuses** Epilogue's shapes (measured by the emission scout: `offers` demands a price; `links` hard-codes one-depth + beat anchors) — so this is a registered sibling family, not a fork and not a reuse.

## 5. Named deferrals (operational, none silent)

- **`wr-` canon** — reserved, unused. Trigger: the first genuinely-new shape surviving the CODIFICATION walk.
- **Article/wiki content types** (long-form piece, table of contents, series navigation) — deferred to the second consumer; the doors band (2..5) deliberately does not stretch to navigation menus.
- **Probe as ship-gate** — W14's hardening (probe required, SKIP→FAIL) arrives with deploy wiring (`d4b8f1` go), mirroring Corvus's `CORVUS_SHIP=1` posture.
- **Emission-ledger row** — the first *public* emit logs to the vault emission ledger at publish time, not for local skeleton builds.

## 6. Proposed registrations (propose-not-write — nothing outside Lab/epilogue was touched)

Each row is returned for Aaron / the owning doc to land:

1. **`.claude/rules/markdown-directives.md` § District-scoped directive families** — a third family table: *`epilogue` wireframe family — Corvus writing district, HTML-only* (renderer `Lab/epilogue/render/wireframe.mjs`, not Haven's and not the cc-offer family's; docx posture: documented deferral; discovery index `Lab/epilogue/WRITING-INDEX.md`). Row content: the eight directives per WRITING-INDEX.
2. **`Lab/corvus/CLAUDE.md`** — a district pointer under the Brand/DS effort: *Writing district (`@epilogue`) — reading-first surfaces; first consumer `Lab/epilogue`; establishment record + index there.* Plus `EFFORTS.md`'s authority note if Aaron wants `@epilogue` addressable.
3. **`Knowledge/Areas/Meta/Entities/vault/corvus.md`** — a Districts/Representations row for the writing district pointing at this record.
4. **`.claude/config/ds-surface-registry.json`** — extend the `corvus` entry's search roots (or add an `epilogue` entry) with `Lab/epilogue/render` + `Lab/epilogue/dist`, so failure-shape sibling sweeps can enumerate this district's surfaces.
5. **`.claude/config/area-digest-map.json`** — register `Lab/epilogue/CLAUDE.md`'s digest for token-match injection (closes W2's 🟡).
6. **`project-index.md` + `Lab/CLAUDE.md`** — the epilogue project row (alias `epilogue`), per the vault's project-index rule.
7. **`Lab/corvus/proof-surface/proof-page.css`** — the upstream fix this district shims (`writing.css`): `.page-prose`'s 66ch cap computes against the inherited body size (15–17px) while its paragraphs compute at `--text-body` (18px), under-capping every reading paragraph at ~55ch on all proof surfaces too. Proposed: `.page-prose{font-size:var(--text-body)}` in proof-page.css (or fold the cap onto the paragraphs only). Also note: **staged obligation 1 in proof-page.css's own header has FIRED** — Epilogue is "the first non-proof Corvus surface needing a sub-display heading," the named trigger for promoting the reading registers (`.page-subhead`, `.page-prose`, `.page`, `.page-head`) to brand core. When that promotion lands, this district re-vendors brand.css and drops proof-page.css entirely.

## Dispatch trace

- **Intake:** district = writing (Aaron-named) · trigger = trigger B, new-district case, scoped to district-within-DS · first consumer = Epilogue · evidence base = the 2026-08-12 emission scout (regime pick, sibling-family finding, brand-core-only placement, slim bundle, masthead defect) — inherited, not re-derived.
- **Principles applied:** Codify-At-Creation (strata + index + forcing table at establishment) · Copy-Don't-Invent (bundle vendored verbatim; content carried verbatim from the Aaron-approved hello draft) · Reference-Not-Restate (this record points at WRITING-INDEX/writing.css/Corvus docs; restates none) · Propose-Not-Write (§ 6) · Manager-Tier-Escalation (registrations + upstream fix are Aaron's to land) · planted-violation proof per gate (digest 13).
- **Candidate values authored: zero.** The one authored rule is a composition shim with provenance and a retire trigger.
- **Escalations:** none blocking. Aaron-visibility: § 6 rows, and the repo stays remote-less until the `d4b8f1` publish go.
