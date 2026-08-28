---
marp: true
theme: default
size: 16:9
paginate: true
title: "Style preset: mono-tech"
style: |
  /* preset: mono-tech */
  /* mono-tech — engineering decks, RFCs, changelogs, API walkthroughs.
     Light, cool, technical. Monospace does the accent work instead of colour.
     IBM Plex Sans and IBM Plex Mono both carry full Cyrillic. */

  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

  :root {
    --bg:           #f6f7f9;
    --surface:      #ffffff;
    --surface-alt:  #fafbfc;
    --border:       #dfe3e8;
    --ink:          #10151c;
    --body:         #4a5461;
    --label:        #8b95a1;
    --muted:        #aab2bd;
    --accent:       #0f766e;
    --accent-2:     #0891b2;
    --accent-soft:  rgba(15, 118, 110, 0.40);
    --ok:           #15803d;
    --warn:         #b45309;
    --bad:          #be123c;
    --code-bg:      #10151c;
    --code-ink:     #dfe3e8;
    --font-head:    'IBM Plex Sans', system-ui, sans-serif;
    --font-body:    'IBM Plex Sans', system-ui, sans-serif;
    --font-mono:    'IBM Plex Mono', ui-monospace, monospace;
    --w-head:       600;
    --w-body:       400;
  }

  /* Deliberately a plain surface. An earlier draft tiled a hairline grid here;
     it was pure decoration behind text, and it made this preset read as a
     washed-out light-blueprint. The grid belongs to that preset, where the
     blueprint reading is the point. Here the monospace does the work. */
  section { background-color: var(--bg); }

  h1, h2 { letter-spacing: -0.02em; }
  h3     { font-family: var(--font-mono); font-weight: 500; letter-spacing: 0.14em; }

  .label, .tag { font-family: var(--font-mono); }
  .metric      { font-family: var(--font-mono); font-weight: 500; }

  section.lead {
    color: #dfe3e8;
    background-color: #10151c;
    background-image:
      radial-gradient(ellipse 58% 50% at 50% 6%, rgba(13, 148, 136, 0.24), transparent 66%);
  }

  section.lead h1     { color: #ffffff; }
  section.lead h2     { color: #aab2bd; }
  section.lead h3     { color: #2dd4bf; }
  section.lead p      { color: #c3cad3; }
  section.lead strong { color: #2dd4bf; }
  section.lead::after { color: #4a5461; }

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

