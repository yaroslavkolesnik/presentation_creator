---
marp: true
theme: default
size: 16:9
paginate: true
title: "Агент, який спершу питає"
style: |
  /* preset: editorial */
  /* editorial — story-led decks, product narratives, long-form.
     Warm paper ground, serif display headings, generous leading.
     Playfair Display and Lora both carry full Cyrillic. */

  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Lora:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap');

  :root {
    --bg:           #faf7f2;
    --surface:      #f2ece3;
    --surface-alt:  #f7f3ec;
    --border:       #e0d7c9;
    --ink:          #1c1917;
    --body:         #57534e;
    --label:        #8a8279;
    --muted:        #b8b1a8;
    --accent:       #a8471f;
    --accent-2:     #c2703f;
    --accent-soft:  rgba(168, 71, 31, 0.38);
    --ok:           #4d7c0f;
    --warn:         #b45309;
    --bad:          #b91c1c;
    --code-bg:      #292524;
    --code-ink:     #e7e5e4;
    --font-head:    'Playfair Display', Georgia, serif;
    --font-body:    'Lora', Georgia, serif;
    --font-mono:    'JetBrains Mono', ui-monospace, monospace;
    --w-head:       700;
    --w-body:       400;
  }

  section {
    line-height: 1.62;
    background-color: var(--bg);
    background-image:
      radial-gradient(ellipse 50% 45% at 88% 8%, rgba(168, 71, 31, 0.07), transparent 62%),
      radial-gradient(ellipse 46% 40% at 6% 94%, rgba(120, 113, 108, 0.08), transparent 62%);
  }

  h3 { font-family: var(--font-body); font-weight: 600; letter-spacing: 0.22em; }

  blockquote { border-left-width: 3px; font-style: italic; }

  section.lead {
    color: #e7e5e4;
    background-color: #1c1917;
    background-image:
      radial-gradient(ellipse 58% 48% at 22% 14%, rgba(168, 71, 31, 0.28), transparent 62%),
      radial-gradient(ellipse 52% 44% at 84% 86%, rgba(194, 112, 63, 0.20), transparent 62%);
  }

  section.lead h1     { color: #faf7f2; }
  section.lead h2     { color: #d6d3d1; }
  section.lead h3     { color: #c2703f; }
  section.lead p      { color: #d6d3d1; }
  section.lead strong { color: #e8a87c; }
  section.lead::after { color: #57534e; }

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

### Як це працює

# Агент, який спершу питає

Інструмент, що робить презентації. Найцінніше в ньому відбувається
**до** того, як зʼявиться перший слайд, і **після** того, як зʼявиться
останній.

---

## Знайоме відчуття

> «Зроби презентацію про наш проєкт.»
>
> За хвилину маєш двадцять слайдів. Гарних. Не про те.

Далі починається справжня робота: переписати половину, викинути третину,
дізнатися вже в залі, що на сьомому слайді текст обрізало.

---

## Чому так виходить

<div class="cols">
  <div class="card card-accent">
    <div class="label">Не бачить залу</div>
    <p>Хто слухатиме? Що вони вже знають? Що має лишитися в голові?</p>
  </div>
  <div class="card card-accent">
    <div class="label">Не бачить матеріалу</div>
    <p>Які в тебе є схеми, фото, цифри? Що з них варте слайда?</p>
  </div>
  <div class="card card-accent">
    <div class="label">Не бачить результату</div>
    <p>Що зрештою вийшло? Чи все влізло? Ніхто не подивився.</p>
  </div>
</div>

Це не питання розумності. Це питання **порядку дій**: писати починають
одразу, а дивитися не починають ніколи.

---

<!-- _class: lead -->

# Питає до. Перевіряє після.

Цінність не в тому, що агент пише слайди — писати вміє будь-що.
Вона у **двох краях**, які зазвичай пропускають.

---

## Край перший: розмова

Шість питань, і жодного слайда, поки на них немає відповідей.

1. Про що колода, для кого, і яка **одна думка** має лишитися
2. Звідки брати матеріал — з файлів чи з розмови
3. Скільки слайдів або скільки хвилин
4. Чи є свої зображення — і які саме
5. Який вигляд має мати колода
6. Ось план. Правимо?

Третє й шосте — ті, які зазвичай не питають. І саме вони рятують найбільше
часу.

---

## Стиль не описують. Його показують

<div class="cols">
  <div><img src="./assets/editorial.002.png" /><div class="label">теплий</div></div>
  <div><img src="./assets/light-blueprint.002.png" /><div class="label">кресленик</div></div>
  <div><img src="./assets/dark-dashboard.002.png" /><div class="label">темний</div></div>
  <div><img src="./assets/mono-tech.002.png" /><div class="label">технічний</div></div>
</div>

Один і той самий вміст у чотирьох варіантах. Обрати з картинок — секунда;
обрати з опису «тепла палітра з серифним заголовком» — лотерея.

---

## Найдешевша точка виправлення

<div class="cols">
  <div class="card">
    <div class="label">Без плану</div>
    <p>Двадцять готових слайдів. Половина не про те. Переробляти все.</p>
  </div>
  <div class="card card-accent">
    <div class="label">З планом</div>
    <p>Список із тринадцяти рядків. «Четвертий зайвий, додай приклад» —
    тридцять секунд.</p>
  </div>
</div>

Криву верстку агент полагодить сам. «Розказав не про те» — не полагодить
ніхто, крім тебе. Тому це питають до, а не після.

---

## Край другий: перевірка

> «Виглядає добре» і «добре» — різні речі.

Слайд не вміє переносити зайвий текст на наступну сторінку. Те, що не влізло,
він **мовчки обрізає**. Без попередження, без позначки. На екрані все виглядає
цілим — рядка просто немає.

Тому агент не вірить власним очам: він **вимірює** кожен слайд і дивиться
лише на ті, де числа кажуть, що є проблема.

---

## Три речі, які агент знайшов сам

<div class="cols">
  <div class="card card-accent">
    <div class="metric">38</div>
    <div class="label">пікселів обрізано</div>
    <p>На його власній вітрині стилів</p>
  </div>
  <div class="card card-accent">
    <div class="metric">1</div>
    <div class="label">файл із чужим вмістом</div>
    <p>Назва обіцяла одне, всередині інше</p>
  </div>
  <div class="card card-accent">
    <div class="metric">6</div>
    <div class="label">шрифтів без абетки</div>
    <p>Не мали українських літер</p>
  </div>
</div>

Жодну з трьох не помітила людина. Усі три знайшла перевірка.

---

## Тридцять вісім пікселів

Перший слайд, який агент зробив, щоб показувати варіанти стилю, був
**зламаний**. Нижній рядок не вміщався і зник.

Картинка виглядала бездоганно. Око не бачить того, чого немає — воно бачить
акуратний слайд, який просто закінчився трохи раніше.

Вимір побачив: **38 пікселів за краєм**. Слайд скоротили, поки його ніхто
не показав.

---

## Назва збрехала

<div class="cols">
  <div class="card">
    <div class="label">Файл називався</div>
    <p><strong>«часова вісь»</strong></p>
    <p>І стояв на слайді, підписаному «часова вісь».</p>
  </div>
  <div class="card card-accent">
    <div class="label">Усередині було</div>
    <p><strong>креслення всієї системи</strong></p>
    <p>Дві схеми переплутали місцями під час експорту.</p>
  </div>
</div>

Колода жила так, і ніхто не помітив. Агент помітив, бо **відкрив картинку
й подивився**, замість того щоб повірити її імені.

---

## Що це дає

- **Менше переробок.** Незручні питання ставлять на початку, а не після
  двадцяти готових слайдів
- **Менше сюрпризів у залі.** Обрізаний текст знаходять до виступу, а не під
  час нього
- **Матеріал використано, а не проігноровано.** Твої схеми стоять там, де
  вони доречні, бо агент їх бачив

---

<!-- _class: lead -->

# Питає до. Перевіряє після.

Між цими двома краями — звичайна робота, яку вміє робити будь-хто.
Уся різниця в тому, що хтось нарешті подивився.

