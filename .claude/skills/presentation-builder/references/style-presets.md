# Style presets

Four looks. One contract. `styles/base.css` holds every structural and
component rule and contains **no literal colour and no literal font name** —
it reads variables only. A preset supplies the variables and its own
backgrounds. That is what lets 23 dark English example decks stay useful as
composition references when the deck being built is light and Ukrainian.

## The contract

The 21 variables, the two rules that keep base and preset from fighting, and
the Cyrillic requirement are written once in `.claude/rules/css-contract.md`.
Read that file rather than a copy of it.

Checked mechanically after any edit under `styles/`:

```bash
node scripts/preset-check.mjs
```

Exit 0 means all four presets declare all 21 variables, `base.css` holds no
literal colour or font name, and nothing sets `background` on `section`.

## The four

| Preset | Ground | Type | Fits |
|---|---|---|---|
| `dark-dashboard` | black | Manrope 800 / Raleway 200, orange `#ff6b1a` | metrics, dashboards, performance reviews, anything number-led |
| `light-blueprint` | near-white, blueprint grid, gradient blobs | Inter 700/400, blue `#2563eb` | technical architecture, system design, engineering pitches |
| `editorial` | warm cream | Playfair Display 700 / Lora 400, rust `#a8471f` | narrative decks, product stories, long-form arguments |
| `mono-tech` | plain cool grey | IBM Plex Sans 600 / IBM Plex Mono, teal `#0f766e` | RFCs, changelogs, API walkthroughs, internal engineering |

`mono-tech` is deliberately undecorated: no grid, no blobs, no texture. The
grid motif belongs to `light-blueprint`, where the blueprint reading is the
whole point. Giving both a grid made them read as the same preset at two
brightnesses. Here the monospace carries the character.

`light-blueprint` is lifted from `presentation/pitch.md`, the deck this repo
grew out of. It keeps that deck's signatures: a rule under every `h2`, a
`section.diagram` class with a cooler ground for schematic slides, and a dark
mesh title slide.

## Fonts and Cyrillic

`preset-check.mjs` warns on any face without a Cyrillic subset, so this is
caught mechanically now. What it cannot do is choose the replacement. Each
preset here uses a Cyrillic-complete face picked to match the character of the
upstream original:

| Upstream | Here | Why |
|---|---|---|
| Outfit 800 | Manrope 800 | same geometric grotesk weight and feel |
| Raleway 100 | Raleway 200 | Raleway already has Cyrillic; 100 is too thin to project |
| DM Serif Display | Playfair Display | display serif with full Cyrillic |
| Space Grotesk | IBM Plex Sans | technical sans with full Cyrillic |
| IBM Plex Mono | kept | already complete |

If you add a preset, check the subset column before using the face.
Latin-only is disqualifying for this repo.

Two of the choices above were independently corroborated by the
`ui-ux-pro-max` typography set: its "Developer Mono" pairing is JetBrains
Mono + IBM Plex Sans for documentation and developer tools, which is
`mono-tech`; and its "Minimal Swiss" entry is Inter for "dashboards,
documentation, enterprise apps, design systems", which is `light-blueprint`.
Inter reads as a default because it is genuinely the right answer for
diagram-led technical decks — the type should recede and let the schematics
speak.

## Adding a preset

1. Copy an existing file in `styles/presets/`.
2. Declare all 21 variables. Add backgrounds for `section`, `section.lead`,
   and `section.diagram` if the look wants one.
3. Re-render the gallery so step 5 of the interview can show it:

```bash
node scripts/assemble.mjs <name> styles/gallery-body.md styles/gallery/<name>.md --title "Style preset: <name>"
npx @marp-team/marp-cli styles/gallery/<name>.md --html --images png --image-scale 1 -o styles/preview/<name>.png
```

4. Check the contract and the fit:

```bash
node scripts/preset-check.mjs
node scripts/verify-deck.mjs styles/gallery/<name>.md
```

The gallery body is deliberately dense and sits close to the edge; a preset
with looser leading will overflow, and that is the signal to loosen the
preset, not to trim the gallery.
