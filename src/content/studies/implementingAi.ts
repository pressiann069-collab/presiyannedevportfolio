import type { StudyPage } from "./solBor";

// Source: "Implementing AI in Business" practical exam (SoftUni AI, Nov 2026, 15 pages), built on the
// course's ShopTech training case. All internal figures are course assumptions; no results are claimed.

const en: StudyPage = {
  eyebrow: "Implementing AI in Business · SoftUni AI · Course Project",
  subtitle:
    "A full AI implementation case for ShopTech, an online electronics store with about 250 employees: from a readiness scorecard and a backlog of use cases to vendor choice, a grounded assistant, a controlled pilot, a three-year business case and a 12-month roadmap.",
  status:
    "Practical exam for Implementing AI in Business (SoftUni AI, November 2026), built on the course's ShopTech training case. Apart from the store's profile and size, all internal figures are assumptions that the proposed pilot would test; no results are claimed.",
  meta: [
    ["Case", "ShopTech · online electronics store, ~250 employees"],
    ["Chosen use case", "Draft replies with a source, checked by the operator"],
    [
      "Tools",
      "Google Sheets, AI chat assistants, a local RAG prototype, Gemini / GPT / Claude APIs compared",
    ],
    ["Scope", "11 tasks · readiness to roadmap"],
  ],
  tags: [
    "AI strategy",
    "Use-case prioritisation",
    "Vendor selection",
    "RAG",
    "AI governance",
    "ROI",
    "Change management",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Readiness and backlog",
      title: "Where ShopTech stands, and what AI could fix",
      blocks: [
        {
          t: "keyValue",
          title: "AI readiness scorecard (1–5)",
          rows: [
            { k: "Strategy", v: "2 · a goal of faster service, but no implementation budget" },
            { k: "Data", v: "3 · the CRM stores enquiries; duplicated instructions need review" },
            {
              k: "Technology and processes",
              v: "3 · time and category are recorded; no link to a knowledge base",
            },
            { k: "People and skills", v: "1 · no training in checking sources" },
            {
              k: "Governance and risk",
              v: "1 · no approved rules for access or for responding to an error",
            },
            {
              k: "Culture and knowledge",
              v: "2 · colleagues try AI alone and rarely share what they learn",
            },
          ],
        },
        {
          t: "p",
          text: "Average 12 ÷ 6 = 2.0: level 2 of 5, experimentation, with people and governance the weakest. Across customer service, marketing, logistics and finance, 15 ideas were grouped by cause (repetitive tasks, bottlenecks, unused data) and eight were written as “For [role] we use AI to [task], which will [result], measured by [KPI]”.",
        },
      ],
    },
    {
      label: "02 · Hype filter and scoring",
      title: "Only one quick win survives",
      blocks: [
        {
          t: "p",
          text: "A sceptical operations director tested each idea against the simplest alternative. Shipment look-ups and invoice totals were dropped for a direct integration and a formula; delay and churn prediction wait for data. The four survivors were scored on six criteria with SUMPRODUCT.",
        },
        {
          t: "table",
          head: ["Use case", "Weighted score (of 5)", "Effort", "Verdict"],
          rows: [
            ["A. Draft replies", "4.45", "2", "Quick win · chosen"],
            [
              "C. Product descriptions",
              "4.10",
              "1",
              "Fill-in: helps only when new products are published",
            ],
            ["B. Ticket routing", "3.70", "3", "Major project"],
            ["D. Return reasons", "3.00", "4", "Major project"],
          ],
        },
        {
          t: "callout",
          label: "Sensitivity check",
          text: "If A's impact score falls from 5 to 4, its result becomes 4.15 and its lead over C shrinks to 0.05 points, so the savings are verified before scaling.",
        },
      ],
    },
    {
      label: "03 · Opportunity canvas and vendor choice",
      title: "From 8 to 6 minutes per case, with the check kept",
      blocks: [
        {
          t: "p",
          text: "4,000 eligible enquiries a month at 8 minutes and 15 USD an hour cost 8,000 USD in labour, 3,000 of it in searching and writing. The target cuts that middle step from 3 minutes to 1; the operator's check stays. At 70% usage the average becomes 6.6 minutes, with at least 95% accuracy.",
        },
        {
          t: "table",
          head: ["API (standard prices)", "Cost for 2,800 requests", "Weighted score"],
          rows: [
            ["Gemini 3.1 Flash-Lite", "2.66 USD", "4.10 · chosen"],
            ["GPT-5.4 mini", "7.98 USD", "3.60"],
            ["Claude Haiku 4.5", "9.80 USD", "3.30"],
          ],
        },
        {
          t: "p",
          text: "MoSCoW requirements: a source for every claim, refusal when data is missing, anonymisation, role-based access and manual sending. At this volume the price gap is a few dollars a month, so quality and data terms decide; EU processing needs Google Cloud's regional endpoint, and without it Gemini's lead over GPT falls to 0.10.",
        },
      ],
    },
    {
      label: "04 · Data, RAG and governance",
      title: "An assistant that refuses when there is no source",
      blocks: [
        {
          t: "p",
          text: "A local prototype answers only from three anonymised training documents (delivery, returns, service) and cites the document code. Four covered questions were answered correctly from the right source, and the out-of-scope question (“Is there a student discount?”) was refused and referred to an operator.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Permitted tools",
              body: "Only the local prototype and a demo assistant with synthetic examples; the company API after approval. Real cases never go into personal accounts.",
            },
            {
              title: "Prohibited data",
              body: "No names, phone numbers, addresses, order numbers, payment data, passwords, contracts or full conversations.",
            },
            {
              title: "Human review",
              body: "The operator opens the cited excerpt, checks deadlines and edits before sending. The assistant cannot send messages.",
            },
            {
              title: "Incidents",
              body: "Stop, notify the manager and IT, disable access, log without customer text, and re-test before reactivation.",
            },
          ],
        },
      ],
    },
    {
      label: "05 · Pilot and business case",
      title: "An eight-week controlled pilot, and what it has to prove",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Weeks 1–2",
              body: "Baseline without AI: time, accuracy and repeat contacts.",
            },
            {
              title: "Week 3",
              body: "Training: 8 operators, admitted with 9 of 10 correct and no critical error.",
            },
            {
              title: "Weeks 4–7",
              body: "Random 1:1 split with a control group on FAQ and templates; at least 500 cases per group.",
            },
            {
              title: "Week 8",
              body: "Two blind reviewers score 100 replies per group; then stop, improve, scale or continue.",
            },
          ],
        },
        {
          t: "table",
          head: ["36 months", "Pessimistic", "Realistic", "Optimistic"],
          rows: [
            [
              "Minutes saved / usage / time put to use",
              "1 / 45% / 40%",
              "2 / 70% / 60%",
              "3 / 85% / 75%",
            ],
            ["Benefits (USD)", "6,480", "30,240", "68,850"],
            ["Total cost of ownership (USD)", "16,200", "16,200", "16,200"],
            ["ROI", "−60%", "86.7%", "325%"],
            ["Payback after launch", "none", "10 months", "3.35 months"],
          ],
        },
        {
          t: "callout",
          label: "CFO check",
          text: "The benefit is freed capacity, not cash savings. Zero ROI over 36 months needs 450 USD of gross benefit a month (30 hours put to use); without proven use of the time, the benefit may be zero.",
        },
      ],
    },
    {
      label: "06 · Change, KPIs and roadmap",
      title: "Each step starts only after a Go decision on the last",
      blocks: [
        {
          t: "p",
          text: "A stakeholder map and RACI give one accountable person per decision, and a simulated conversation answers the three objections of a sceptical operator. A KPI tree links lower cost to leading indicators (data, usage, quality) and lagging ones (time, repeat contacts, gross benefit), each with an owner and a threshold.",
        },
        {
          t: "flow",
          items: [
            {
              title: "Q1 · A. Draft replies pilot",
              body: "Go: ≥95% accepted, 1.4 min saved, 70% usage, 30 hours a month redirected.",
            },
            { title: "Q2 · A. Second shift", body: "Go: ≥450 USD gross benefit a month." },
            {
              title: "Q3 · B. Ticket routing",
              body: "Go: ≥20% fewer wrong routes than the rules.",
            },
            {
              title: "Q4 · D. Return reasons",
              body: "Go: ≥15 pp more recognised reasons than manual coding.",
            },
          ],
        },
      ],
    },
  ],
  closingTitle: "Need an AI project that has to prove itself before it scales?",
  closing:
    "I turn AI ideas into a scored backlog, a grounded pilot with a control group and a business case with a clear stop threshold.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Full Exam (PDF)",
};

const bg: StudyPage = {
  eyebrow: "Implementing AI in Business · SoftUni AI · Курсов проект",
  subtitle:
    "Пълен казус по внедряване на AI за ShopTech, онлайн магазин за електроника с около 250 служители: от оценка на готовността и списък с идеи до избор на доставчик, AI асистент с източници, контролиран пилот, бизнес казус за три години и пътна карта за 12 месеца.",
  status:
    "Практически изпит по Implementing AI in Business (SoftUni AI, ноември 2026 г.) върху учебния казус ShopTech от курса. Освен профила и размера на магазина, всички вътрешни числа са допускания, които предложеният пилот би проверил; не се твърдят резултати.",
  meta: [
    ["Казус", "ShopTech · онлайн магазин за електроника, ~250 служители"],
    ["Избран сценарий", "Чернови на отговори с източник, проверени от оператора"],
    [
      "Инструменти",
      "Google Sheets, AI чат асистенти, локален RAG прототип, сравнени Gemini / GPT / Claude API",
    ],
    ["Обхват", "11 задачи · от готовност до пътна карта"],
  ],
  tags: [
    "AI стратегия",
    "Приоритизиране",
    "Избор на доставчик",
    "RAG",
    "AI управление",
    "ROI",
    "Управление на промяната",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Готовност и идеи",
      title: "Къде е ShopTech и какво може да оправи AI",
      blocks: [
        {
          t: "keyValue",
          title: "Оценка на готовността за AI (1–5)",
          rows: [
            { k: "Стратегия", v: "2 · има цел за по-бързо обслужване, но няма бюджет" },
            {
              k: "Данни",
              v: "3 · CRM пази запитванията; дублираните инструкции трябва да се прегледат",
            },
            {
              k: "Технологии и процеси",
              v: "3 · записват се време и категория; няма връзка с база знания",
            },
            { k: "Хора и умения", v: "1 · няма обучение за проверка на източници" },
            {
              k: "Управление и риск",
              v: "1 · няма одобрени правила за достъп и реакция при грешка",
            },
            { k: "Култура и знания", v: "2 · колегите пробват AI поотделно и рядко споделят" },
          ],
        },
        {
          t: "p",
          text: "Средно 12 ÷ 6 = 2,0: ниво 2 от 5, експериментиране, като най-слаби са хората и управлението на риска. В обслужване на клиенти, маркетинг, логистика и финанси 15 идеи са групирани по причина (повтарящи се задачи, тесни места, неизползвани данни), а осем са формулирани като „За [роля] използваме AI за [задача], което ще [резултат], измерено чрез [KPI]“.",
        },
      ],
    },
    {
      label: "02 · Филтър за хайп и оценяване",
      title: "Остава само една бърза победа",
      blocks: [
        {
          t: "p",
          text: "Скептичен оперативен директор сравнява всяка идея с най-простата алтернатива. Проверката на пратки и сумирането на фактури отпадат в полза на директна интеграция и формула; прогнозите за забавяния и отлив чакат данни. Четирите оцелели идеи са оценени по шест критерия със SUMPRODUCT.",
        },
        {
          t: "table",
          head: ["Сценарий", "Претеглена оценка (от 5)", "Усилие", "Извод"],
          rows: [
            ["A. Чернови на отговори", "4,45", "2", "Бърза победа · избран"],
            ["C. Продуктови описания", "4,10", "1", "Допълнение: помага само при нови продукти"],
            ["B. Насочване на запитвания", "3,70", "3", "Голям проект"],
            ["D. Причини за връщане", "3,00", "4", "Голям проект"],
          ],
        },
        {
          t: "callout",
          label: "Проверка на чувствителността",
          text: "Ако въздействието на A падне от 5 на 4, резултатът става 4,15, а преднината пред C — само 0,05 точки, затова спестяванията се проверяват преди мащабиране.",
        },
      ],
    },
    {
      label: "03 · Карта на възможността и избор на доставчик",
      title: "От 8 на 6 минути на случай, като проверката остава",
      blocks: [
        {
          t: "p",
          text: "4 000 подходящи запитвания на месец по 8 минути и 15 USD на час струват 8 000 USD труд, от които 3 000 за търсене и писане. Целта свива тази стъпка от 3 на 1 минута; проверката от оператора остава. При 70% използване средното става 6,6 минути, с точност поне 95%.",
        },
        {
          t: "table",
          head: ["API (стандартни цени)", "Цена за 2 800 заявки", "Претеглена оценка"],
          rows: [
            ["Gemini 3.1 Flash-Lite", "2,66 USD", "4,10 · избран"],
            ["GPT-5.4 mini", "7,98 USD", "3,60"],
            ["Claude Haiku 4.5", "9,80 USD", "3,30"],
          ],
        },
        {
          t: "p",
          text: "Изисквания по MoSCoW: източник за всяко твърдение, отказ при липса на данни, анонимизиране, достъп по роли и ръчно изпращане. При този обем разликата в цената е няколко долара на месец, затова решават качеството и условията за данните; обработката в ЕС изисква регионалния endpoint на Google Cloud, а без него преднината на Gemini пред GPT пада до 0,10.",
        },
      ],
    },
    {
      label: "04 · Данни, RAG и управление",
      title: "Асистент, който отказва, когато няма източник",
      blocks: [
        {
          t: "p",
          text: "Локален прототип отговаря само от три анонимизирани учебни документа (доставка, връщане, сервиз) и цитира кода на документа. Четирите покрити въпроса получават верен отговор от правилния източник, а въпросът извън обхвата („Има ли студентска отстъпка?“) е отказан и пренасочен към оператор.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Разрешени инструменти",
              body: "Само локалният прототип и демо асистент със синтетични примери; фирменото API след одобрение. Реални случаи никога в лични профили.",
            },
            {
              title: "Забранени данни",
              body: "Без имена, телефони, адреси, номера на поръчки, платежни данни, пароли, договори или цели разговори.",
            },
            {
              title: "Човешка проверка",
              body: "Операторът отваря цитирания откъс, проверява сроковете и редактира преди изпращане. Асистентът не може да изпраща.",
            },
            {
              title: "Инциденти",
              body: "Спиране, уведомяване на мениджъра и IT, спиране на достъпа, запис без текст на клиента и повторен тест преди пускане.",
            },
          ],
        },
      ],
    },
    {
      label: "05 · Пилот и бизнес казус",
      title: "Контролиран пилот за осем седмици и какво трябва да докаже",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Седмици 1–2",
              body: "Изходно ниво без AI: време, точност и повторни контакти.",
            },
            {
              title: "Седмица 3",
              body: "Обучение: 8 оператора, допуснати с 9 от 10 верни и без критична грешка.",
            },
            {
              title: "Седмици 4–7",
              body: "Случайно разделяне 1:1 с контролна група на FAQ и шаблони; поне 500 случая на група.",
            },
            {
              title: "Седмица 8",
              body: "Двама слепи оценители оценяват по 100 отговора на група; после спиране, подобрение, мащабиране или удължаване.",
            },
          ],
        },
        {
          t: "table",
          head: ["36 месеца", "Песимистичен", "Реалистичен", "Оптимистичен"],
          rows: [
            [
              "Спестени минути / използване / използвано време",
              "1 / 45% / 40%",
              "2 / 70% / 60%",
              "3 / 85% / 75%",
            ],
            ["Ползи (USD)", "6 480", "30 240", "68 850"],
            ["Обща цена на притежание (USD)", "16 200", "16 200", "16 200"],
            ["ROI", "−60%", "86,7%", "325%"],
            ["Изплащане след старта", "няма", "10 месеца", "3,35 месеца"],
          ],
        },
        {
          t: "callout",
          label: "Проверка от финансов директор",
          text: "Ползата е освободен капацитет, а не парично спестяване. Нулев ROI за 36 месеца изисква 450 USD брутна полза на месец (30 използвани часа); без доказано използване на времето ползата може да е нула.",
        },
      ],
    },
    {
      label: "06 · Промяна, KPI и пътна карта",
      title: "Всяка стъпка започва само след „Go“ за предишната",
      blocks: [
        {
          t: "p",
          text: "Карта на заинтересованите страни и RACI дават по един отговорен за всяко решение, а симулиран разговор отговаря на трите възражения на скептичен оператор. KPI дървото свързва по-ниските разходи с водещи показатели (данни, използване, качество) и изоставащи (време, повторни контакти, брутна полза), всеки със собственик и праг.",
        },
        {
          t: "flow",
          items: [
            {
              title: "Q1 · A. Пилот с чернови",
              body: "Go: ≥95% приети, 1,4 мин спестени, 70% използване, 30 часа на месец пренасочени.",
            },
            { title: "Q2 · A. Втора смяна", body: "Go: ≥450 USD брутна полза на месец." },
            {
              title: "Q3 · B. Насочване на запитвания",
              body: "Go: ≥20% по-малко грешни насочвания от правилата.",
            },
            {
              title: "Q4 · D. Причини за връщане",
              body: "Go: ≥15 п.п. повече разпознати причини от ръчното кодиране.",
            },
          ],
        },
      ],
    },
  ],
  closingTitle: "Нужен ви е AI проект, който трябва да се докаже, преди да се мащабира?",
  closing:
    "Превръщам AI идеите в оценен списък, пилот с източници и контролна група и бизнес казус с ясен праг за спиране.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж целия изпит (PDF)",
};

export const implementingAiStudy = { en, bg };
