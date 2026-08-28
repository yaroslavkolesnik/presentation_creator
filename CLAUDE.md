# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A Marp deck factory, not an application. No `package.json`, no build, no test
suite, no lint step — three dependency-free Node scripts plus `npx marp-cli`.
Node ≥22 (built-in `WebSocket`) is the only requirement.

**To build, edit or verify a deck, invoke the `presentation-builder` skill and
follow it.** It carries the interview, the composition rules and the image
handling; none of that is repeated here.

## Commands

```bash
node scripts/assemble.mjs <preset> output/<slug>/body.md output/<slug>/deck.md --title "..."
node scripts/verify-deck.mjs <slug>          # headless overflow probe; exit 1 = clipped
node scripts/preset-check.mjs                # CSS contract; run after editing styles/
node scripts/index-assets.mjs input/images input/assets.json
node scripts/serve.mjs 4321                  # only for looking at a deck by hand
npx @marp-team/marp-cli output/<slug>/deck.md --html --allow-local-files --pdf -o output/<slug>/deck.pdf
```

Presets: `dark-dashboard`, `light-blueprint`, `editorial`, `mono-tech`.

## Two rules

1. **Never write Marp frontmatter or CSS by hand — run `assemble.mjs`.** You
   write slide bodies only. `deck.md` is generated; edit `body.md` and rebuild.
2. **Never call a deck done before `verify-deck.mjs` exits 0.** Marp clips
   overflow silently — no warning, no error, nothing visible in the PNG.

## Layout

Write to `output/<slug>/`. Read `examples/` and `marp-slides/`; leave
`presentation/` alone. A finished deck reaches `examples/` only when the user
says it is good — `cp -r output/<slug> examples/<slug>`, never by authoring
there. A PreToolUse hook says the same at the moment it matters.

@.claude/rules/css-contract.md
