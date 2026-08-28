# Verify

Marp clips overflow **silently**. No warning, no error, no mark in the PNG —
the text below the fold is simply gone. A deck can render, look fine in a
thumbnail, and be missing its last bullet on four slides.

So verification is not a polish step. It is the reason this skill exists.

Measure first, look second, at most three passes.

## Pass 1 — Measure

```bash
node scripts/verify-deck.mjs <slug>
```

Renders the HTML, drives headless Chrome over CDP, waits for webfonts, measures
every slide on both axes, and **exits 1 if anything is clipped**. It prints the
slide numbers and the overflow in pixels:

```
  slide  overH  overW
  ──────────────────
      7    +42      0
     11      0    +88
```

An empty run — `13 slides, none clipped` — is the pass condition. Nothing else
counts as one.

**Check both axes.** The script does. Vertical overflow is the common case, but
a wide table, a long unbroken code line or a row of images that will not shrink
all clip sideways, and just as silently.

Pass `--keep` to leave `deck.html` behind for a look in the browser.

## Pass 2 — Look, but only at the failures

```bash
npx @marp-team/marp-cli output/<slug>/deck.md --html --images png --image-scale 0.6 -o output/<slug>/render/deck.png
```

Produces `deck.001.png`, `deck.002.png`, … Open **only the slides the probe
flagged**. Reading all 18 to find the 2 that are broken is a waste.

Fixing, in order of preference:

1. Cut words. Most overflow is a sentence that wanted to be a phrase.
2. Split into two slides. One idea per slide was the rule anyway.
3. Move detail into `<details>` or presenter notes.
4. Only then touch sizing — and if a preset overflows on ordinary content,
   fix the preset, not the slide.

Re-run pass 1. Three passes maximum. If it is still dirty, stop and tell the
user which slides and by how much rather than thrashing.

## Pass 3 — A look at the whole thing

Once the probe is clean, look at three or four slides across the deck —
opening, a dense middle one, the close. The probe proves nothing is cut. It
says nothing about a card row that wrapped badly or an image that landed
awkwardly.

For a deck long enough that this means opening a dozen PNGs, hand it to the
`deck-critic` subagent instead — it reads the images in its own context
window rather than filling yours.

## Deliver

```bash
npx @marp-team/marp-cli output/<slug>/deck.md --html --allow-local-files --pdf -o output/<slug>/deck.pdf
```

If the deck has motion — a `transition:` line in its frontmatter, or `*`
fragments — also export the HTML, because that is where the motion lives:

```bash
npx @marp-team/marp-cli output/<slug>/deck.md --html --allow-local-files -o output/<slug>/deck.html
```

`deck.html` references `./assets/`, so it travels as a folder, not a file.
Present from it in Chrome or Edge; the PDF is for everyone who just reads.

Then say, plainly: where the files are, what you shortened to make it fit, and
anything still wrong. Do not report a clean run you did not get.

## The manual probe

Only if `verify-deck.mjs` cannot run — no Chrome on the machine, or it reports
a CDP failure. The Chrome extension refuses `file://` URLs, which is what
`scripts/serve.mjs` is for.

```bash
npx @marp-team/marp-cli output/<slug>/deck.md --html --allow-local-files -o output/<slug>/deck.html
node scripts/serve.mjs 4321        # run in background
```

Open `http://127.0.0.1:4321/output/<slug>/deck.html` in a tab, then run:

```js
await document.fonts.ready;
[...document.querySelectorAll('svg > foreignObject > section')]
  .filter(s => s.id)
  .map(s => ({
    slide: +s.id,
    overH: s.scrollHeight - s.clientHeight,
    overW: s.scrollWidth - s.clientWidth,
  }))
  .filter(x => x.overH > 0 || x.overW > 0)
```

An empty array is the pass condition.

**The `.filter(s => s.id)` is not optional.** Every slide carrying an
`![bg …]` directive emits two extra `<section>` elements for its background
layers, and those carry no `id`. On a 16-slide deck with five background
slides the unfiltered query returns 26 sections and numbers them wrong, so
the slide numbers it reports no longer match the deck. Real slides carry
`id="1"`, `id="2"` and so on — use that as the number rather than the array
index.

**Wait for `document.fonts.ready`.** Webfonts land after first paint and
change text height. Measuring too early gives clean numbers on a deck that
overflows once the real face loads.

### This was verified, not assumed

Marp wraps each slide as `<svg data-marpit-svg><foreignObject><section>`, and
it was an open question whether `scrollHeight` reports honestly through a
`foreignObject`. It does. Injecting 25 paragraphs into a slide moved the
reading from 38 to 1391 and removing them restored 38 exactly. The numbers
track content.

## Known gotchas

| Symptom | Cause |
|---|---|
| Table shrink-wraps instead of filling the width | Marp's default theme sets `section table { display: block; width: max-content }`. `base.css` resets both — keep the `section` prefix, a bare `table` selector loses to it |
| Raw `<div>`/`<span>` render as literal text | the `--html` flag is missing from the marp command |
| Images missing in PDF | `--allow-local-files` is missing |
| Text height changes between two runs | measured before `document.fonts.ready` |
| Extension will not open the deck | `file://` is blocked **in the extension**, not in Chrome — serve it over `127.0.0.1`. `verify-deck.mjs` drives Chrome directly and loads `file://` without a server |
| `verify-deck.mjs` cannot find Chrome | set `CHROME_PATH`, or fall back to the manual probe above |
| Element measures wider than the slide but nothing overflows | `getBoundingClientRect()` returns **screen** pixels, and Marp scales the 1280×720 slide to the viewport. Four 274px images reported 360px each on a 1144px slide — an apparent 1440px row that did not exist. Use `offsetWidth` / `scrollWidth` / `clientWidth` for slide coordinates, or divide the rect by `el.getBoundingClientRect().width / el.offsetWidth` |
| A number and its caption touch | `.metric` sets `line-height: 1` and serif faces overshoot the line box. `base.css` gives `.metric + *` an 8px top margin — if a new component needs the same, fix it there, not in the deck |
