# Intake — the interview

One question per message. Wait for the answer. Do not stack three questions
and hope. If the user answers a later question early, skip it — do not ask
again to be thorough.

Ask in the user's language.

---

## Step 0 — Scan first, silently

```
ls input/images/
ls input/content/
```

Everything below is shaped by what this returns. Asking "do you have images?"
when you could have looked is the single most annoying thing this skill can
do.

---

## Step 1 — Topic, audience, the one idea

> What is the deck about, who is in the room, and what one thing should stay
> in their heads after the last slide?

The third part is the one that matters and the one people skip. Push once if
you get a topic but no point. A deck without a claim becomes a list of
features, and no amount of styling saves it.

Do not move on until you can state the claim in one sentence.

---

## Step 2 — Where the content comes from

**If `input/content/` has files:** read them, then summarise in two lines and
confirm.

> Read `brief.md` — 18 slides on the three-tier traffic system, the claim
> being that the error is in the shape of the decision, not the threshold
> value. Building from this?

**If it is empty:**

> There is nothing in `input/content/`. Tell me here, or drop a file in and
> I will read it — `.md` works best, `.csv` for tables.

Never ask the user to paste content you could have read from disk.

**If the content contains ```mermaid blocks**, flag it here rather than at
build time — Marp cannot render them, so each one needs exporting to PNG
first and that changes what the deck can show. Ask which ones deserve a
slide; a brief often carries more diagrams than a talk has room for. The
export command is in `composition.md`.

---

## Step 3 — Length, and how it gets shown

> How many slides, or how long is the talk? Roughly a slide a minute. And will
> you be presenting this from a browser, or handing out a PDF?

If they say "make it short" — pick 10 and say you picked 10.

The second half is one question, not a seventh step, and it decides one thing:
whether fragments are worth using. Transitions need no decision — the preset
carries one.

**Presenting from a browser** → fragments are available where the argument
genuinely unfolds in steps. Deliver `deck.html` (a folder — it references
`./assets/`) *and* `deck.pdf`.

**Handing out a PDF** → build it still. Say why rather than going quiet: a PDF
has no motion, and a fragmented list just prints as a list. Nothing breaks —
there is simply nothing to gain.

Do not sell motion. If they have no view, PDF is the safe answer and the deck
loses nothing that matters. Details in `motion.md`.

---

## Step 4 — Images

Three branches. Which one you are in is already decided by step 0.

### Branch A — files are present

1. `node scripts/index-assets.mjs input/images input/assets.json`
2. **Open every file marked NEEDS LOOKING AT and look at it.** Not the
   filename. The picture.
3. Fill `description`, `kind`, `suggested` for each.
4. Report what you actually saw, then ask:

> Six images. Among them: a cohort timeline D0→D30 (very wide, 5.5:1 — that
> one wants a full-width band, not a side column), and a full system
> architecture diagram (tall portrait, good for a side split). Which of these
> should go in, and is there anything here you would rather leave out?

If a filename and its contents disagree, **say so out loud**. That is a bug in
the user's material and they will want to know.

### Branch B — the folder is empty

Ask directly. Do not decide for them, and do not treat it as a problem.

> There is nothing in `input/images/`. Two options: drop files in now and I
> will re-read the folder, or I build without images — SVG charts, metric
> cards and typography carry it perfectly well. Which?

### Branch C — the user says "no images"

Build on components. Reach for:

- metric cards (`.card.card-accent` + `.metric`) for numbers
- inline SVG charts — line, donut, gauge, bar; math in `composition.md`
- tables and `<details>` for density without clutter
- one strong typographic slide per section break

Do not fill the gap with stock photography or decorative placeholders. An
honest text deck beats a padded one.

---

## Step 5 — Style

Show the four rendered previews. They are already built; do not re-render.

```
styles/preview/dark-dashboard.001.png   styles/preview/dark-dashboard.002.png
styles/preview/light-blueprint.001.png  styles/preview/light-blueprint.002.png
styles/preview/editorial.001.png        styles/preview/editorial.002.png
styles/preview/mono-tech.001.png        styles/preview/mono-tech.002.png
```

Every preset renders the same content, so the comparison is fair. Offer a
recommendation based on the subject — see `style-presets.md` — but let the
user choose.

If the user's images have an obvious ground (dark screenshots, warm
photography), say which preset they sit on best.

---

## Step 6 — Slide plan, for approval

Before writing a single slide, list the plan:

```
 1  title            AI Traffic Optimizer / three-tier system      lead
 2  problem          the threshold kills profitable traffic        code block + table
 3  data             cohorts instead of calendar days              3 cards
 4  diagram          cohort timeline D0→D30                        cohort-timeline.png, full width
 ...
18  close            what changes on Monday                        lead
```

Then:

> That is the shape. Anything to add, cut or reorder before I build it?

Wait for a yes. This is a hard gate, not a courtesy.

---

## assets.json

`scripts/index-assets.mjs` fills the mechanical fields and leaves three null:

| Field | Who fills it | Notes |
|---|---|---|
| `file` `w` `h` `aspect` `orientation` `kb` `alpha` `fingerprint` | script | never edit by hand |
| `description` | **you, after looking** | what is actually in the picture, concretely |
| `kind` | you | `diagram` `photo` `logo` `screenshot` `chart` |
| `suggested` | you | how it wants to sit on a slide, and why |

Descriptions survive re-runs while the file is unchanged (fingerprint = size +
mtime). A changed file resets to null and must be looked at again.

Aspect drives layout more than anything else:

| Aspect | Wants to be |
|---|---|
| wider than ~3:1 | full-width band under the heading |
| 1.2–2.5:1 | `![bg right:40% fit]` split, or centred with a caption |
| portrait | side split, `bg right:35%`, text in the remaining column |
| `alpha: true` | sits on any preset ground with no white box — prefer these |
