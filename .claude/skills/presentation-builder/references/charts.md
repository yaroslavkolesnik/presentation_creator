# Charts

`marp-slides/SKILL.md` has line, area, donut, gauge, sparkline, bar and radar,
with the circumference maths. This file is the rest: which chart to reach for,
the rules a projector imposes, and the five shapes upstream does not ship.

Every snippet uses `var(--accent)` and friends, never a literal colour, so it
survives a preset change. Upstream examples hardcode a dark palette — read them
for composition, and re-express anything you take.

## The one rule that matters most here

A slide is not a dashboard. There is no hover, no zoom, no drill-down, no
tooltip and no legend the viewer can study — there is one static image, read
for about a minute, from the back of a room, through a projector that lies
about colour.

**Never encode meaning in hue alone. Label directly, on the mark.**

On the web that is an accessibility guideline. On a slide it is a legibility
requirement:

- series get distinct **line styles** (solid / dashed / dotted), not just colours
- bars and slices get their **value written on them**, not a legend
- red/amber/green needs a word or an arrow beside it
- state the confidence range in text; do not leave it to a pale band

The `dataviz` skill goes deeper on palette construction and contrast checking.
Its rules are stricter than this file's and worth reading when a deck is
chart-heavy. Its palettes still have to come through `var(--…)` here.

## Which chart, and how much data

Every limit is tighter than the same chart would get on screen. That is
deliberate.

| You want to show | Chart | Where | Slide limit |
|---|---|---|---|
| change over time | line, or area | upstream | ≤3 series, ≤12 points; below 4 points use a metric card |
| comparing categories | bar, sorted descending | upstream | ≤7 bars; more than that is a table |
| one KPI against a target | gauge | upstream | exactly one; number and target in text beside it |
| several KPIs against targets | bullet | **below** | 3–6 in a row |
| part of a whole | donut | upstream | ≤4 segments, and only when one clearly dominates |
| a percentage, memorably | waffle | **below** | 1–3 categories |
| stage-by-stage drop-off | funnel | **below** | 3–5 stages, show the % between each |
| how components sum to a total | waterfall | **below** | ≤7 bars |
| a forecast with uncertainty | confidence band | **below** | one series; name the interval in text |
| entities across fixed attributes | radar | upstream | 2 datasets, 5–6 axes, and only if the room reads radar charts |
| a trend inside a sentence | sparkline | upstream | no axis, no labels, purely directional |

### What not to put on a slide

Scatter and bubble need ≥20 points before a pattern means anything, and then
need hover to identify any of them. Heatmaps require reading exact cell values.
Treemaps and sunbursts stop being legible past two levels. Network graphs, 3D
plots, candlesticks, streaming charts, word clouds and process maps all depend
on interaction or on a data-literate viewer with time.

If the insight genuinely needs one of those, the honest move is a **table, or a
sentence with the number in it** — not a chart the room cannot read.

## Bullet — several KPIs against their targets

Built from `.bar`, which `base.css` already styles. The target is a marker, not
a second bar, so the eye compares against a line rather than two lengths.

```html
<div class="label">Quarter to date vs target</div>

<div style="margin: 14px 0">
  <div style="display:flex;justify-content:space-between;font-size:0.8em">
    <span>Revenue</span><strong>112% <span style="color:var(--ok)">▲</span></strong>
  </div>
  <div class="bar" style="position:relative;height:14px">
    <div style="width:112%;max-width:100%;background:var(--accent)"></div>
    <div style="position:absolute;left:89%;top:-3px;width:2px;height:20px;background:var(--ink)"></div>
  </div>
</div>

<div style="margin: 14px 0">
  <div style="display:flex;justify-content:space-between;font-size:0.8em">
    <span>Retention</span><strong>78% <span style="color:var(--bad)">▼</span></strong>
  </div>
  <div class="bar" style="position:relative;height:14px">
    <div style="width:78%;background:var(--accent-2)"></div>
    <div style="position:absolute;left:89%;top:-3px;width:2px;height:20px;background:var(--ink)"></div>
  </div>
</div>
```

The black tick is the target at 89% of the track. Keep it at the same left
offset across the row so the targets line up vertically; that alignment is what
makes the row readable at a glance.

## Waffle — one percentage, memorably

100 squares. Trivial to build, and far easier to read across a room than a pie.

```html
<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:4px;width:260px">
  <!-- repeat 68 times -->
  <div style="aspect-ratio:1;background:var(--accent);border-radius:2px"></div>
  <!-- then 32 times -->
  <div style="aspect-ratio:1;background:var(--surface);border-radius:2px"></div>
</div>
<p><strong>68 of 100</strong> sessions reach the second screen.</p>
```

Write the number in the sentence underneath. The grid makes it memorable; the
sentence makes it precise.

## Funnel — stage-by-stage drop-off

The drop between stages is the story, so print it between the bars.

```html
<div style="text-align:center">
  <div style="margin:0 auto;width:92%;background:var(--accent);color:var(--bg);padding:8px;border-radius:4px">
    Visited <strong>12,400</strong>
  </div>
  <div class="label" style="padding:3px">↓ 41%</div>

  <div style="margin:0 auto;width:54%;background:var(--accent);opacity:0.82;color:var(--bg);padding:8px;border-radius:4px">
    Signed up <strong>7,300</strong>
  </div>
  <div class="label" style="padding:3px">↓ 74%</div>

  <div style="margin:0 auto;width:14%;background:var(--accent);opacity:0.64;color:var(--bg);padding:8px;border-radius:4px">
    Paid <strong>1,900</strong>
  </div>
</div>
```

Width is proportional to the count, so the shape does not lie. Opacity steps
give depth without introducing a second hue.

## Waterfall — how the parts reach the total

```html
<svg viewBox="0 0 600 240" style="width:100%">
  <line x1="30" y1="200" x2="580" y2="200" stroke="var(--border)"/>

  <rect x="40"  y="116" width="70" height="84"  fill="var(--muted)"/>
  <rect x="130" y="74"  width="70" height="42"  fill="var(--ok)"/>
  <rect x="220" y="46"  width="70" height="28"  fill="var(--ok)"/>
  <rect x="310" y="46"  width="70" height="21"  fill="var(--bad)"/>
  <rect x="400" y="67"  width="70" height="14"  fill="var(--bad)"/>
  <rect x="490" y="81"  width="70" height="119" fill="var(--accent)"/>

  <g font-size="13" fill="var(--body)" text-anchor="middle">
    <text x="75"  y="110">60</text>
    <text x="165" y="68">+30</text>
    <text x="255" y="40">+20</text>
    <text x="345" y="40">−15</text>
    <text x="435" y="61">−10</text>
    <text x="525" y="75">85</text>
  </g>
  <g font-size="12" fill="var(--label)" text-anchor="middle">
    <text x="75"  y="220">start</text>
    <text x="165" y="220">new</text>
    <text x="255" y="220">expand</text>
    <text x="345" y="220">churn</text>
    <text x="435" y="220">contract</text>
    <text x="525" y="220">end</text>
  </g>
</svg>
```

Each bar starts where the previous one ended: `y = 200 − running_total × 1.4`,
height = `|delta| × 1.4`. Signs get `var(--ok)` / `var(--bad)` **and** a `+`/`−`
in the label, because the colours alone will not survive the projector.

## Confidence band — a forecast that admits it is one

Upstream has no such chart, and for a forecast with an uncertainty estimate it
is the one the argument actually needs. Built from the documented area
technique: a solid `polyline` for actuals, a **dashed** one for the forecast,
and a `polygon` at low opacity for the interval.

```html
<svg viewBox="0 0 600 240" style="width:100%">
  <line x1="40" y1="200" x2="560" y2="200" stroke="var(--border)"/>
  <line x1="300" y1="40" x2="300" y2="200" stroke="var(--border)" stroke-dasharray="3 4"/>

  <polygon points="300,124 352,105 404,85 456,67 508,52 508,106 456,115 404,118 352,122 300,124"
           fill="var(--accent)" opacity="0.15"/>

  <polyline points="40,190 92,172 144,158 196,152 248,133 300,124"
            fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <polyline points="300,124 352,114 404,102 456,91 508,79"
            fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="7 5"/>

  <text x="150" y="228" font-size="12" fill="var(--label)">actual</text>
  <text x="400" y="228" font-size="12" fill="var(--label)">forecast</text>
</svg>

<p class="label">Shaded area is the 80% interval — by Q4 the range is 76–112.</p>
```

**Name the interval in text.** A pale band communicates nothing to someone
seeing it for eight seconds; the sentence underneath is doing the real work.
Solid-versus-dashed is what separates measured from projected, not the colour.

## Sanity check

`verify-deck.mjs` catches a chart that pushes the slide over. It cannot catch a
chart drawn from three points and presented as a trend, or a legend nobody can
read. That judgement stays yours.
