# Motion

Three kinds of movement, in descending order of how often they earn their place:

| | What | Who turns it on |
|---|---|---|
| Transitions | between slides | the preset, automatically |
| Fragments | a list revealed step by step | you, by writing `*` instead of `-` |
| Accent | one element pulsing on one slide | you, by adding `class="pulse"` |

The order is the advice. A transition costs nothing and the room barely
notices it, which is the point. An accent effect is the one that turns a deck
amateur if you use it twice.

## The rule under all of it

**Animate `opacity` and `transform`. Nothing else.**

Not a style preference. They are the only two properties that do not affect
layout, which buys two separate things:

- the browser composites them without a reflow, so movement stays smooth
  through a projector on a tired laptop;
- `scrollHeight` keeps telling the truth, so `verify-deck.mjs` goes on
  catching clipped slides.

Animating `height` or `margin` breaks the movement and the overflow probe at
once, and neither failure announces itself. `preset-check.mjs` fails the build
over it.

## What the audience actually gets

| Where | Transitions | Fragments |
|---|---|---|
| Chromium (`deck.html`) | yes | yes |
| Firefox / Safari (`deck.html`) | no — slides just cut | yes |
| `deck.pdf` | no | no — every item is simply printed |

**Neither breaks anything when it is unsupported.** A fragmented list in a PDF
is an ordinary list; a deck with no View Transitions support is a deck that
cuts between slides. Verified: a build with `transition: fade` and twelve
fragments exports to PDF with the same page count and every bullet present.

Say this out loud during intake rather than hiding it. Someone who will hand
out a PDF should know the motion is for the room, not for the file.

## Transitions — the preset decides

Each preset declares its own, so a deck gets its motion from the look it was
given rather than from whoever remembered a flag:

| Preset | Transition | Why |
|---|---|---|
| `editorial` | `fade` | warm paper ground, long-form argument — nothing should jolt |
| `light-blueprint` | `slide` | a drawing moving aside for the next drawing |
| `dark-dashboard` | `wipe` | crisp, to match numbers |
| `mono-tech` | `none` | an RFC does not dance. Deliberately zero — a still deck is a valid deck |

Override for one build:

```bash
node scripts/assemble.mjs <preset> body.md deck.md --transition zoom
node scripts/assemble.mjs <preset> body.md deck.md --transition none
```

One transition for the whole deck. Marp allows a per-slide `<!-- transition: x -->`
directive; do not use it. A deck that changes its transition mid-argument reads
as a deck assembled from parts.

### The 29 names

```
cover  coverflow  cube  drop  explode  fade  fade-out  fall  flip  glow
implode  in-out  iris-in  iris-out  melt  overlap  pivot  pull  push  reveal
rotate  slide  star  swap  swipe  swoosh  wipe  wiper  zoom
```

Plus `none`. This list is **measured, not recalled** — it lives in
`scripts/transitions.mjs`, and both `assemble.mjs` and `preset-check.mjs`
validate against it.

That validation matters more than it looks: **marp ignores an unknown
transition in silence.** The deck renders, it just never animates. `slide-up`
and `slide-down` read like siblings of `slide` and do not exist — that is
exactly the trap the check exists for.

Most of the 29 are showy. `fade`, `slide`, `wipe`, `push` and `zoom` are the
ones that survive a real room; `cube`, `explode`, `melt` and `star` are the
ones that make the audience think about the software instead of the argument.

### Re-deriving the list after a marp-cli upgrade

Build one probe deck where every slide declares a different candidate:

```markdown
<!-- transition: cover -->
# cover
```

Render with `--html`, then read back what marp actually emitted:

```bash
grep -o '__builtin__[a-z0-9-]*' probe.html | sed 's/__builtin__//' | sort -u
```

Names that produced no keyframes are not supported. Include a deliberately
fake name as a control.

## Fragments — for arguments that unfold

Marpit's own syntax: `*` bullets fragment, `-` bullets do not.

```markdown
* Стара схема різала прибутковий трафік
* Помилка не в порозі, а у формі рішення
* Три рівні замість порога
```

No custom CSS, so nothing can fight the preset, and every existing `body.md`
on `-` stays static without being touched.

**When fragments are right:** the slide makes an argument in steps, and a step
lands better if the next one is not already visible. A reveal, a
before-and-after, a conclusion the room should reach a beat late.

**When they are wrong:** a list of facts. Facts do not step. Fragmenting them
does not build anything — it just makes the audience wait for information they
could have read at once, and it makes you click six times.

Rule of thumb: if you cannot say what each reveal *changes*, use `-`.

`assemble.mjs` reports the count (`fragments=12`) so you notice when a deck has
quietly become a clicking exercise.

### They do not hide from the overflow probe

Verified: the same body built with `-` and with `*` reports identical
overflow (+93px on both). Fragments are hidden without being removed from
layout, so `verify-deck.mjs` measures the whole slide either way. Nothing
special to do.

## The accent — one element, one slide

`.pulse` fades an element between full and 35% opacity. For a live indicator
or the single number a slide is about.

```html
<span class="pulse">●</span> 1 240 сесій — зараз
```

It is wrapped in `@media (prefers-reduced-motion: no-preference)`, so a viewer
who has asked their system for less movement gets a still dot in the accent
colour. Keep that wrapper on anything you add.

**One per slide.** If two things are moving, neither is the thing you wanted
looked at. If a slide has no single element worth pointing at, it does not
need this.

The decorative `float`, `glow` and `blink` effects in `marp-slides/SKILL.md`
are deliberately not ported. They animate for the sake of animating, and on a
slide read for one minute that is noise.

## Delivering a deck with motion

`deck.html` **references** `./assets/` rather than inlining images — verified.
So the HTML deliverable is a folder, not a file. Ship both:

```bash
npx @marp-team/marp-cli output/<slug>/deck.md --html --allow-local-files --pdf -o output/<slug>/deck.pdf
npx @marp-team/marp-cli output/<slug>/deck.md --html --allow-local-files -o output/<slug>/deck.html
```

Tell the user plainly: present from `deck.html` in Chrome or Edge; send
`deck.pdf` to anyone who just needs to read it.
