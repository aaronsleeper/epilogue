# The writing district — discovery index

> **The Corvus writing district's catalog** (I11 moment M1: what exists, visible before authoring). The district's charter, strata, and forcing-coverage table live in [ESTABLISHMENT.md](ESTABLISHMENT.md); this file is the surface an author queries before composing a page or reaching for a directive. Adding a directive is a deliberate act: Corvus `CODIFICATION.md` walk → handler in `render/wireframe.mjs` → a `qa/falsify.mjs` case → a row here.

## What this district is

Reading-first Corvus surfaces — the Epilogue site now; hosted articles and a wiki later. It composes **Corvus brand core** (`brand.css`) plus the vendored shared page shell (`proof-page.css`), and it is explicitly **not** the proof district: no `pr-` canon, no confidence machinery, no verdict vocabulary. Beautiful typography is a requirement, not a nicety — see § The typographic contract.

## The load-bearing primitive

**The depth link** — `[label](slug)` as a resolvable edge in the site's page tree. The manifest of pages is derived from `wireframes/` by the emitter, never hand-typed, and a link to a page that does not exist **refuses at emit**. "Every deep end is one link away" is checkable, not hoped.

## The directive vocabulary (closed — an unregistered directive refuses)

<!-- table-ok: true matrix — directive × (contract · composes · refuses) -->

| Directive | Contract | Composes (canon only) | Refuses when |
|---|---|---|---|
| `page` | head block — document `title=` (required); optional extra `sheets=`. Emits no markup | `render/page-shell.mjs` `docHead`/`bodyOpen` (M2 — skip link composed in) | no title |
| `masthead` | who is speaking, what this place is: `title=` `by=` `system=`. Required FIRST on every page | `.masthead` + `.wrap.bar` (the flex row) + `.brandmark` + `.glyph` + `.folio` + `.toggle` | any attr missing; not first; more than one |
| `opening` | the page's opening region: `title=` (required, the single apex `h1`) · optional `eyebrow=` · at most ONE lede paragraph. Required SECOND | `.page-head` + `.eyebrow` + `h1.h1` + `.lede` | missing/duplicated; not directly after masthead; ≥2 paragraphs |
| `prose` | multi-paragraph reading prose, paragraphs preserved; renders BARE (no section frame — running prose is flow, not a ruled region) | `.page-prose` (reading register: 66ch · 1.6 leading · `--ink-2`) | empty |
| `doors` | the index shape: `heading=` + 2..5 rows `- [label](slug) — body`; optional intro/outro prose around the rows | `.block` + `.page-subhead--wide` + `.grid` + `.panel` + the reading register; door titles keep the brand link floor (underline = link) | dangling slug; bare row (a link is not a door); <2 or >5 doors |
| `section` | a name-headed prose section; `panel` flags a quiet bounded surface | `.block` + `.page-subhead--wide` + `.page-prose` (+ `.panel`) | no heading |
| `status` | the honest not-yet marker — a door that is not open says so in chrome (`label=`), never fake content | `.chip` | no label |
| `foot` | brand-core footer: `chip=`. Required LAST | `.foot` + `.chip` | no chip; not last |

**Inline register** (deliberately minimal; growing it is a canon change, not a parser default): `**bold**` · `` `code` `` · the depth link `[label](slug)`.

**The page contract** (M2 — a page cannot emit without it): `masthead` first · `opening` second · `foot` last · exactly one apex heading. The heading-less-page defect class is impossible by construction.

## The typographic contract — the named bar

Verified in a real compositor (`qa/probe-render.mjs`, 2026-08-12, 1440w), composing Corvus's modular scale — the district authors no type values:

- **Reading measure: 60–70ch** — renders 65.9ch (`--measure-prose` 66ch, container and paragraph caps agreeing; see `writing.css` for the one-rule shim that makes them agree)
- **Reading leading: ≥1.5** — renders 1.60 (`--leading-relaxed`) at 18px `--text-body` Instrument Sans
- **Hierarchy:** apex `h1.h1` rides `--font-display` (Bricolage Grotesque, `--text-display`) · section heads ride `.page-subhead--wide` (`--text-h3`) · the accent voice (`.eyebrow`, Instrument Serif italic) fires once per page at most · mono is a label voice only (`.chip`, `.folio`) — never a reading voice
- **Both themes co-equal** — Aurora and Feather each verified rendered (distinct grounds, same structure); the district defines zero tokens, so parity is inherited by construction and `qa/check.mjs` gate 1 keeps it that way

## The district authors (almost) no CSS

Every class the family emits is Corvus brand core or the vendored shared page shell — `qa/check.mjs` gate 2 refuses an emitted page carrying a `<style>` tag or an unregistered class. The one exception is [`writing.css`](writing.css): a single composed rule shimming a measured upstream under-cap, carrying its provenance and retire-trigger in its own header. The class prefix `wr-` is **reserved, unused** — the day the district earns a canon shape of its own, it arrives via the Corvus `CODIFICATION.md` walk and lands under that prefix; a per-surface arrangement sheet takes the *surface's* name (digest 8: a prefix names the surface, never the topic).

## Consumers

- **Epilogue** (`wireframes/` → `dist/`) — the first consumer: a living, public, curated corpus. Front door + three depth doors (placeholders carrying the honest `status` label until each opens).
- **Future:** hosted articles · a wiki — the second-consumer trajectory that justified district-level establishment over a private family (promote-on-second-consumer, never copy).
