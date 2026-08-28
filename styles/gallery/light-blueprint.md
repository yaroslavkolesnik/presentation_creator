---
marp: true
theme: default
size: 16:9
paginate: true
title: "Style preset: light-blueprint"
style: |
  /* preset: light-blueprint */
  /* light-blueprint — technical architecture, systems, engineering pitches.
     Origin: presentation/pitch.md, the deck this repo grew out of.
     Blueprint grid, soft gradient blobs, a funnel motif in the lower right,
     and a dark mesh title slide. Inter carries full Cyrillic. */

  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400&display=swap');

  :root {
    --bg:           #fbfcff;
    --surface:      rgba(219, 234, 254, 0.42);
    --surface-alt:  rgba(255, 255, 255, 0.55);
    --border:       #cbd5e1;
    --ink:          #0f172a;
    --body:         #334155;
    --label:        #64748b;
    --muted:        #94a3b8;
    --accent:       #2563eb;
    --accent-2:     #7c3aed;
    --accent-soft:  rgba(37, 99, 235, 0.42);
    --ok:           #16a34a;
    --warn:         #d97706;
    --bad:          #dc2626;
    --code-bg:      #0f172a;
    --code-ink:     #e2e8f0;
    --font-head:    'Inter', system-ui, sans-serif;
    --font-body:    'Inter', system-ui, sans-serif;
    --font-mono:    'JetBrains Mono', ui-monospace, monospace;
    --w-head:       700;
    --w-body:       400;
  }

  section {
    padding: 46px 58px 46px 70px;
    background-color: #fbfcff;
    background-image:
      linear-gradient(180deg, #2563eb, #7c3aed),
      url("data:image/svg+xml,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27420%27 height=%27420%27><g fill=%27none%27 stroke=%27%232563eb%27 stroke-opacity=%270.15%27><circle cx=%27210%27 cy=%27210%27 r=%27202%27 stroke-width=%271.6%27/><circle cx=%27210%27 cy=%27210%27 r=%27156%27 stroke-width=%271%27/><circle cx=%27210%27 cy=%27210%27 r=%27108%27 stroke-width=%271%27/><circle cx=%27210%27 cy=%27210%27 r=%2758%27 stroke-width=%271%27/></g></svg>"),
      url("data:image/svg+xml,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27300%27 height=%27196%27><g fill=%27%232563eb%27 fill-opacity=%270.085%27><rect x=%270%27 y=%270%27 width=%27300%27 height=%2726%27 rx=%2713%27/><rect x=%2730%27 y=%2742%27 width=%27240%27 height=%2726%27 rx=%2713%27/><rect x=%2760%27 y=%2784%27 width=%27180%27 height=%2726%27 rx=%2713%27/><rect x=%2790%27 y=%27126%27 width=%27120%27 height=%2726%27 rx=%2713%27/><rect x=%27120%27 y=%27168%27 width=%2760%27 height=%2726%27 rx=%2713%27/></g></svg>"),
      radial-gradient(ellipse 46% 42% at 92% 4%, rgba(124, 58, 237, 0.30), transparent 64%),
      radial-gradient(ellipse 42% 40% at 4% 96%, rgba(14, 165, 233, 0.28), transparent 64%),
      radial-gradient(ellipse 34% 30% at 98% 88%, rgba(236, 72, 153, 0.20), transparent 62%),
      radial-gradient(ellipse 36% 32% at 2% 6%, rgba(45, 212, 191, 0.23), transparent 62%),
      linear-gradient(rgba(37, 99, 235, 0.055) 1px, transparent 1px),
      linear-gradient(90deg, rgba(37, 99, 235, 0.055) 1px, transparent 1px),
      linear-gradient(135deg, #ffffff 0%, #f7f9ff 52%, #eef2ff 100%);
    background-size:
      9px 100%, 420px 420px, 300px 196px, 100% 100%, 100% 100%, 100% 100%,
      100% 100%, 34px 34px, 34px 34px, 100% 100%;
    background-position:
      left top, left -180px top -170px, right 44px bottom 30px, center, center, center,
      center, 0 0, 0 0, center;
    background-repeat:
      no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat,
      no-repeat, repeat, repeat, no-repeat;
  }

  /* Signature move of this preset: a rule under every h2. */
  h2 { border-bottom: 3px solid var(--accent); padding-bottom: 7px; }

  /* Diagram slides: cooler ground, glow from below. */
  section.diagram {
    background-color: #eef3fb;
    background-image:
      linear-gradient(180deg, #0ea5e9, #6366f1),
      url("data:image/svg+xml,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27420%27 height=%27420%27><g fill=%27none%27 stroke=%27%232563eb%27 stroke-opacity=%270.15%27><circle cx=%27210%27 cy=%27210%27 r=%27202%27 stroke-width=%271.6%27/><circle cx=%27210%27 cy=%27210%27 r=%27156%27 stroke-width=%271%27/><circle cx=%27210%27 cy=%27210%27 r=%27108%27 stroke-width=%271%27/><circle cx=%27210%27 cy=%27210%27 r=%2758%27 stroke-width=%271%27/></g></svg>"),
      radial-gradient(ellipse 50% 44% at 6% 6%, rgba(56, 189, 248, 0.32), transparent 64%),
      radial-gradient(ellipse 46% 40% at 94% 10%, rgba(99, 102, 241, 0.30), transparent 64%),
      radial-gradient(ellipse 62% 42% at 50% 106%, rgba(124, 58, 237, 0.28), transparent 66%),
      linear-gradient(rgba(15, 23, 42, 0.062) 1px, transparent 1px),
      linear-gradient(90deg, rgba(15, 23, 42, 0.062) 1px, transparent 1px),
      linear-gradient(160deg, #f8fbff 0%, #e9effc 100%);
    background-size:
      9px 100%, 420px 420px, 100% 100%, 100% 100%, 100% 100%, 34px 34px, 34px 34px, 100% 100%;
    background-position:
      left top, right -190px bottom -180px, center, center, center, 0 0, 0 0, center;
    background-repeat:
      no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, repeat, repeat, no-repeat;
  }

  section.diagram h2 { border-bottom-color: #0ea5e9; }

  /* Title slide: dark mesh gradient + constellation pattern. */
  section.lead {
    color: #ffffff;
    background-color: #0b1020;
    background-image:
      linear-gradient(180deg, #38bdf8, #a78bfa),
      url("data:image/svg+xml,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27240%27 height=%27240%27><g fill=%27none%27 stroke=%27%23ffffff%27 stroke-opacity=%270.13%27 stroke-width=%271%27><path d=%27M22 44 L96 22 L158 74 L214 48%27/><path d=%27M96 22 L118 118 L158 74%27/><path d=%27M22 44 L64 138 L118 118%27/><path d=%27M64 138 L42 212 L128 202 L118 118%27/><path d=%27M158 74 L202 150 L128 202%27/></g><g fill=%27%23ffffff%27 fill-opacity=%270.28%27><circle cx=%2722%27 cy=%2744%27 r=%272%27/><circle cx=%2796%27 cy=%2722%27 r=%272.6%27/><circle cx=%27158%27 cy=%2774%27 r=%272%27/><circle cx=%27214%27 cy=%2748%27 r=%271.8%27/><circle cx=%27118%27 cy=%27118%27 r=%272.8%27/><circle cx=%2764%27 cy=%27138%27 r=%272%27/><circle cx=%2742%27 cy=%27212%27 r=%271.8%27/><circle cx=%27128%27 cy=%27202%27 r=%272.2%27/><circle cx=%27202%27 cy=%27150%27 r=%272%27/></g></svg>"),
      radial-gradient(ellipse 55% 45% at 14% 18%, rgba(56, 189, 248, 0.30), transparent 60%),
      radial-gradient(ellipse 50% 42% at 86% 24%, rgba(167, 139, 250, 0.32), transparent 60%),
      radial-gradient(ellipse 60% 45% at 72% 90%, rgba(236, 72, 153, 0.22), transparent 60%),
      radial-gradient(ellipse 55% 40% at 16% 88%, rgba(45, 212, 191, 0.18), transparent 60%),
      linear-gradient(135deg, #0b1020 0%, #141c3a 50%, #1e1b4b 100%);
    background-size:
      9px 100%, 240px 240px, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%;
    background-position: left top, 0 0, center, center, center, center, center;
    background-repeat: no-repeat, repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat;
  }

  section.lead h1     { color: #ffffff; }
  section.lead h2     { color: #e0e7ff; border-bottom: 0; padding-bottom: 0; }
  section.lead h3     { color: #c7d2fe; }
  section.lead p      { color: #f1f5f9; }
  section.lead strong { color: #a5b4fc; }
  section.lead code   { background: rgba(255, 255, 255, 0.18); border-color: rgba(255, 255, 255, 0.24); color: #ffffff; }
  section.lead a      { color: #a5b4fc; border-bottom-color: rgba(165, 180, 252, 0.45); }
  section.lead::after { color: #94a3b8; }

  /* base */
  /* ═══════════════════════════════════════════════════════════════════════
     base.css — structure, typography scale and components.

     HARD RULE: this file must never contain a literal colour or font name.
     Every colour comes from a preset variable. Every font comes from
     --font-head / --font-body. This is what lets one component library
     serve four different looks.

     This file must also never set `background` on `section`. Backgrounds
     are the preset's job, so the two files never fight and concatenation
     order does not matter.
     ═══════════════════════════════════════════════════════════════════════ */

  /* ── Slide ──────────────────────────────────────────────────────────── */

  section {
    font-family: var(--font-body);
    font-weight: var(--w-body);
    font-size: 25px;
    line-height: 1.5;
    color: var(--body);
    padding: 52px 68px;
  }

  section::after {                       /* page number */
    font-family: var(--font-head);
    font-size: 15px;
    color: var(--muted);
  }

  section.lead {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  /* ── Headings ───────────────────────────────────────────────────────── */

  h1 {
    font-family: var(--font-head);
    font-weight: var(--w-head);
    font-size: 2.5em;
    line-height: 1.05;
    letter-spacing: -0.025em;
    color: var(--ink);
    margin: 0 0 10px;
  }

  h2 {
    font-family: var(--font-head);
    font-weight: var(--w-head);
    font-size: 1.32em;
    line-height: 1.2;
    letter-spacing: -0.015em;
    color: var(--ink);
    margin: 0 0 18px;
  }

  h3 {                                   /* small uppercase section label */
    font-family: var(--font-head);
    font-weight: var(--w-head);
    font-size: 0.6em;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: var(--label);
    margin: 0 0 8px;
  }

  section.lead h1 { font-size: 3.2em; }
  section.lead h3 { letter-spacing: 0.24em; }

  /* ── Inline ─────────────────────────────────────────────────────────── */

  strong { color: var(--accent); font-weight: 600; }
  em     { color: var(--muted); font-style: normal; }

  a {
    color: var(--accent);
    text-decoration: none;
    border-bottom: 1px solid var(--accent-soft);
  }

  abbr { text-decoration: none; border-bottom: 1px dotted var(--border); cursor: help; }

  code {
    font-family: var(--font-mono);
    font-size: 0.86em;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 1px 6px;
  }

  pre {
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 0.76em;
    line-height: 1.45;
    padding: 12px 16px;
    overflow: hidden;
  }

  pre code {
    background: transparent;
    border: 0;
    padding: 0;
    color: var(--code-ink);
  }

  /* ── Lists ──────────────────────────────────────────────────────────── */

  ul, ol { margin: 6px 0; padding-left: 1.1em; }
  li     { margin: 5px 0; }
  li::marker { color: var(--accent); }

  /* ── Table ──────────────────────────────────────────────────────────── */

  /* Two things Marp's own default theme does that must be undone here:
     it scopes its table rules as `section table`, so a bare `table` selector
     loses; and it sets `display: block; width: max-content`, which leaves the
     rows shrink-wrapped even once width:100% applies. Reset display too. */
  section table {
    display: table;
    border-collapse: collapse;
    width: 100%;
    font-size: 0.84em;
    margin: 10px 0;
  }

  th {
    background: var(--surface);
    color: var(--ink);
    font-family: var(--font-head);
    font-weight: 600;
    text-align: left;
  }

  th, td { border: 1px solid var(--border); padding: 6px 11px; }
  tr:nth-child(even) td { background: var(--surface-alt); }

  /* ── Quote ──────────────────────────────────────────────────────────── */

  blockquote {
    border-left: 4px solid var(--accent);
    background: var(--surface);
    color: var(--ink);
    padding: 10px 18px;
    margin: 14px 0;
    font-style: normal;
  }

  blockquote p { margin: 4px 0; }

  /* ── Images ─────────────────────────────────────────────────────────── */

  section img { display: block; margin: 6px auto 0; max-width: 100%; max-height: 430px; }

  /* ── Components ─────────────────────────────────────────────────────── */

  .cols { display: flex; gap: 16px; margin-top: 14px; }
  .cols > * { flex: 1; min-width: 0; }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 18px 20px;
    position: relative;
    overflow: hidden;
  }

  .card-accent::before {                 /* gradient hairline on top edge */
    content: "";
    position: absolute;
    inset: 0 0 auto 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent), transparent);
  }

  .label {
    font-family: var(--font-head);
    font-weight: 600;
    font-size: 0.55em;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--label);
  }

  .metric {
    font-family: var(--font-head);
    font-weight: var(--w-head);
    font-size: 2.1em;
    line-height: 1;
    color: var(--ink);
    letter-spacing: -0.03em;
  }

  .delta      { font-size: 0.7em; margin-top: 6px; }
  .delta-up   { color: var(--ok); }
  .delta-down { color: var(--bad); }

  /* A display number set at line-height 1 leaves no room beneath it, and serif
     faces overshoot their line box, so whatever follows appears to touch the
     digits. Works out to a zero gap in either card order — guarantee the air
     here rather than in every deck. */
  .metric + * { margin-top: 8px; }

  .tag {
    font-family: var(--font-head);
    font-weight: 600;
    font-size: 0.55em;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 3px 10px;
    border-radius: 4px;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--body);
  }

  .tag-ok  { color: var(--ok);  border-color: var(--ok);  background: transparent; }
  .tag-bad { color: var(--bad); border-color: var(--bad); background: transparent; }

  .row { border-radius: 6px; transition: background 0.2s; padding: 6px 8px; }
  .row:hover { background: var(--surface); }

  details {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 12px 18px;
    margin-top: 8px;
  }

  details summary {
    font-family: var(--font-head);
    font-weight: 600;
    font-size: 0.8em;
    color: var(--accent);
    cursor: pointer;
  }

  details p { font-size: 0.78em; margin-top: 8px; }

  progress { accent-color: var(--accent); width: 100%; }
  input[type="range"], input[type="checkbox"] { accent-color: var(--accent); }

  .bar { display: flex; height: 10px; border-radius: 5px; overflow: hidden; background: var(--surface); }
---
<!-- _class: lead -->

### Вітрина стилю

# Як виглядатиме колода

Один і той самий вміст у чотирьох пресетах — щоб порівняння було чесним.
Заголовки, текст і числа тут **кириличні**: якщо шрифт не має кирилиці,
це видно одразу.

---

## Змістовий слайд

<div class="cols">
  <div class="card card-accent">
    <div class="label">Слайдів</div>
    <div class="metric">18</div>
    <div class="delta delta-up">≈18 хв виступу</div>
  </div>
  <div class="card card-accent">
    <div class="label">Своїх картинок</div>
    <div class="metric">6</div>
    <div class="delta delta-up">усі проіндексовані</div>
  </div>
  <div class="card card-accent">
    <div class="label">Переповнень</div>
    <div class="metric">0</div>
    <div class="delta delta-up">перевірено рендером</div>
  </div>
</div>

- Акцентом виділяється **тільки те, що справді важливо**
- Дрібний підпис і `моноширинний код` мають свою вагу
- Таблиця, цитата й список читаються з останнього ряду

| Крок | Хто вирішує | Коли |
| --- | --- | ---: |
| Опитування й вибір стилю | юзер | до генерації |
| Перевірка переповнень | агент | після збірки |

> Один слайд — одна думка. Решта йде в нотатки доповідача.

