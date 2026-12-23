import type { StudyPage } from "./solBor";

// Source: "Profit Systems 001 — The Audience-Led Content Engine" (PDF). A marketing-system framework;
// the barbershop pilot figures are illustrative assumptions, not client results or a forecast.

const system001En: StudyPage = {
  eyebrow: "Profit Systems 001 · Demand Discovery · Framework",
  subtitle:
    "A practical system for turning real audience questions into content that attracts qualified demand and supports measurable profit: listen, create, convert, measure, and feed what you learn into the next round.",
  status:
    "A marketing-system framework. The barbershop examples and the four-week pilot figures are illustrative assumptions, not actual client results or a forecast.",
  meta: [
    ["Thesis", "Content is a demand-discovery, acquisition and learning system"],
    ["Loop", "Listen → Create → Convert → Measure"],
    ["Example", "Local barbershop, illustrative four-week pilot"],
    ["Series", "Profit Systems"],
  ],
  tags: [
    "Content strategy",
    "Audience research",
    "Social media",
    "Unit economics",
    "Incrementality",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Find the signal",
      title: "Stop guessing what people want",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Listen where people speak",
              body: "Mine comments, direct messages, reviews and relevant public conversations.",
            },
            {
              title: "Treat repetition as demand",
              body: "Repeated questions can reveal a knowledge gap, a friction point or a content opportunity.",
            },
            {
              title: "Study competitor conversations",
              body: "Find unanswered questions and underserved needs. Use insights, not copied creative.",
            },
            {
              title: "Validate against behaviour",
              body: "Audience feedback is evidence, not a guarantee of reach or sales. Test the response.",
            },
          ],
        },
        {
          t: "table",
          head: ["Observed question", "Signal", "Content response"],
          rows: [
            ["“What does a haircut cost?”", "Price friction", "Price explainer + booking CTA"],
            ["“Do you take walk-ins?”", "Purchase intent", "Availability Reel + booking link"],
            ["“Which fade suits my face?”", "Decision friction", "Visual comparison carousel"],
          ],
        },
      ],
    },
    {
      label: "02 · Build the loop",
      title: "Turn signals into a weekly content system",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Mon · Gather",
              body: "Review comments, reviews, DMs and competitor conversations → audience signal log.",
            },
            {
              title: "Tue · Prioritise",
              body: "Score each theme 1–3 on frequency, purchase intent and relevance → shortlisted topics.",
            },
            {
              title: "Wed · Produce",
              body: "One Reel and one carousel around the strongest question, with one clear CTA.",
            },
            {
              title: "Thu–Fri · Distribute",
              body: "Publish, reply to comments, send qualified prospects to a booking page → tracked inquiries.",
            },
            {
              title: "Next Mon · Learn",
              body: "Review results by theme; keep, revise or retire topics → updated backlog.",
            },
          ],
        },
        {
          t: "callout",
          label: "Decision rule",
          text: "Repeat themes that generate qualified inquiries and positive contribution; revise weak CTAs before discarding promising questions.",
        },
      ],
    },
    {
      label: "03 · Measure what matters",
      title: "From engagement to contribution",
      blocks: [
        {
          t: "keyValue",
          title: "Illustrative four-week pilot · local barbershop",
          rows: [
            {
              k: "Funnel",
              v: "20 qualified inquiries → 10 booked (50%) → 8 completed visits (80%)",
            },
            { k: "Revenue", v: "8 visits × €40 = €320" },
            { k: "Variable service costs", v: "8 visits × €12 = −€96" },
            { k: "Content production", v: "Pilot budget −€100" },
            {
              k: "Net contribution before overhead",
              v: "€124 · break-even at 4 incremental visits",
            },
          ],
        },
        {
          t: "p",
          text: "The model assumes all 8 completed visits are incremental. At only 3 incremental visits, net contribution is −€16 (3 × €28 − €100). Tag links and record source, qualified leads, bookings, attended visits and revenue, and compare with a baseline or a controlled test: attribution alone does not prove incrementality.",
        },
      ],
    },
  ],
  closingTitle: "Turn audience questions into measurable revenue.",
  closing:
    "I build content around what people actually ask, and judge it on inquiries, visits and contribution rather than on likes.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View System PDF",
};

const system001Bg: StudyPage = {
  eyebrow: "Profit Systems 001 · Откриване на търсенето · Рамка",
  subtitle:
    "Практична система, която превръща реалните въпроси на аудиторията в съдържание, носещо качествено търсене и измерима печалба: слушай, създавай, превръщай, измервай и връщай наученото в следващия кръг.",
  status:
    "Рамка за маркетингова система. Примерите с бръснарницата и числата за четириседмичния пилот са примерни допускания, а не реални резултати на клиент или прогноза.",
  meta: [
    ["Теза", "Съдържанието е система за откриване на търсене, привличане и учене"],
    ["Цикъл", "Слушай → Създавай → Превръщай → Измервай"],
    ["Пример", "Местна бръснарница, примерен четириседмичен пилот"],
    ["Поредица", "Profit Systems"],
  ],
  tags: [
    "Контент стратегия",
    "Проучване на аудиторията",
    "Социални мрежи",
    "Икономика на единица",
    "Инкременталност",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Намери сигнала",
      title: "Спри да гадаеш какво искат хората",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Слушай там, където хората говорят",
              body: "Коментари, лични съобщения, отзиви и релевантни публични разговори.",
            },
            {
              title: "Повторението е търсене",
              body: "Повтарящите се въпроси показват липса на знание, пречка или възможност за съдържание.",
            },
            {
              title: "Изучи разговорите при конкурентите",
              body: "Намери въпроси без отговор и неудовлетворени нужди. Използвай изводите, не копирай съдържанието.",
            },
            {
              title: "Провери с поведение",
              body: "Обратната връзка е доказателство, а не гаранция за обхват или продажби. Тествай реакцията.",
            },
          ],
        },
        {
          t: "table",
          head: ["Въпрос", "Сигнал", "Отговор със съдържание"],
          rows: [
            [
              "„Колко струва подстригване?“",
              "Пречка в цената",
              "Обяснение на цените + бутон за записване",
            ],
            [
              "„Приемате ли без час?“",
              "Намерение за покупка",
              "Reel за свободните часове + линк за записване",
            ],
            ["„Кой фейд ми отива?“", "Пречка при избора", "Карусел със сравнение"],
          ],
        },
      ],
    },
    {
      label: "02 · Изгради цикъла",
      title: "Превърни сигналите в седмична система за съдържание",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Пон · Събиране",
              body: "Коментари, отзиви, лични съобщения и разговори при конкурентите → дневник на сигналите.",
            },
            {
              title: "Вт · Приоритет",
              body: "Всяка тема с оценка 1–3 за честота, намерение за покупка и релевантност → кратък списък.",
            },
            {
              title: "Ср · Създаване",
              body: "Един Reel и един карусел около най-силния въпрос, с един ясен призив.",
            },
            {
              title: "Чет–пет · Разпространение",
              body: "Публикуване, отговори на коментари, насочване на качествените към страница за записване → проследени запитвания.",
            },
            {
              title: "Следващ пон · Учене",
              body: "Преглед на резултатите по тема; запазване, промяна или отказ → обновен списък.",
            },
          ],
        },
        {
          t: "callout",
          label: "Правило за решение",
          text: "Повтаряй темите, които носят качествени запитвания и положителен принос; оправи слабите призиви, преди да се откажеш от обещаващи въпроси.",
        },
      ],
    },
    {
      label: "03 · Мери това, което има значение",
      title: "От ангажираност към принос",
      blocks: [
        {
          t: "keyValue",
          title: "Примерен четириседмичен пилот · местна бръснарница",
          rows: [
            {
              k: "Фуния",
              v: "20 качествени запитвания → 10 записани (50%) → 8 проведени посещения (80%)",
            },
            { k: "Приход", v: "8 посещения × €40 = €320" },
            { k: "Променливи разходи", v: "8 посещения × €12 = −€96" },
            { k: "Създаване на съдържание", v: "Бюджет за пилота −€100" },
            {
              k: "Нетен принос преди общите разходи",
              v: "€124 · рентабилност при 4 допълнителни посещения",
            },
          ],
        },
        {
          t: "p",
          text: "Моделът приема, че и 8-те посещения са допълнителни. При само 3 допълнителни посещения нетният принос е −€16 (3 × €28 − €100). Маркирай линковете и записвай източник, качествени запитвания, записвания, проведени посещения и приход и сравнявай с изходно ниво или контролиран тест: приписването само по себе си не доказва допълнителен ефект.",
        },
      ],
    },
  ],
  closingTitle: "Превърни въпросите на аудиторията в измерим приход.",
  closing:
    "Изграждам съдържание около това, което хората наистина питат, и го оценявам по запитвания, посещения и принос, а не по харесвания.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж системата (PDF)",
};

export const profitSystem001 = { en: system001En, bg: system001Bg };
