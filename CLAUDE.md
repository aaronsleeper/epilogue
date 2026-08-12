# Epilogue

A living, public, curated corpus — Aaron's story, ideas, and methods, translated for a context-zero reader. The site is the **first consumer of the Corvus writing district** (reading-first surfaces; articles/wiki later). Project plan: `~/.claude/plans/epilogue.md`. District record: [ESTABLISHMENT.md](ESTABLISHMENT.md) · catalog: [WRITING-INDEX.md](WRITING-INDEX.md).

**PUBLIC since 2026-08-12** (Aaron's publish go, plan step `d4b8f1`) — the repo's publicness IS the preservation intent: it should outlive any particular hosting. Remote: `github.com/aaronsleeper/epilogue`. Live at an unindexed URL on builtbycorvus.com (reception layer); the repo is the durable layer. Everything committed here is world-readable — client names, named humans, and vault-sensitive content never land in this repo (raw material stays in the private capture ledger).

## Commands

```
cd /Users/aaronsleeper/Vaults/Lab/epilogue
npm run emit      # wireframes/*.md → dist/ (all-or-nothing; runs the gates itself)
npm run verify    # refusal harness + repo/artifact gates (zero-dep; also the pre-commit hook)
npm run probe     # both-theme screenshots + computed typography (playwright via ../corvus; SKIP is never a pass)
```

## The rules that bind here

1. **Content is copied, never rewritten.** The front door carries the Aaron-approved draft verbatim (`Knowledge/Areas/Epilogue/drafts/hello.md`). A copy change lands there first, then in the wireframe, then re-emit. Register: Kurzgesagt — story-first, state-don't-qualify, each reassurance said exactly once. This is an OUTBOUND surface: the rendered copy is governed by `.claude/rules/outbound-ai-tells.md` (run `python3 .claude/scripts/outbound-tells-check.py` on it before a copy change ships), with no vault vocabulary and no coined terms untaught.
2. **Never hand-edit `dist/`** — fix the wireframe or the renderer and re-emit (no-build-output).
3. **The vocabulary is closed.** Adding a directive = Corvus CODIFICATION walk + handler + falsify case + WRITING-INDEX row. An unregistered directive refuses; so does a dangling depth link, a heading-less page, a bare door.
4. **The district authors no CSS** (one provenance-carrying shim rule in `writing.css`, staged to retire). No hex, no raw dimensions, no token definitions anywhere in this repo — gate 1 refuses them. A genuinely new token is a CANDIDATE marked for Aaron, never silently landed.
5. **`vendor/corvus/` is vendored VERBATIM.** On upstream drift (gate 6 WARN): re-copy the bytes from `Lab/corvus`, never hand-merge.
6. **A door that is not open says so** — the `status` chip, in the same warm register, never fake content.
7. **Both themes are co-equal.** Verify Feather whenever you touch anything visual; the probe shoots both.

## Do not

- Add a git remote or any deploy wiring before the publish go
- Add an npm dependency (zero-dep is the decade-durability posture; playwright rides the sibling install, never `package.json`)
- Bypass or soften a gate to get a commit through — a failing gate is a reading; fix the cause
