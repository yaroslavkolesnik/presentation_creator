---
description: Run the overflow probe on a deck, then render only the slides it flags
allowed-tools: Bash(node scripts/verify-deck.mjs*), Bash(npx @marp-team/marp-cli*), Read, Edit
---

Verify the deck named by `$ARGUMENTS` (a slug under `output/`, or a path to a
`deck.md`). If nothing is named, use the only deck in `output/` — and if there
is more than one, ask which.

1. Run:

   ```
   node scripts/verify-deck.mjs $ARGUMENTS
   ```

2. **Exit 0** — say so, with the slide count, and stop. Do not render PNGs to
   double-check; the probe measures the DOM, which is stricter than looking.

3. **Exit 1** — render the deck to PNGs and open **only the flagged slides**:

   ```
   npx @marp-team/marp-cli output/<slug>/deck.md --html --images png --image-scale 0.6 -o output/<slug>/render/deck.png
   ```

   Fix in this order: cut words, split the slide, move detail into `<details>`,
   and only then touch sizing. Edit `body.md`, never `deck.md`, then re-run
   `assemble.mjs` and go back to step 1.

Three passes maximum. If it is still clipped after that, stop and tell the user
which slides and by how many pixels rather than thrashing.
