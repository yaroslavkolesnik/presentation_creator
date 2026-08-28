---
description: Promote a finished deck from output/ into examples/ — the human quality gate
---

Promote the deck named by `$ARGUMENTS` from `output/<slug>/` into
`examples/<slug>/`.

**This is a human decision, not yours.** `examples/` is the quality bar the
agent learns composition from. If the agent's own output silently becomes its
own reference, quality drifts toward whatever it already does — slowly, and
invisibly, until it is ten decks too late to roll back. So:

1. Confirm the deck verifies clean:

   ```
   node scripts/verify-deck.mjs <slug>
   ```

   Refuse to promote a deck that does not. Say why.

2. Summarise for the user, in two or three lines: which preset, how many
   slides, whether it uses their own images or is the no-images branch, and
   what it would be the reference *for* — the table in `examples/README.md`
   has one column per deck, and a deck that does not earn a row in it does not
   belong there.

3. Ask outright: "Promote this to `examples/`?" Wait for a yes. Not an
   implication of a yes — the word.

4. On yes:

   ```
   cp -r output/<slug> examples/<slug>
   rm -rf examples/<slug>/render examples/<slug>/deck.html
   ```

   `assets/` comes along so the example stays self-contained. `render/` and
   `deck.html` are build litter.

5. Add its row to the table in `examples/README.md`, in the deck's own terms:
   what makes it worth reading, not what it is about.

Promoting is cheap; a bad example is expensive. If it is merely fine, say so
and leave it in `output/`.
