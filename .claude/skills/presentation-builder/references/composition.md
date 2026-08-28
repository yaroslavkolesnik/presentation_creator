# Composition

Where to look before writing slides.

## Two example sets, in this order

**`examples/` is ours and comes first.** Right presets, right language, real
subjects. A deck is promoted there by hand when a human judged it good — see
`examples/README.md`. Never write to it yourself: if the agent's output
becomes the agent's reference, quality drifts toward whatever it already
does.

**`marp-slides/examples/` is vendored upstream and read-only.** Twenty-two
decks, all English, all dark. Still the richest source of composition, but
their colours are hardcoded and will fight the chosen preset.

## Read two or three examples first

The examples teach density and rhythm, which no rule list conveys. Reading
them is what stops a deck from being a stack of correctly-styled components
that nobody wants to look at.

They are 300–900 lines each, so read **two or three**, not the category.

| Deck is about | Read |
|---|---|
| technical architecture, systems, ML | `examples/tech-architecture.md` |
| no images available, text-led | `examples/agent-pitch/body.md` |
| metrics, performance, spend | `marp_facebook-ads.md`, `marp_fitness.md`, `marp_comparison.md` |
| lifestyle, editorial, tasting notes | `marp_coffee.md`, `marp_wine-tasting.md`, `marp_cocktail.md` |
| how-to, step-by-step | `marp_garden.md`, `marp_houseplant.md`, `marp_home-gym.md` |
| playful, internal, team | `marp_kids-party.md`, `marp_board-game.md`, `marp_film-director.md` |
| travel, place, itinerary | `marp_travel.md`, `marp_walking-tour.md`, `marp_road-trip.md` |
| visual-first, minimal text | `marp_hero.md`, `marp_apartment.md`, `marp_wardrobe.md` |
| every component in one place | `marp_sample.md` |

`examples/tech-architecture.md` is the deck this repo grew out of. Read it for
structure when the subject is technical, and ignore its inline CSS — it
predates the presets, which handle that now. It also shows all three image
layouts side by side: a 5.5:1 diagram as a full-width band, and portrait ones
as side splits at various percentages.

`examples/agent-pitch/body.md` is the reference for the no-images branch. Note
that it is a **body file** — no frontmatter, no CSS — which is exactly the
shape you should be writing. Its `deck.md` sibling is what `assemble.mjs`
produced from it.

**Read upstream examples for composition, not for colour.** They hardcode the
dark palette. Anything you take from them must be re-expressed as `var(--…)`
or it will fight the chosen preset.

## Components

Full catalogue with SVG maths in `marp-slides/SKILL.md`. Available in
`styles/base.css` as classes, already preset-aware:

| Class | Is |
|---|---|
| `.cols` | flex row, equal columns, `gap: 16px` |
| `.card` / `.card-accent` | panel; `-accent` adds the gradient hairline on top |
| `.label` | small uppercase caption |
| `.metric` | large number |
| `.delta` + `.delta-up` / `.delta-down` | change line under a metric |
| `.tag` / `.tag-ok` / `.tag-bad` | verdict pill |
| `.row` | hover-highlight row |
| `.bar` | stacked bar track |
| `<details>` / `<abbr>` / `<progress>` | styled by `base.css` directly |

Charts are hand-written inline SVG — see `marp-slides/SKILL.md` for line/area,
donut, gauge, sparkline, bar and radar, including the circumference maths
(for `r=110`, circumference ≈ 691; segment = pct/100 × 691; offsets
accumulate negatively; always `transform="rotate(-90 cx cy)"`).

Give every SVG `stroke="var(--accent)"` rather than a literal colour, so it
survives a preset change.

## Charts

See `references/charts.md`: which chart the data actually wants, the limits a
projector imposes, and ready SVG for the five shapes upstream does not ship —
bullet, waffle, funnel, waterfall and the confidence band.

The rule that survives every other cut: **never encode meaning in hue alone.**
Label directly, on the mark.

Line, area, donut, gauge, sparkline, bar and radar are in `marp-slides/SKILL.md`
with the circumference maths.

## Slide rules that actually matter

1. One idea per slide. Overflow is usually two ideas arguing.
2. Accent colour marks the number that matters, not every noun.
3. Six rows maximum on a list slide.
4. A chart beats the same figures as text — but only if it is the real shape
   of the data. Do not draw a trend from three points.
5. Relative image paths only, and copy images into `output/<slug>/assets/` so
   the deck travels.
6. Mix slide shapes. Four card-row slides in a row read as a spreadsheet.

## Images on a slide

| Marp directive | Use |
|---|---|
| `![bg right:40% fit](./assets/x.png)` | portrait or squarish diagram beside text |
| `![bg left:30%](./assets/x.png)` | same, mirrored |
| `![w:1140](./assets/x.png)` | very wide diagram as a band under the heading |
| `![bg brightness:0.25](./assets/x.png)` | full-bleed photo behind a title |

`fit` matters for diagrams — without it a tall schematic crops. Prefer PNGs
with alpha: they sit on any preset ground with no white box around them.

With `light-blueprint`, put schematic slides in `<!-- _class: diagram -->` for
the cooler ground.

A portrait diagram in a side column is constrained by **slide height, not
column width**. A 4101×6180 schematic in `bg right:38%` renders 478px wide
because 720px of height is the binding limit — widening the column to 48%
adds empty space and nothing else. Check the arithmetic before reaching for
a bigger percentage.

## Mermaid diagrams

**Marp does not render Mermaid.** A ```mermaid block in the user's content is
not a diagram on a slide — it is text that will print as a code block. If
`input/content/` contains Mermaid, say so during intake and export each one
to PNG before building:

```bash
npx -y @mermaid-js/mermaid-cli -i diagram.mmd -o input/images/name.png -w 1600 -b transparent
```

`-w 1600` keeps it sharp on a 16:9 slide. `-b transparent` is what lets it
sit on any preset ground without a white box.

The diagram's declared direction predicts its shape, which decides its
layout: `flowchart LR` produces a wide image that wants a full-width band,
`flowchart TD` a tall one that wants a side split. That correspondence is
also a cheap correctness check — if a file's orientation contradicts the
direction of the diagram it claims to be, the exports were swapped. This has
happened in this repo.
