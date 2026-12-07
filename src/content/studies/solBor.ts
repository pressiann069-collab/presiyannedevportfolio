import type { Section } from "../types";

// Source: "PN Digital Services — Sol & Bor Data Case File" (PDF on the page),
// AI for Data Analysis course project. Sol & Bor is a fictional hotel group with
// synthetic data; every figure below is taken from the deck.

/** A data case study rendered on its project page (StudyProject.tsx). */
export type StudyPage = {
  eyebrow: string;
  subtitle: string;
  status: string;
  meta: [string, string][];
  tags: string[];
  headline: { value: string; label: string }[];
  /** Extra header links, e.g. a live app: [label, url]. */
  links?: [string, string][];
  sections: Section[];
  closingTitle: string;
  closing: string;
  ctaLabel: string;
  pdfLabel: string;
};

const en: StudyPage = {
  eyebrow: "AI-Assisted Data Analysis · Full Case",
  subtitle:
    "More guests. Less money. Why? From 11,871 messy booking rows to three owner decisions for a two-hotel group. AI wrote and ran the Python. I checked the numbers by hand.",
  status:
    "Course project. Sol & Bor is a fictional hotel group and the data is synthetic; the figures describe this dataset only, not a real business.",
  meta: [
    ["Role", "Analyst: brief, analysis plan, AI direction, manual checks"],
    ["Tools", "AI assistant writing and running Python · NotebookLM"],
    ["Data", "6 source files · Jan–Sep 2024 / 2025 / 2026 · all in EUR"],
    ["Course", "AI for Data Analysis · SoftUni AI"],
  ],
  tags: [
    "Data cleaning",
    "Hotel KPIs",
    "Profit bridge",
    "Welch t-test",
    "Forecast",
    "AI assistant",
  ],
  headline: [
    { value: "+8.2%", label: "Nights sold, Jan–Sep 2025 → 2026 (9,593 → 10,382)" },
    { value: "−25.4%", label: "Result after ads, same period (€94.4k → €70.4k)" },
  ],
  sections: [
    {
      label: "Exhibit 01 · The Brief",
      title: "Record occupancy, a shrinking bottom line",
      blocks: [
        {
          t: "p",
          text: "Sol & Bor is a fictional group of two boutique hotels. The owner has more guests than ever and less profit. He needs three decisions by the end of November.",
        },
        {
          t: "cards",
          items: [
            { meta: "Seaside", title: "Sozopol · 42 rooms", body: "Open April–October." },
            { meta: "Mountain", title: "Bansko · 36 rooms", body: "Closed in November." },
          ],
        },
        {
          t: "table",
          head: ["#", "Decision", "Context"],
          rows: [
            [
              "01",
              "Join Booking.com Preferred Partner Plus?",
              "Commission 15% → 18% for “up to +20% visibility”, with no booking guarantee.",
            ],
            [
              "02",
              "How many seasonal staff for 2027?",
              "Rule of thumb: one seasonal hire per 120 nights sold in a month.",
            ],
            [
              "03",
              "Bring back the own-website ad budget?",
              "Spend was cut. Did direct bookings fall because of it?",
            ],
          ],
        },
        {
          t: "callout",
          label: "6 source files",
          text: "bookings.csv · rooms_and_costs.xlsx · channels_and_marketing.json · guest_reviews.csv · policies_and_contracts.pdf · brief_from_owner.txt",
        },
      ],
    },
    {
      label: "Exhibit 02 · Brief → Analytical Plan",
      title: "Every opinion became a question a file can answer",
      blocks: [
        {
          t: "p",
          text: "First, a metric tree for profit. Each branch is linked to the file and column it comes from, so every number can be traced back.",
        },
        {
          t: "flow",
          items: [
            { title: "+ Room revenue", body: "price × checked-in · bookings.csv" },
            { title: "− Commissions", body: "% per channel · channels.json" },
            { title: "− Variable costs", body: "€ per occupied night · rooms_costs.xlsx" },
            { title: "− Fixed costs", body: "€ per month · rooms_costs.xlsx" },
            { title: "− Advertising", body: "own-site spend · channels.json" },
            { title: "= Result after ads", body: "the number the owner cares about" },
          ],
        },
        {
          t: "table",
          head: ["Decision", "Question", "Metrics"],
          rows: [
            [
              "Preferred Partner Plus",
              "How many genuinely new nights cover the higher commission, plus guests who'd have booked direct anyway?",
              "incremental contribution · break-even nights · free capacity",
            ],
            [
              "Seasonal staff 2027",
              "What is monthly demand once one-off events are removed?",
              "nights sold · capacity · ceil(nights ÷ 120)",
            ],
            [
              "Own-site ads",
              "Do ad spend and direct bookings move together, aligned by booking month?",
              "direct bookings · ad spend · contribution in a test",
            ],
          ],
        },
      ],
    },
    {
      label: "Exhibit 03 · Profile & Clean",
      title: "Messy data in. Nothing deleted silently.",
      blocks: [
        {
          t: "stats",
          items: [
            { value: "11,871", label: "Raw booking rows" },
            {
              value: "11,807",
              label: "Rows after cleaning. Every fix logged with ID, old value and new value.",
            },
          ],
        },
        {
          t: "table",
          head: ["Issue", "Count", "Fix"],
          rows: [
            ["Exact duplicates", "60", "Removed, first copy kept"],
            ["Test bookings", "4", "TEST-0 … TEST-3 excluded"],
            [
              "Spelling variants",
              "5 columns",
              "“SB Bansko”, “NRF”, “Checked-out” → one label each",
            ],
            ["Mixed date formats", "2,871", "04.06.2026 → 2026-06-04"],
            ["Prices in BGN", "7,911", "“231,62 лв.” → €118.43 (÷ 1.95583)"],
            ["Impossible year", "2", "Check-out 2062-09-19 → 2025-09-19"],
            ["Nights ≠ dates", "6", "SB-102707: 5 → 3 nights, dates win"],
            ["Missing country", "552", "Kept as “Unknown”, not dropped"],
          ],
        },
        {
          t: "stats",
          items: [
            { value: "10,126", label: "Clean bookings checked-in" },
            { value: "1,536", label: "Cancelled" },
            { value: "145", label: "No-show" },
          ],
        },
        {
          t: "callout",
          label: "AI slip caught",
          text: "Dates like 04.06.2026 can be parsed as April 6 instead of June 4. I forced an explicit DD.MM.YYYY format before any number was calculated.",
        },
      ],
    },
    {
      label: "Exhibit 04 · Hotel KPIs · Jan–Sep",
      title: "Occupancy is up. The price per night is down.",
      blocks: [
        {
          t: "table",
          head: ["KPI (2026)", "Formula", "Sozopol", "Bansko", "2025 → 26"],
          rows: [
            ["Occupancy", "nights sold ÷ available room-nights", "66.9%", "53.4%", "↑"],
            ["ADR", "room revenue ÷ nights sold", "€109", "€91", "↓"],
            ["RevPAR", "room revenue ÷ available room-nights", "€73", "€48", "↑"],
            ["NetRevPAR", "(revenue − commissions) ÷ available", "€66", "€44", "↑"],
          ],
        },
        {
          t: "p",
          text: "2025 → 2026: Sozopol occupancy 59.6% → 66.9%, but ADR €111.18 → €108.62. Selling more nights lifts RevPAR. It doesn't guarantee a bigger bottom line.",
        },
        {
          t: "callout",
          label: "Manual check",
          text: "Bansko, Jan 2024: 785 nights ÷ (36 rooms × 31 days) = 70.34% ✓ matches the AI output.",
        },
      ],
    },
    {
      label: "Exhibit 05 · Where the Money Leaks",
      title: "Revenue grew €64k. The result still fell €24k.",
      blocks: [
        {
          t: "p",
          text: "Profit bridge, Jan–Sep 2025 → 2026. Each step is one ingredient of the result after advertising.",
        },
        {
          t: "flow",
          items: [
            { title: "2025 result", body: "€94.4k" },
            { title: "Room revenue", body: "+€64.2k" },
            { title: "Commissions", body: "−€16.6k" },
            { title: "Variable costs", body: "−€37.6k" },
            { title: "Fixed costs", body: "−€45.1k" },
            { title: "Ad spend", body: "+€11.2k" },
            { title: "2026 result", body: "€70.4k" },
          ],
        },
        {
          t: "table",
          head: ["Jan–Sep", "2024", "2025", "2026"],
          rows: [
            ["Nights sold", "9,183", "9,593", "10,382"],
            ["Room revenue", "€872,188", "€969,186", "€1,033,396"],
            ["Commissions", "€58,563", "€78,547", "€95,145"],
            ["Result after ads", "€61,288", "€94,384", "€70,430"],
          ],
        },
        {
          t: "callout",
          label: "Manual check",
          text: "94,383.78 − 70,429.69 = 23,954.09 € → −25.38% ✓",
        },
      ],
    },
    {
      label: "Exhibit 06 · Channel Mix",
      title: "Booking.com now sells half the nights. Direct fell to 29%.",
      blocks: [
        {
          t: "table",
          head: [
            "Share of nights, Jan–Sep",
            "Direct (site + phone)",
            "Booking.com",
            "Expedia",
            "Tour operator",
          ],
          rows: [
            ["2024", "44.1%", "35.1%", "7.6%", "13.1%"],
            ["2025", "36.5%", "41.5%", "9.1%", "12.8%"],
            ["2026", "29.3%", "49.6%", "9.4%", "11.8%"],
          ],
        },
        {
          t: "p",
          text: "Every point moved from direct to Booking.com now pays commission.",
        },
        {
          t: "stats",
          items: [
            {
              value: "55.6%",
              label: "Of Booking.com nights in 2026 used the Genius discount (2,863 / 5,146)",
            },
            {
              value: "€29,783",
              label: "Given away in Genius discounts (price after 10% off ÷ 9 = discount)",
            },
          ],
        },
        {
          t: "table",
          head: ["Flexible-rate cancellations · stays 2025–26", "Rate"],
          rows: [
            ["Booking.com", "27.3%"],
            ["Expedia", "24.7%"],
            ["Direct", "10.0%"],
            ["Tour operator", "5.5%"],
          ],
        },
        { t: "p", text: "OTA guests cancel 2.5–3× more often than direct guests." },
      ],
    },
    {
      label: "Exhibit 07 · What Guests Say",
      title: "Sozopol's guests are genuinely less happy. Bansko's dip is noise.",
      blocks: [
        {
          t: "stats",
          items: [
            {
              value: "8.98 → 8.35",
              label:
                "Sozopol avg rating /10 · 2025 (n=129) → 2026 (n=113) · p = 7.1 × 10⁻⁸ · real drop",
            },
            {
              value: "8.89 → 8.83",
              label: "Bansko avg rating /10 · 2025 (n=174) → 2026 (n=155) · p = 0.51 · just noise",
            },
          ],
        },
        {
          t: "p",
          text: "Two-sided Welch t-test, α = 0.05. In plain words: the drop in Sozopol is too big to be chance. The change in Bansko is within normal ups and downs.",
        },
        {
          t: "table",
          head: ["Why? Sozopol complaints, Jan–Sep 2026", "Share", "Reviews"],
          rows: [
            ["Noise", "33.6%", "38"],
            ["Breakfast", "21.2%", "24"],
            ["Pool", "3.5%", "4"],
            ["No complaint", "41.6%", "47"],
          ],
        },
        {
          t: "p",
          text: "113 reviews in Bulgarian and English, classified by AI.",
        },
        {
          t: "callout",
          label: "Human check",
          text: "20 reviews sampled with a fixed seed and labelled by me independently. 17 matched at once; 3 confirmed on re-reading → 20/20.",
        },
      ],
    },
    {
      label: "Exhibit 08 · Testing the Team's Opinions",
      title: "Three opinions. Three different verdicts.",
      blocks: [
        {
          t: "p",
          text: "Each opinion was rewritten as a testable hypothesis and checked against the same Jan–Sep window.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Reception says · Partly",
              title: "“Without Booking.com we'd be empty.”",
              body: "Booking.com added +1,161 nights while the total grew only +789, and direct lost −458. Growth came through Booking.com, but nothing here proves the hotels would be empty without it.",
            },
            {
              meta: "Bansko manager says · Not in scope",
              title: "“A weak December 2025 explains everything.”",
              body: "December volume really fell, 619 → 345 nights. But December sits outside the Jan–Sep comparison, so it can't explain the Jan–Sep drop.",
            },
            {
              meta: "Accountant says · Confirmed",
              title: "“Staff and food costs rise faster than prices.”",
              body: "Fixed costs +8%; variable cost per night +11.4% (Sozopol) and +7.5% (Bansko), while ADR fell −2.3% and −1.2%. The files can't split salaries from food.",
            },
          ],
        },
      ],
    },
    {
      label: "Exhibit 09 · 2027 Forecast → Staffing",
      title: "A range, not a guess: 11 seasonal staff in Sozopol, 8 in Bansko at peak",
      blocks: [
        {
          t: "cards",
          items: [
            {
              meta: "One-off #1 · Removed",
              title: "A single-day booking spike",
              body: "18 bookings made on 20.02.2026, all for 12.06.2026: 54 nights, €4,228. Not repeated in 2027.",
            },
            {
              meta: "One-off #2 · Replaced",
              title: "Bansko's weak December",
              body: "Dec 2025 swapped for Dec 2024 seasonality, adjusted for growth.",
            },
          ],
        },
        {
          t: "table",
          head: ["Nights sold · 2027", "Pessimistic", "Base", "Optimistic", "Peak staff", "Peak"],
          rows: [
            ["Sozopol", "5,443", "6,047", "6,477", "11", "Jul / Aug"],
            ["Bansko", "5,935", "6,595", "7,255", "8 (+1 standby)", "Jan / Feb"],
          ],
        },
        {
          t: "callout",
          label: "ceil(nights ÷ 120)",
          text: "Check: Bansko, Jan 2027 base = 853 nights → 853 ÷ 120 = 7.11 → 8 staff. A 9th hire if demand hits the optimistic case.",
        },
      ],
    },
    {
      label: "Exhibit 10 · Preferred Partner Plus · Scenarios",
      title: "18% commission pays off only if guests are truly new",
      blocks: [
        {
          t: "stats",
          items: [
            {
              value: "€15,291",
              label:
                "Extra cost on today's volume: €509,703 × (18% − 15%), Booking.com revenue Jan–Sep 2026",
            },
            {
              value: "263",
              label:
                "Break-even: genuinely new nights needed, ≈ 5.1% of Booking.com volume, assuming nobody switches from direct",
            },
          ],
        },
        {
          t: "table",
          head: ["Scenario", "Assumptions", "Change in result after ads vs. today"],
          rows: [
            ["Pessimistic", "+3% nights · 50% switch from direct", "−€12,172"],
            ["Base", "+8% nights · 25% switch from direct", "+€856"],
            ["Optimistic", "+15% nights · 10% switch from direct", "+€23,793"],
          ],
        },
        {
          t: "p",
          text: "The upside depends on two unknowns: how many extra nights the visibility brings, and how many guests would have booked direct anyway. The base case barely breaks even. Free July and August capacity was checked too.",
        },
      ],
    },
    {
      label: "Exhibit 11 · AI Assistant on the Contracts",
      title: "A policy assistant that cites the clause and says “I don't know”",
      blocks: [
        {
          t: "p",
          text: "Built in NotebookLM on the hotels' policies and channel contracts only. Rules: quote the exact clause, show the calculation, name missing inputs, never invent. 7/7 citations checked.",
        },
        {
          t: "table",
          head: ["Question", "Answer", "Clause"],
          rows: [
            ["12-kg dog in Bansko?", "No. The limit is 10 kg.", "§ 1.4"],
            [
              "Cancel 10 days before a July stay in Sozopol, flexible rate?",
              "First night is due; July needs 14 days' notice.",
              "§ 2.1–2.2",
            ],
            [
              "Commission on a cancelled booking where no fee was paid?",
              "None if no fee is due. Unpaid ≠ not due.",
              "§ 3.2",
            ],
            ["Undercut Booking.com by 5% on our own site?", "No. Rate parity clause.", "§ 3.3"],
            ["Commission base for a Genius booking?", "Price after the 10% discount.", "§ 3.4"],
            ["Tour operator's release date for 1 August?", "11 July (21 days before).", "§ 5.3"],
            [
              "What commission does Airbnb take?",
              "“The document has no information on this.”",
              "none",
            ],
          ],
        },
        {
          t: "callout",
          label: "AI slip caught",
          text: "In the first test the assistant treated an unpaid fee as a fee that is not due. Clause 3.2 doesn't say that. I rewrote the instructions and the answer became correct.",
        },
      ],
    },
    {
      label: "Exhibit 12 · Recommendation to the Owner",
      title: "Three decisions, each with a number and a way to check it",
      blocks: [
        {
          t: "keyValue",
          title: "01 · Preferred Partner Plus · Test, don't commit",
          rows: [
            {
              k: "Recommendation",
              v: "Join only as a controlled test. Break-even is 263 new nights; the base case adds just +€856.",
            },
            { k: "Main risk", v: "Paying 18% on guests who would have booked direct." },
            {
              k: "Measure",
              v: "Incremental Booking.com nights, direct share, free Jul/Aug rooms.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "02 · Seasonal staff 2027 · Yes, plan",
          rows: [
            {
              k: "Recommendation",
              v: "Base peak: 11 in Sozopol (Jul/Aug), 8 in Bansko (Jan/Feb). Keep a 9th on standby for Bansko if demand runs high.",
            },
            { k: "Main risk", v: "Forecast error; a new one-off event." },
            { k: "Measure", v: "Actual monthly nights vs. the forecast range." },
          ],
        },
        {
          t: "keyValue",
          title: "03 · Own-website ads · Staged test",
          rows: [
            {
              k: "Recommendation",
              v: "Don't restore the full budget automatically. Spend and direct bookings correlate at r = 0.452, which is not proof that ads bring guests.",
            },
            { k: "Main risk", v: "Cutting a channel that works, or funding one that doesn't." },
            {
              k: "Measure",
              v: "Extra direct bookings and contribution in test periods vs. control.",
            },
          ],
        },
        {
          t: "p",
          text: "Ads were aligned to the month the guest booked, not the month they stayed. That's when an ad can work.",
        },
      ],
    },
    {
      label: "Exhibit 13 · How I Used AI",
      title: "AI did the heavy lifting. I didn't trust it blindly.",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "AI did",
              items: [
                "Wrote & ran Python for profiling, cleaning, KPIs, bridge, forecast",
                "Classified guest reviews in Bulgarian & English",
                "Ran Welch t-tests & scenario maths",
                "Powered the NotebookLM policy assistant",
              ],
            },
            {
              title: "✓ I checked",
              items: [
                "Row counts: 11,871 − 60 − 4 = 11,807",
                "One month of occupancy by hand",
                "20 reviews against the AI labels",
                "Every clause the assistant cited",
                "Every number in the story vs. the CSVs",
              ],
            },
          ],
        },
        {
          t: "p",
          text: "Two AI slips caught: a date parsed as the wrong month, and “unpaid” treated as “not due”.",
        },
      ],
    },
  ],
  closingTitle: "Sitting on data you're not sure how to read?",
  closing:
    "PN Digital Services turns messy business data into clear decisions you can check: bookings, sales, reviews or ad spend.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Full Case Study (PDF)",
};

const bg: StudyPage = {
  eyebrow: "Анализ на данни с AI · Пълен кейс",
  subtitle:
    "Повече гости. По-малко пари. Защо? От 11 871 разхвърляни реда с резервации до три решения за собственика на група от два хотела. AI написа и пусна Python кода. Аз проверих числата на ръка.",
  status:
    "Курсов проект. Sol & Bor е измислена хотелска група, а данните са синтетични; числата описват само този набор от данни, не реален бизнес.",
  meta: [
    ["Роля", "Анализатор: бриф, план за анализ, насочване на AI, ръчни проверки"],
    ["Инструменти", "AI асистент, който пише и пуска Python · NotebookLM"],
    ["Данни", "6 файла · януари–септември 2024 / 2025 / 2026 · всичко в EUR"],
    ["Курс", "AI for Data Analysis · SoftUni AI"],
  ],
  tags: [
    "Почистване на данни",
    "Хотелски KPI",
    "Мост на печалбата",
    "Welch t-тест",
    "Прогноза",
    "AI асистент",
  ],
  headline: [
    { value: "+8,2%", label: "Продадени нощувки, яну–сеп 2025 → 2026 (9 593 → 10 382)" },
    { value: "−25,4%", label: "Резултат след реклама, същия период (€94,4 хил. → €70,4 хил.)" },
  ],
  sections: [
    {
      label: "Документ 01 · Брифът",
      title: "Рекордна заетост, свиващ се резултат",
      blocks: [
        {
          t: "p",
          text: "Sol & Bor е измислена група от два бутикови хотела. Собственикът има повече гости от всякога и по-малко печалба. Трябват му три решения до края на ноември.",
        },
        {
          t: "cards",
          items: [
            { meta: "Море", title: "Созопол · 42 стаи", body: "Отворен април–октомври." },
            { meta: "Планина", title: "Банско · 36 стаи", body: "Затворен през ноември." },
          ],
        },
        {
          t: "table",
          head: ["#", "Решение", "Контекст"],
          rows: [
            [
              "01",
              "Да влезе ли в Booking.com Preferred Partner Plus?",
              "Комисионна 15% → 18% за „до +20% видимост“, без гаранция за резервации.",
            ],
            [
              "02",
              "Колко сезонни служители за 2027?",
              "Правило: един сезонен служител на 120 продадени нощувки в месеца.",
            ],
            [
              "03",
              "Да върне ли рекламния бюджет за собствения сайт?",
              "Разходът беше орязан. Затова ли паднаха директните резервации?",
            ],
          ],
        },
        {
          t: "callout",
          label: "6 файла с източници",
          text: "bookings.csv · rooms_and_costs.xlsx · channels_and_marketing.json · guest_reviews.csv · policies_and_contracts.pdf · brief_from_owner.txt",
        },
      ],
    },
    {
      label: "Документ 02 · Бриф → план за анализ",
      title: "Всяко мнение стана въпрос, на който файл може да отговори",
      blocks: [
        {
          t: "p",
          text: "Първо: дърво на показателите за печалбата. Всеки клон е свързан с файла и колоната, от които идва, така че всяко число може да се проследи.",
        },
        {
          t: "flow",
          items: [
            { title: "+ Приходи от стаи", body: "цена × настанени · bookings.csv" },
            { title: "− Комисионни", body: "% по канал · channels.json" },
            { title: "− Променливи разходи", body: "€ на заета нощувка · rooms_costs.xlsx" },
            { title: "− Постоянни разходи", body: "€ на месец · rooms_costs.xlsx" },
            { title: "− Реклама", body: "разход за собствения сайт · channels.json" },
            { title: "= Резултат след реклама", body: "числото, което интересува собственика" },
          ],
        },
        {
          t: "table",
          head: ["Решение", "Въпрос", "Показатели"],
          rows: [
            [
              "Preferred Partner Plus",
              "Колко наистина нови нощувки покриват по-високата комисионна, плюс гостите, които така или иначе биха резервирали директно?",
              "допълнителен принос · нощувки за изравняване · свободен капацитет",
            ],
            [
              "Сезонен персонал 2027",
              "Какво е месечното търсене без еднократните събития?",
              "продадени нощувки · капацитет · ceil(нощувки ÷ 120)",
            ],
            [
              "Реклама за собствения сайт",
              "Движат ли се заедно рекламният разход и директните резервации, по месец на резервиране?",
              "директни резервации · рекламен разход · принос в тест",
            ],
          ],
        },
      ],
    },
    {
      label: "Документ 03 · Профилиране и почистване",
      title: "Разхвърляни данни на входа. Нищо не е изтрито тихомълком.",
      blocks: [
        {
          t: "stats",
          items: [
            { value: "11 871", label: "Сурови реда с резервации" },
            {
              value: "11 807",
              label: "Реда след почистване. Всяка поправка е записана с ID, стара и нова стойност.",
            },
          ],
        },
        {
          t: "table",
          head: ["Проблем", "Брой", "Поправка"],
          rows: [
            ["Точни дубликати", "60", "Премахнати, първото копие е запазено"],
            ["Тестови резервации", "4", "TEST-0 … TEST-3 изключени"],
            [
              "Различно изписване",
              "5 колони",
              "„SB Bansko“, „NRF“, „Checked-out“ → по един етикет",
            ],
            ["Смесени формати на дати", "2 871", "04.06.2026 → 2026-06-04"],
            ["Цени в лева", "7 911", "„231,62 лв.“ → €118,43 (÷ 1,95583)"],
            ["Невъзможна година", "2", "Напускане 2062-09-19 → 2025-09-19"],
            ["Нощувки ≠ дати", "6", "SB-102707: 5 → 3 нощувки, датите печелят"],
            ["Липсваща държава", "552", "Запазени като „Unknown“, не изтрити"],
          ],
        },
        {
          t: "stats",
          items: [
            { value: "10 126", label: "Чисти резервации с настаняване" },
            { value: "1 536", label: "Анулирани" },
            { value: "145", label: "Неявили се" },
          ],
        },
        {
          t: "callout",
          label: "Хваната грешка на AI",
          text: "Дати като 04.06.2026 могат да се прочетат като 6 април вместо 4 юни. Наложих изричен формат DD.MM.YYYY, преди да се изчисли каквото и да е число.",
        },
      ],
    },
    {
      label: "Документ 04 · Хотелски KPI · януари–септември",
      title: "Заетостта расте. Цената на нощувка пада.",
      blocks: [
        {
          t: "table",
          head: ["KPI (2026)", "Формула", "Созопол", "Банско", "2025 → 26"],
          rows: [
            ["Заетост", "продадени нощувки ÷ налични стая-нощувки", "66,9%", "53,4%", "↑"],
            ["ADR", "приходи от стаи ÷ продадени нощувки", "€109", "€91", "↓"],
            ["RevPAR", "приходи от стаи ÷ налични стая-нощувки", "€73", "€48", "↑"],
            ["NetRevPAR", "(приходи − комисионни) ÷ налични", "€66", "€44", "↑"],
          ],
        },
        {
          t: "p",
          text: "2025 → 2026: заетостта в Созопол 59,6% → 66,9%, но ADR €111,18 → €108,62. Повече продадени нощувки вдигат RevPAR, но не гарантират по-добър краен резултат.",
        },
        {
          t: "callout",
          label: "Ръчна проверка",
          text: "Банско, януари 2024: 785 нощувки ÷ (36 стаи × 31 дни) = 70,34% ✓ съвпада с резултата на AI.",
        },
      ],
    },
    {
      label: "Документ 05 · Къде изтичат парите",
      title: "Приходите растат с €64 хил. Резултатът пак пада с €24 хил.",
      blocks: [
        {
          t: "p",
          text: "Мост на печалбата, януари–септември 2025 → 2026. Всяка стъпка е една съставка на резултата след реклама.",
        },
        {
          t: "flow",
          items: [
            { title: "Резултат 2025", body: "€94,4 хил." },
            { title: "Приходи от стаи", body: "+€64,2 хил." },
            { title: "Комисионни", body: "−€16,6 хил." },
            { title: "Променливи разходи", body: "−€37,6 хил." },
            { title: "Постоянни разходи", body: "−€45,1 хил." },
            { title: "Рекламен разход", body: "+€11,2 хил." },
            { title: "Резултат 2026", body: "€70,4 хил." },
          ],
        },
        {
          t: "table",
          head: ["Януари–септември", "2024", "2025", "2026"],
          rows: [
            ["Продадени нощувки", "9 183", "9 593", "10 382"],
            ["Приходи от стаи", "€872 188", "€969 186", "€1 033 396"],
            ["Комисионни", "€58 563", "€78 547", "€95 145"],
            ["Резултат след реклама", "€61 288", "€94 384", "€70 430"],
          ],
        },
        {
          t: "callout",
          label: "Ръчна проверка",
          text: "94 383,78 − 70 429,69 = 23 954,09 € → −25,38% ✓",
        },
      ],
    },
    {
      label: "Документ 06 · Микс от канали",
      title: "Booking.com вече продава половината нощувки. Директните паднаха до 29%.",
      blocks: [
        {
          t: "table",
          head: [
            "Дял от нощувките, яну–сеп",
            "Директно (сайт + телефон)",
            "Booking.com",
            "Expedia",
            "Туроператор",
          ],
          rows: [
            ["2024", "44,1%", "35,1%", "7,6%", "13,1%"],
            ["2025", "36,5%", "41,5%", "9,1%", "12,8%"],
            ["2026", "29,3%", "49,6%", "9,4%", "11,8%"],
          ],
        },
        {
          t: "p",
          text: "Всеки процентен пункт, преминал от директни резервации към Booking.com, вече плаща комисионна.",
        },
        {
          t: "stats",
          items: [
            {
              value: "55,6%",
              label: "От нощувките през Booking.com през 2026 са с отстъпка Genius (2 863 / 5 146)",
            },
            {
              value: "€29 783",
              label: "Дадени като отстъпки Genius (цена след 10% отстъпка ÷ 9 = отстъпката)",
            },
          ],
        },
        {
          t: "table",
          head: ["Анулации при гъвкава цена · престои 2025–26", "Дял"],
          rows: [
            ["Booking.com", "27,3%"],
            ["Expedia", "24,7%"],
            ["Директно", "10,0%"],
            ["Туроператор", "5,5%"],
          ],
        },
        {
          t: "p",
          text: "Гостите от OTA платформите анулират 2,5–3 пъти по-често от директните.",
        },
      ],
    },
    {
      label: "Документ 07 · Какво казват гостите",
      title: "Гостите в Созопол наистина са по-недоволни. Спадът в Банско е шум.",
      blocks: [
        {
          t: "stats",
          items: [
            {
              value: "8,98 → 8,35",
              label:
                "Созопол, средна оценка /10 · 2025 (n=129) → 2026 (n=113) · p = 7,1 × 10⁻⁸ · реален спад",
            },
            {
              value: "8,89 → 8,83",
              label:
                "Банско, средна оценка /10 · 2025 (n=174) → 2026 (n=155) · p = 0,51 · просто шум",
            },
          ],
        },
        {
          t: "p",
          text: "Двустранен Welch t-тест, α = 0,05. С прости думи: спадът в Созопол е твърде голям, за да е случаен. Промяната в Банско е в рамките на нормалните колебания.",
        },
        {
          t: "table",
          head: ["Защо? Оплаквания в Созопол, яну–сеп 2026", "Дял", "Отзиви"],
          rows: [
            ["Шум", "33,6%", "38"],
            ["Закуска", "21,2%", "24"],
            ["Басейн", "3,5%", "4"],
            ["Без оплакване", "41,6%", "47"],
          ],
        },
        {
          t: "p",
          text: "113 отзива на български и английски, класифицирани от AI.",
        },
        {
          t: "callout",
          label: "Човешка проверка",
          text: "20 отзива, избрани с фиксиран seed и етикирани от мен независимо. 17 съвпаднаха веднага; 3 се потвърдиха при повторно четене → 20/20.",
        },
      ],
    },
    {
      label: "Документ 08 · Проверка на мненията на екипа",
      title: "Три мнения. Три различни присъди.",
      blocks: [
        {
          t: "p",
          text: "Всяко мнение е преформулирано като проверима хипотеза и тествано за същия период януари–септември.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Рецепцията · Отчасти",
              title: "„Без Booking.com щяхме да сме празни.“",
              body: "Booking.com добави +1 161 нощувки, докато общо ръстът е само +789, а директните загубиха −458. Растежът дойде през Booking.com, но нищо тук не доказва, че хотелите биха били празни без него.",
            },
            {
              meta: "Мениджърът в Банско · Извън обхвата",
              title: "„Слабият декември 2025 обяснява всичко.“",
              body: "Обемът през декември наистина падна, 619 → 345 нощувки. Но декември е извън сравнението януари–септември, затова не може да обясни спада в него.",
            },
            {
              meta: "Счетоводителят · Потвърдено",
              title: "„Разходите за персонал и храна растат по-бързо от цените.“",
              body: "Постоянните разходи +8%; променливият разход на нощувка +11,4% (Созопол) и +7,5% (Банско), докато ADR падна с −2,3% и −1,2%. Файловете не позволяват заплатите да се отделят от храната.",
            },
          ],
        },
      ],
    },
    {
      label: "Документ 09 · Прогноза 2027 → персонал",
      title: "Диапазон, не догадка: 11 сезонни служители в Созопол и 8 в Банско в пика",
      blocks: [
        {
          t: "cards",
          items: [
            {
              meta: "Еднократно #1 · Премахнато",
              title: "Скок от резервации в един ден",
              body: "18 резервации, направени на 20.02.2026, всички за 12.06.2026: 54 нощувки, €4 228. Няма да се повтори през 2027.",
            },
            {
              meta: "Еднократно #2 · Заменено",
              title: "Слабият декември в Банско",
              body: "Декември 2025 е заменен със сезонността на декември 2024, коригирана за растежа.",
            },
          ],
        },
        {
          t: "table",
          head: [
            "Продадени нощувки · 2027",
            "Песимистичен",
            "Базов",
            "Оптимистичен",
            "Персонал в пика",
            "Пик",
          ],
          rows: [
            ["Созопол", "5 443", "6 047", "6 477", "11", "юли / авг"],
            ["Банско", "5 935", "6 595", "7 255", "8 (+1 в готовност)", "яну / фев"],
          ],
        },
        {
          t: "callout",
          label: "ceil(нощувки ÷ 120)",
          text: "Проверка: Банско, януари 2027, базов сценарий = 853 нощувки → 853 ÷ 120 = 7,11 → 8 служители. Девети служител, ако търсенето стигне оптимистичния сценарий.",
        },
      ],
    },
    {
      label: "Документ 10 · Preferred Partner Plus · сценарии",
      title: "18% комисионна се изплаща само ако гостите са наистина нови",
      blocks: [
        {
          t: "stats",
          items: [
            {
              value: "€15 291",
              label:
                "Допълнителен разход при днешния обем: €509 703 × (18% − 15%), приходи от Booking.com яну–сеп 2026",
            },
            {
              value: "263",
              label:
                "Нощувки за изравняване: толкова наистина нови нощувки са нужни, ≈ 5,1% от обема на Booking.com, ако никой не премине от директни резервации",
            },
          ],
        },
        {
          t: "table",
          head: ["Сценарий", "Допускания", "Промяна в резултата след реклама спрямо днес"],
          rows: [
            ["Песимистичен", "+3% нощувки · 50% преминават от директни", "−€12 172"],
            ["Базов", "+8% нощувки · 25% преминават от директни", "+€856"],
            ["Оптимистичен", "+15% нощувки · 10% преминават от директни", "+€23 793"],
          ],
        },
        {
          t: "p",
          text: "Ползата зависи от две неизвестни: колко допълнителни нощувки носи видимостта и колко гости така или иначе биха резервирали директно. Базовият сценарий едва се изравнява. Проверен е и свободният капацитет през юли и август.",
        },
      ],
    },
    {
      label: "Документ 11 · AI асистент за договорите",
      title: "Асистент по правилата, който цитира клаузата и казва „не знам“",
      blocks: [
        {
          t: "p",
          text: "Изграден в NotebookLM само върху правилата на хотелите и договорите с каналите. Правила: цитирай точната клауза, покажи изчислението, назови липсващите данни, никога не измисляй. Проверени 7/7 цитата.",
        },
        {
          t: "table",
          head: ["Въпрос", "Отговор", "Клауза"],
          rows: [
            ["Куче от 12 кг в Банско?", "Не. Лимитът е 10 кг.", "§ 1.4"],
            [
              "Анулация 10 дни преди престой през юли в Созопол, гъвкава цена?",
              "Дължи се първата нощувка; за юли е нужно предизвестие от 14 дни.",
              "§ 2.1–2.2",
            ],
            [
              "Комисионна за анулирана резервация, по която не е платена такса?",
              "Няма, ако не се дължи такса. Неплатена ≠ недължима.",
              "§ 3.2",
            ],
            [
              "Може ли на собствения сайт да сме с 5% под Booking.com?",
              "Не. Клауза за ценови паритет.",
              "§ 3.3",
            ],
            ["База за комисионна при Genius резервация?", "Цената след 10% отстъпка.", "§ 3.4"],
            [
              "Дата за освобождаване на туроператора за 1 август?",
              "11 юли (21 дни преди).",
              "§ 5.3",
            ],
            ["Каква комисионна взема Airbnb?", "„Документът няма информация по въпроса.“", "няма"],
          ],
        },
        {
          t: "callout",
          label: "Хваната грешка на AI",
          text: "При първия тест асистентът прие неплатена такса за недължима. Клауза 3.2 не казва това. Пренаписах инструкциите и отговорът стана верен.",
        },
      ],
    },
    {
      label: "Документ 12 · Препоръка към собственика",
      title: "Три решения, всяко с число и начин да се провери",
      blocks: [
        {
          t: "keyValue",
          title: "01 · Preferred Partner Plus · Тест, не ангажимент",
          rows: [
            {
              k: "Препоръка",
              v: "Да влезе само като контролиран тест. Изравняването е при 263 нови нощувки; базовият сценарий добавя едва +€856.",
            },
            {
              k: "Основен риск",
              v: "Да плаща 18% за гости, които биха резервирали директно.",
            },
            {
              k: "Измерване",
              v: "Допълнителни нощувки от Booking.com, дял на директните, свободни стаи през юли/август.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "02 · Сезонен персонал 2027 · Да, по план",
          rows: [
            {
              k: "Препоръка",
              v: "Базов пик: 11 в Созопол (юли/август), 8 в Банско (януари/февруари). Девети в готовност за Банско при силно търсене.",
            },
            { k: "Основен риск", v: "Грешка в прогнозата; ново еднократно събитие." },
            { k: "Измерване", v: "Реалните месечни нощувки спрямо диапазона на прогнозата." },
          ],
        },
        {
          t: "keyValue",
          title: "03 · Реклама за собствения сайт · Поетапен тест",
          rows: [
            {
              k: "Препоръка",
              v: "Да не се връща автоматично целият бюджет. Разходът и директните резервации корелират с r = 0,452, което не доказва, че рекламата носи гости.",
            },
            {
              k: "Основен риск",
              v: "Да се спре работещ канал или да се финансира неработещ.",
            },
            {
              k: "Измерване",
              v: "Допълнителни директни резервации и принос в тестовите периоди спрямо контролни.",
            },
          ],
        },
        {
          t: "p",
          text: "Рекламата е съпоставена с месеца, в който гостът е резервирал, а не с месеца на престоя. Тогава рекламата може да подейства.",
        },
      ],
    },
    {
      label: "Документ 13 · Как използвах AI",
      title: "AI свърши тежката работа. Не му се доверих сляпо.",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "AI направи",
              items: [
                "Написа и пусна Python за профилиране, почистване, KPI, мост на печалбата и прогноза",
                "Класифицира отзивите на гостите на български и английски",
                "Направи Welch t-тестовете и изчисленията по сценарии",
                "Захрани асистента по правилата в NotebookLM",
              ],
            },
            {
              title: "✓ Аз проверих",
              items: [
                "Броя редове: 11 871 − 60 − 4 = 11 807",
                "Един месец заетост на ръка",
                "20 отзива срещу етикетите на AI",
                "Всяка клауза, цитирана от асистента",
                "Всяко число в историята спрямо CSV файловете",
              ],
            },
          ],
        },
        {
          t: "p",
          text: "Хванати две грешки на AI: дата, прочетена като грешен месец, и „неплатена“, приета за „недължима“.",
        },
      ],
    },
  ],
  closingTitle: "Имате данни, които не сте сигурни как да прочетете?",
  closing:
    "PN Digital Services превръща разхвърляни бизнес данни в ясни решения, които можете да проверите: резервации, продажби, отзиви или рекламни разходи.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж пълното кейс стъди (PDF)",
};

export const solBorStudy = { en, bg };
