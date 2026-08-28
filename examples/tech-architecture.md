---
marp: true
theme: default
class: lead
size: 16:9
paginate: true
style: |
  /* ── Палітра ─────────────────────────────────────────── */
  :root {
    --accent:  #2563eb;
    --accent2: #7c3aed;
    --soft:    #dbeafe;
    --ink:     #0f172a;
    --muted:   #475569;
    --line:    #cbd5e1;
  }

  /* Змістові слайди: blueprint-сітка, два м'які блоби,
     мотив воронки у правому нижньому куті */
  section {
    color: #0f172a;
    font-size: 25px;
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

  /* Слайди зі схемами: холодніший відтінок і сяйво знизу */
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

  section::after { color: #475569; font-size: 15px; }

  h1 { font-size: 62px; letter-spacing: -0.02em; margin-bottom: 8px; }
  h2 {
    font-size: 33px;
    color: #0f172a;
    border-bottom: 3px solid #2563eb;
    padding-bottom: 7px;
    margin: 0 0 16px;
  }
  h3 { color: #475569; font-weight: 500; }

  strong { color: #1e3a8a; }
  em { color: #475569; }

  table { border-collapse: collapse; width: 100%; font-size: 21px; margin: 10px 0; }
  th { background: #dbeafe; color: #0f172a; font-weight: 600; }
  th, td { border: 1px solid #cbd5e1; padding: 5px 10px; }
  tr:nth-child(even) td { background: rgba(255, 255, 255, 0.55); }

  blockquote {
    border-left: 5px solid #2563eb;
    background: rgba(219, 234, 254, 0.45);
    padding: 8px 16px;
    margin: 12px 0;
    font-style: normal;
  }

  code { background: rgba(148, 163, 184, 0.18); padding: 1px 5px; border-radius: 4px; }
  pre { background: #0f172a; border-radius: 8px; font-size: 19px; padding: 12px 16px; }
  pre code { background: transparent; color: #e2e8f0; padding: 0; }

  section img { display: block; margin: 6px auto 0; max-width: 100%; max-height: 430px; }

  /* Рядок джерел на слайдах зі схемами */
  section.diagram p:last-of-type { font-size: 17px; color: #475569; margin-top: 14px; }
  section.diagram p:last-of-type a {
    color: #2563eb;
    text-decoration: none;
    border-bottom: 1px solid rgba(37, 99, 235, 0.42);
  }

  /* Титульний слайд: mesh-градієнт + патерн сузір'я */
  section.lead {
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
    background-position:
      left top, 0 0, center, center, center, center, center;
    background-repeat:
      no-repeat, repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat;
    color: #ffffff;
  }
  section.lead h1 { color: #ffffff; }
  section.lead h3 { color: #c7d2fe; font-weight: 500; }
  section.lead strong { color: #a5b4fc; }
  section.lead p { color: #f1f5f9; }
  section.lead code { background: rgba(255, 255, 255, 0.18); color: #ffffff; }
  section.lead::after { color: #94a3b8; }
  section.lead a {
    color: #a5b4fc;
    text-decoration: none;
    border-bottom: 1px solid rgba(165, 180, 252, 0.45);
  }
  section.lead p:last-of-type { font-size: 22px; color: #c7d2fe; margin-top: 26px; }
---

# AI Traffic Optimizer

### Інтелектуальна система закупівлі трафіку для Meta Ads

Трирівнева гібридна система, яка замінює порогове автоправило
**прогнозом з оцінкою невизначеності**.

`Predictive ML` → `Multi-Armed Bandits` → `Agentic LLM`

Репозиторій: [github.com/yaroslavkolesnik/Launch ↗](https://github.com/yaroslavkolesnik/Launch)

---

<!-- _class: default -->

## 1. Проблема: поріг вбиває прибутковий трафік

```
ЯКЩО cpa_base > 30 USD (last_3d) І spend_base > 100 USD  →  PAUSE
```

**Рядок за вчора не є фінальним:** Meta досчитує 24–72 год · вікно атрибуції
7–28 днів · трекери надсилають події заднім числом.

| Реальна зв'язка на D+2 |   Спостережено | Фактичний результат |
| ---------------------- | -------------: | ------------------: |
| `cpa_base`             | **181.82 USD** |       **27.27 USD** |
| Дозрілість когорти     |        **15%** |                100% |

> Поріг бачить 15% сигналу і трактує їх як 100%.
> Помилка не в константі `30`, а у **формі рішення**.

---

<!-- _class: default -->

## 2. Дані: когорти замість календарних днів

```
┌───────────────┐   ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│    ВІТРИНИ    │   │    КОГОРТА    │   │    ЗНІМОК     │   │    МОДЕЛЬ     │
│ ролапи +      │──▶│ ad × дата     │──▶│ фічі заморо-  │──▶│ вчиться лише  │
│ конверсії     │   │ кліку, D0…D30 │   │ жені + версія │   │ на зрілих     │
└───────────────┘   └───────────────┘   └───────────────┘   └───────────────┘
```

- **Джерела:** `STAT_ROLLUP_DAILY` · `CONVERSION` · `STAT_BREAKDOWN_DAILY`
- **Когорта** — ключ за датою **кліку**; депозит `D+3` іде в когорту `D0`
- **Знімок заморожений** — `recalculated_at` на живій вітрині дає **витік мітки**
- Сигнал несуть **міжетапні конверсії**, а не абсолютні значення

---

<!-- _class: diagram -->

<!--
  ДІАГРАМА — окремий слайд
  Джерело: docs/architecture/ai_traffic_optimizer/01_foundation_and_data.md
  Місце:   §1.2.5, рядки 314–332  (flowchart LR)
  Експортувати Mermaid у PNG → presentation/assets/cohort-timeline.png
  Поки файлу немає, Marp покаже порожню рамку — це очікувано.
-->

## Схема: часова вісь когорти

![w:1140](../presentation/assets/cohort-timeline.png)

Дохід третього дня належить когорті нульового — календарний рядок цього не бачить.

[Документація ↗](https://github.com/yaroslavkolesnik/Launch/blob/master/docs/architecture/ai_traffic_optimizer/01_foundation_and_data.md) · [Діаграма ↗](https://drive.google.com/file/d/1Kw6cF5AY8K2FW6sRtERlqaXc28XKWFCM/view?usp=sharing)

---

<!-- _class: default -->

## 3. Предиктивний рівень: «скільки» і «коли»

**LightGBM + Tweedie** знаходить нелінійні взаємодії, недоступні порогу:

| Показник                  | Оголошення A | Оголошення B |
| ------------------------- | -----------: | -----------: |
| `cpi_base`                |     1.50 USD | **4.00 USD** |
| CR `реєстрація → депозит` |           5% |      **25%** |
| **`roi`**                 |     **0.80** |     **2.25** |

Правило `cpi_base > 3.00 → PAUSE` зупиняє **B** — єдине прибуткове з двох.

**Цілі:** `pROI D7` на рівні оголошення · `pLTV D30` на рівні когорти.
Прогнозується **чисельник** — витрата когорти відома точно.

**Cox Proportional Hazards** повертає не ймовірність, а **функцію часу**:
**`фінально(c) ≈ спостережено(c, τ) / F(τ|X)`**

---

<!-- _class: diagram -->

<!--
  ДІАГРАМА — окремий слайд
  Джерело: docs/architecture/ai_traffic_optimizer/02_predictive_core.md
  Місце:   §2.2.5, рядки 297–318  (flowchart TD)
  Експортувати Mermaid у PNG → presentation/assets/two-models.png
  Поки файлу немає, Marp покаже порожню рамку — це очікувано.
-->

## Схема: взаємодія двох моделей

![bg right:37% fit](../presentation/assets/two-models.png)

Кокс дає криву дозрівання, бустинг — величину. Ні та, ні інша окремо не достатні.

[Документація ↗](https://github.com/yaroslavkolesnik/Launch/blob/master/docs/architecture/ai_traffic_optimizer/02_predictive_core.md) · [Діаграма ↗](https://drive.google.com/file/d/15oPtj4gPSXHmw_77nf0N71h388VWosLS/view?usp=sharing)

---

<!-- _class: default -->

## 4. Холодний старт: Thompson Sampling

```
              КОНВЕРТ 1 000 USD/добу — сума стала, крок ≤ 30%
┌─────────────────────────────────────┬─────────┬───────────────┬──────────┐
│              C1 · 0.52              │C2 · 0.13│   C3 · 0.21   │C4 · 0.14 │
│               520 USD               │ 130 USD │    210 USD    │ 140 USD  │
│               exploit               │ exploit │    explore    │ explore  │
└─────────────────────────────────────┴─────────┴───────────────┴──────────┘
```

- Нова кампанія без історії → широкий інтервал це **коректний стан**, не дефект
- **Рівний поділ** годує аутсайдерів; **ставка на кращий** убиває розвідку
- **Thompson Sampling** дає дробову частку через probability matching
- **Ціна розвідки:** `30 USD × 50 подій = 1 500 USD` за кваліфікацію плеча
- Збільшення конверта — **тільки байер**

---

<!-- _class: diagram -->

<!--
  ДІАГРАМА — окремий слайд
  Джерело: docs/architecture/ai_traffic_optimizer/03_cold_start_bandits.md
  Місце:   §3.5, рядки 352–374  (flowchart TD)
  Експортувати Mermaid у PNG → presentation/assets/bandit-loop.png
  Поки файлу немає, Marp покаже порожню рамку — це очікувано.
-->

## Схема: цикл розкладки бюджету

![bg right:41% fit](../presentation/assets/bandit-loop.png)

Цикл замикається раз на добу — і саме ця повільність робить дані придатними.

[Документація ↗](https://github.com/yaroslavkolesnik/Launch/blob/master/docs/architecture/ai_traffic_optimizer/03_cold_start_bandits.md) · [Діаграма ↗](https://drive.google.com/file/d/1qcdQ5ZLyLi88US-Tv24qtl9OtH-gNkwe/view?usp=sharing)

---

<!-- _class: default -->

## 5. Інтерфейс рішень: Agentic LLM

> **Рішення детерміноване. Згенерований лише текст.**
> Зникнення LLM позбавляє систему пояснень, але не змінює жодної дії.

**JSON-контракт входу** — усі числа рахує бекенд, модель не рахує нічого:

```json
{
  "decision": { "verdict": "wait", "on_expiry": "PAUSE" },
  "metrics_snapshot": { "cpi_base": 4.0, "cpa_base": 181.82 },
  "survival_curve": { "maturity_pct": 15.0, "projected_cpa_base": 27.27 },
  "shap_values": { "top": [{ "конверсія в депозит": 0.71 }] },
  "guardrails": { "may_invent_numbers": false }
}
```

- `confidence` **не генерує LLM** — її проставляє бекенд з ансамблю моделей
- Вихід лягає в `RECOMMENDATION` і проходить schema-валідацію до показу

---

<!-- _class: diagram -->

<!--
  ДІАГРАМА — окремий слайд
  Джерело: docs/architecture/ai_traffic_optimizer/04_explainability_llm.md
  Місце:   §4.5, рядки 327–348  (flowchart TD)
  Експортувати Mermaid у PNG → presentation/assets/llm-pipeline.png
  Поки файлу немає, Marp покаже порожню рамку — це очікувано.
-->

## Схема: від ансамблю до картки рішення

![bg right:46% fit](../presentation/assets/llm-pipeline.png)

Жодна гілка не веде з LLM напряму в рекламний кабінет.

[Документація ↗](https://github.com/yaroslavkolesnik/Launch/blob/master/docs/architecture/ai_traffic_optimizer/04_explainability_llm.md) · [Діаграма ↗](https://drive.google.com/file/d/1jbN5GWEc73I013QCc-GmGAfyZTeCwrke/view?usp=sharing)

---

<!-- _class: default -->

## 6. Оцінка: точність і гроші

**Офлайн — чи модель правильно прогнозує:**

| Метрика                         | Ціль             |
| ------------------------------- | ---------------- |
| Покриття інтервалу `[q10, q90]` | 80% ± 5 п.п.     |
| Concordance Index моделі Кокса  | ≥ 0.65           |
| Калібрування `F(τ)`             | знакове зміщення |

**False Positive неспостережуваний за конструкцією:** після паузи контрфакту
не існує — тому 5% рішень `PAUSE` ідуть у тіньовий холдаут.

**Онлайн:** A/B **за рекламним кабінетом** — усередині кабінету кампанії
конкурують в аукціоні. ≈ 8 тижнів, зчитка лише на дозрілих когортах.

**Критерій випуску:** знизити FP, **не піднявши FN** вище за baseline.

---

<!-- _class: diagram -->

<!--
  ДІАГРАМА — окремий слайд
  Джерело: docs/architecture/ai_traffic_optimizer/05_evaluation_and_metrics.md
  Місце:   §5.2.6, рядки 323–343  (flowchart TD)
  Експортувати Mermaid у PNG → presentation/assets/eval-funnel.png
  Поки файлу немає, Marp покаже порожню рамку — це очікувано.
-->

## Схема: воронка допуску моделі

![bg right:32% fit](../presentation/assets/eval-funnel.png)

Зворотні ребра істотні: жоден етап не є незворотним, викочена модель повертається на перенавчання.

[Документація ↗](https://github.com/yaroslavkolesnik/Launch/blob/master/docs/architecture/ai_traffic_optimizer/05_evaluation_and_metrics.md) · [Діаграма ↗](https://drive.google.com/file/d/1--lTAO8AXV5QSDOHgIF8SWj7_FT-3OGu/view?usp=sharing)

---

<!-- _class: default -->

## 7. XGBoost простими словами

Уявіть команду аналітиків, які прогнозують, чи окупиться кампанія:

- **Перший** робить грубий прогноз — і багато де помиляється
- **Другий** дивиться _тільки на помилки першого_ і виправляє саме їх
- **Третій** закриває сліпі зони перших двох

Це і є **бустинг**: сотні простих «дерев рішень», де кожне наступне
виправляє помилку попереднього.

**Чому не нейромережа:** вона потребує гігантських обсягів даних і довго вчиться.
XGBoost ідеально «жує» саме такі таблиці, як наші рекламні.

> Він бачить логічні ланцюжки: якщо інстал дорогий, **але** девайс — iPhone
> **і** гео — США, це все одно вигідно: конверсія в депозит буде високою.

---

<!-- _class: default -->

## 8. Agentic LLM простими словами

**Звичайна LLM** — це чатбот: питання → текст у відповідь.

**Agentic LLM** — це коли моделі дають **роль, жорсткі інструкції
та структуровані дані**, щоб вона працювала як автономний співробітник.

У нашій системі вона грає роль **Senior Media Buyer**:

- **Не вигадує цифри** — бекенд передає їй готову математику від моделей
- Її єдина робота — перекласти сухі числа людською мовою

Замість таблиці зі значенням `2.20` та інтервалом `[1.42; 2.38]` байер читає:

> «Кампанію лишаємо. Інстал дорожчий за норму, але конверсія в депозит
> утричі вища. Дані ще дозрівають — фінальний CPA очікуємо близько 27 USD.»

---

<!-- _class: default -->

## 9. Як це працює разом

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│   ДАНІ   │    │ ПРОГНОЗ  │    │  БЮДЖЕТ  │    │ПОЯСНЕННЯ │    │  БАЙЕР   │
│ когорти  │───▶│ скільки  │───▶│  бандит  │───▶│   LLM    │───▶│ рішення  │
│  і фічі  │    │  і коли  │    │  ділить  │    │ пояснює  │    │  за ним  │
└──────────┘    └──────────┘    └──────────┘    └──────────┘    └──────────┘
     ▲                                                               │
     └─────────────────────  цикл раз на добу  ──────────────────────┘
```

- **Дані** — щоночі перерахунок когорт і заморожений знімок фіч
- **Прогноз** — бустинг каже «скільки», Кокс каже «коли»
- **Бюджет** — бандит ділить **уже затверджену** суму; крок ≤ 30%
- **Пояснення** — агент перекладає числа й ставить дедлайн
- **Байер** — підтверджує; без реакції вмикається пауза

**Перші чотири блоки автоматичні, п'ятий — людина.** Система готує рішення,
але не витрачає гроші самостійно.

---

<!-- _class: diagram -->

<!--
  ДІАГРАМА — окремий слайд
  Джерело: docs/architecture/ai_traffic_optimizer/01_foundation_and_data.md
  Місце:   §1.1.3, рядки 123–169  (flowchart TD)
  Експортувати Mermaid у PNG → presentation/assets/system-overview.png
  Поки файлу немає, Marp покаже порожню рамку — це очікувано.
-->

## Схема: система цілком

![bg right:38% fit](../presentation/assets/system-overview.png)

Єдиний шлях від прогнозу до витрати грошей проходить через людину або через правило.

[Документація ↗](https://github.com/yaroslavkolesnik/Launch/blob/master/docs/architecture/ai_traffic_optimizer/01_foundation_and_data.md) · [Діаграма ↗](https://drive.google.com/file/d/1_VZ7TXbNAASEIyJVhveV5G3Xn6lyruPU/view?usp=sharing)
