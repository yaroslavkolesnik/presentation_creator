# The two-file CSS contract

One component library, four looks. `styles/base.css` holds every structural and
component rule; `styles/presets/*.css` hold every colour and font. This is what
lets 22 dark English example decks stay useful as composition references while
the deck being built is light and Ukrainian.

Enforced by `node scripts/preset-check.mjs` — run it after editing anything in
`styles/`.

## Three invariants

1. **Every preset declares all 21 variables.** A missing one resolves to
   nothing and the component silently loses its colour.

   ```
   --bg  --surface  --surface-alt  --border
   --ink  --body  --label  --muted
   --accent  --accent-2  --accent-soft
   --ok  --warn  --bad
   --code-bg  --code-ink
   --font-head  --font-body  --font-mono  --w-head  --w-body
   ```

2. **`base.css` contains no literal colour and no literal font name.** Colours
   come from the variables above; fonts from `var(--font-head|body|mono)`.

3. **`base.css` never sets `background` on `section` itself.** Backgrounds
   belong to the preset. `section table`, `.card` and other descendants may
   set one — the rule is about the slide element.

Together, 2 and 3 are why the concatenation order in `assemble.mjs` is safe.
The preset goes first because it owns the webfont `@import`, which must lead
the stylesheet; nothing after it can collide.

4. **`@keyframes` may animate `opacity` and `transform` only.** They are the
   only properties that do not affect layout, so they are the only ones that
   composite smoothly *and* leave `scrollHeight` honest for
   `scripts/verify-deck.mjs`. Animating `height` breaks both, silently.

5. **Each preset declares `--deck-transition`**, naming a transition marp-cli
   understands (`scripts/transitions.mjs` has the measured list) or `none`.
   It is metadata — inert to the browser, read by `assemble.mjs`. An unknown
   name would be ignored by marp in silence, so the check refuses it.

## Fonts must carry Cyrillic

Five of the six upstream `marp-slides` pairings — Outfit, Space Grotesk, DM
Serif Display, DM Sans, Sora, Urbanist — are Latin-only. In a Ukrainian deck
the headings silently fall back to a system font and the whole thing looks
half-finished. Latin-only is disqualifying here.

`preset-check.mjs` warns on this using the `ui-ux-pro-max` Google Fonts table.
Verify before trusting memory — every face in the four presets was checked that
way, not recalled.
