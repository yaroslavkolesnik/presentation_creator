---
name: presentation-builder
description: Build a Marp presentation deck through an interview first, not straight from a one-line prompt. Asks what the deck is for, offers four rendered style previews, checks whether the user supplied their own images, agrees a slide plan, then generates and verifies the deck for silent overflow. Triggers on "презентація", "колода", "слайди", "presentation", "deck", "slides", "pitch".
---

# Presentation Builder

Marp decks, built by asking before writing.

The component library and 23 reference decks live in `marp-slides/` — a
vendored upstream repo. Read from it, never edit it. Everything this skill
adds is the part that repo does not have: an interview, knowledge of the
user's own images, and a verification loop.

## Hard rules

1. **Never generate before the interview finishes.** A deck built from a
   one-line prompt is a guess. All six steps below, in order.
2. **Never hand-write Marp frontmatter or CSS.** Run
   `node scripts/assemble.mjs <preset> <body.md> <out.md>`. You write slide
   bodies only. The presets are ~300 lines of gradient stacks that you have no
   reason to hold in context and every reason not to retype.
3. **Never trust an image filename.** Open the file and look. In this repo
   `cohort-timeline.png` contained a system architecture diagram, and the
   deck that shipped had two slides showing the wrong picture.
4. **Never invent images.** No placeholders, no stock photos, no
   `https://unsplash.com/...` unless the user asked for it in this session.
   No images is a valid, good-looking deck — say so and build it.
5. **Never claim the deck is done before `scripts/verify-deck.mjs` exits 0.**
   Marp clips silently; a PNG can look fine while text is cut off below the
   fold. Report the run you actually got, not the one you expected.
6. **Language:** talk to the user in whatever language they write to you in,
   and write the slides in that language too. This file and the references
   are English because the 23 example decks and the upstream repo are.

## Pipeline

### 0. Scan (no questions)

```
ls input/images/  input/content/
```

Do this before asking anything. You want to ask "I see six diagrams, which
ones matter?", not "do you have any images?".

### 1–6. Interview

Follow `references/intake.md`. In short:

| # | Step | Ends when |
|---|---|---|
| 1 | Topic, audience, the one idea to land | you can state it in one sentence |
| 2 | Where the content comes from | you have read `input/content/` or the user told you in chat |
| 3 | Length — slides or minutes (≈1 slide/min) | a number |
| 4 | Images — three branches, see intake | user picked images, or agreed to none |
| 5 | Style — show the four PNGs in `styles/preview/` | user named a preset |
| 6 | Slide plan, listed for approval | user said yes |

Step 6 is the cheapest place to catch a mistake. Overflow you can fix
yourself; "that is not the story I wanted" you cannot.

### 7. Build

1. Write slide bodies to `output/<slug>/body.md` — **no frontmatter**.
2. Copy every chosen image into `output/<slug>/assets/` and reference it as
   `./assets/<name>`. The deck must open on another machine.
3. `node scripts/assemble.mjs <preset> output/<slug>/body.md output/<slug>/deck.md --title "..."`

The preset carries the deck's transition, so step 3 needs no extra flag. Add
`--transition none` when step 3 of the interview said the deck ships as a PDF.

Read 2–3 matching decks from `marp-slides/examples/` first — see
`references/composition.md` for which ones and for the component catalogue.
Use `*` bullets only where the argument unfolds in steps — `references/motion.md`
has the line between a list that steps and one that just makes people wait.

### 8. Verify

```
node scripts/verify-deck.mjs <slug>
```

Exit 0 is the pass condition; exit 1 lists the clipped slides and by how many
pixels. Fix, re-run, at most three passes — `references/verify.md` has the
order to fix in and what to do when the script cannot run. Do not skip this
because the deck "looks simple".

### 9. Deliver

Export PDF, state the path, and say plainly what you changed to fit and
anything you could not fix.

## Layout

```
styles/presets/*.css     four looks; identical variable contract
styles/base.css          structure + components; no literal colours, ever
styles/preview/*.png     pre-rendered gallery, shown at step 5
scripts/assemble.mjs     body + preset -> deck.md
scripts/verify-deck.mjs  headless overflow probe; exit 1 = clipped
scripts/preset-check.mjs the CSS contract, as an exit code
scripts/index-assets.mjs mechanical image facts -> assets.json
scripts/serve.mjs        static server; only for looking by hand
input/                   the user's images and source text
output/<slug>/           generated decks — disposable, write here
examples/                our quality bar — read only, promoted by hand
presentation/            the original deck; source of the light-blueprint preset
marp-slides/             vendored upstream: components + 22 examples (read-only)
```

Three folders, three different rights. Write to `output/`. Read `examples/`
and `marp-slides/`. Leave `presentation/` alone — overwriting it would
destroy the only live specimen of the preset taken from it.

A finished deck moves to `examples/` **only when the user says it is good**.
Never promote your own output; see `examples/README.md` for why.

## References

- `references/intake.md` — the interview, verbatim; image branches; assets.json
- `references/style-presets.md` — the four presets and when each fits
- `references/composition.md` — which examples to read; component catalogue
- `references/charts.md` — which chart, projector limits, the five upstream lacks
- `references/motion.md` — transitions, fragments, and what survives a PDF
- `references/verify.md` — the probe, the fix order, the manual fallback

`.claude/rules/css-contract.md` holds the base/preset contract; it is imported
by `CLAUDE.md`, so it is already in context. `node scripts/preset-check.mjs`
enforces it.
