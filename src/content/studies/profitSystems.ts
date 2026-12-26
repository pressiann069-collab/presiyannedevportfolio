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

// Source: "Profit Systems 002 — The Attention-to-Influence System" (PDF). A marketing-system framework;
// the creator comparison figures are illustrative assumptions, not client results or a forecast.

const system002En: StudyPage = {
  eyebrow: "Profit Systems 002 · Reach vs Influence · Framework",
  subtitle:
    "A practical system for telling reach apart from influence, finding where trust breaks, and measuring what people actually do: attract, prove, guide, verify.",
  status:
    "A marketing-system framework. The barbershop examples and the creator comparison are illustrative assumptions, not actual client results or a forecast.",
  meta: [
    ["Thesis", "Reach is how many people see you. Influence is how many act because of you"],
    ["System", "Attract → Prove → Guide → Verify → back to Attract"],
    ["Example", "Two local creators promoting the same €40 haircut"],
    ["Series", "Profit Systems"],
  ],
  tags: [
    "Audience trust",
    "Influencer marketing",
    "Content strategy",
    "Unit economics",
    "Attribution",
  ],
  headline: [],
  sections: [
    {
      label: "Diagnostic · Reach vs. influence",
      title: "Being seen is not being valued",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Reach is not influence",
              body: "Reach counts who saw you. Influence shows in who decides differently because of you.",
            },
            {
              title: "Behaviour is the best evidence",
              body: "Recognition, likes and watch time are useful clues. A changed action is the stronger proof.",
            },
            {
              title: "Virality can dilute",
              body: "Broad content can bring the wrong audience and blur what you are trusted for.",
            },
            {
              title: "Size does not set trust",
              body: "A smaller creator can outsell a larger one. That is possible, not a rule. Test it.",
            },
          ],
        },
        {
          t: "table",
          head: ["Audience behaviour", "What it looks like", "Evidence of influence"],
          rows: [
            ["Recognises you", "“I have seen that barber.”", "Weak"],
            ["Likes a post", "Low-effort approval", "Weak"],
            ["Watches to the end", "Attention held", "Moderate"],
            ["Asks a buying question", "“Can I book for Friday?”", "Strong"],
            ["Acts on your advice", "Books, visits, returns", "Strongest"],
          ],
        },
        {
          t: "p",
          text: "Illustrative local-service examples. Strength ratings reflect working judgment, not a universal scale. Always verify booking source before crediting content.",
        },
      ],
    },
    {
      label: "System audit · Stages 01–03: Attract → Prove → Guide",
      title: "Views are up. Action is down.",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Before stage 01 · Tracking",
              body: "Do links, codes and “How did you hear about us?” still work? If not, repair links and source logging.",
            },
            {
              title: "Attract · Audience fit",
              body: "Are the new viewers local and likely to buy? If not, return to core-customer topics.",
            },
            {
              title: "Prove · Trust",
              body: "Does the content show real work, clear prices and honest limits? If not, add proof before the next pitch.",
            },
            {
              title: "Guide · Recommendation",
              body: "Is the advice specific, relevant and rare enough to be believed? If not, make fewer, better-matched offers.",
            },
            {
              title: "Guide · Next step",
              body: "Is there one clear action, and does the booking page finish what the post started? If not, one CTA and one short path.",
            },
          ],
        },
        {
          t: "callout",
          label: "Decision rule",
          text: "Fix the first check that fails, then compare actions per 1,000 people reached over the next four weeks. If views fall but qualified actions rise, keep the change.",
        },
      ],
    },
    {
      label: "Attribution & economics · Stage 04: Verify",
      title: "Smaller reach, larger result",
      blocks: [
        {
          t: "table",
          head: ["Illustrative comparison", "Creator A", "Creator B"],
          rows: [
            ["People reached", "40,000", "6,000"],
            ["Link clicks", "200 (0.5%)", "120 (2.0%)"],
            ["Completed visits", "4", "12"],
            ["Visits per 1,000 reached", "0.1", "2.0"],
            ["Contribution before fee", "4 × €28 = €112", "12 × €28 = €336"],
            ["Creator fee", "−€100", "−€100"],
            ["Net contribution before overhead", "€12", "€236"],
          ],
        },
        {
          t: "p",
          text: "Break-even threshold: 4 completed visits per creator (€100 fee ÷ €28 contribution = 3.6, rounded up). €28 is the €40 price minus €12 variable cost. The model credits every visit to the creator; if only half are incremental, A falls to −€44 and B to €68. This does not show that smaller accounts always convert better: 4 and 12 visits are small samples, so repeat the test first.",
        },
      ],
    },
  ],
  closingTitle: "Turn attention into measurable action.",
  closing:
    "I judge content and creator partnerships by what people do next, and check the tracking before I trust the result.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View System PDF",
};

const system002Bg: StudyPage = {
  eyebrow: "Profit Systems 002 · Обхват и влияние · Рамка",
  subtitle:
    "Практична система, която различава обхвата от влиянието, открива къде се къса доверието и измерва какво наистина правят хората: привличай, доказвай, насочвай, проверявай.",
  status:
    "Рамка за маркетингова система. Примерите с бръснарницата и сравнението между създателите са примерни допускания, а не реални резултати на клиент или прогноза.",
  meta: [
    ["Теза", "Обхватът е колко хора те виждат. Влиянието е колко действат заради теб"],
    ["Система", "Привличай → Доказвай → Насочвай → Проверявай → обратно към Привличай"],
    ["Пример", "Двама местни създатели рекламират едно и също подстригване за €40"],
    ["Поредица", "Profit Systems"],
  ],
  tags: [
    "Доверие на аудиторията",
    "Инфлуенсър маркетинг",
    "Контент стратегия",
    "Икономика на единица",
    "Проследяване на източника",
  ],
  headline: [],
  sections: [
    {
      label: "Диагностика · Обхват и влияние",
      title: "Да те виждат не значи да те ценят",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Обхватът не е влияние",
              body: "Обхватът брои кой те е видял. Влиянието личи по това кой решава различно заради теб.",
            },
            {
              title: "Поведението е най-доброто доказателство",
              body: "Разпознаването, харесванията и времето на гледане са полезни следи. Промененото действие е по-силното доказателство.",
            },
            {
              title: "Виралното може да размие",
              body: "Широкото съдържание може да доведе грешната аудитория и да размие това, за което ти вярват.",
            },
            {
              title: "Размерът не определя доверието",
              body: "По-малък създател може да продаде повече от по-голям. Възможно е, но не е правило. Тествай го.",
            },
          ],
        },
        {
          t: "table",
          head: ["Поведение", "Как изглежда", "Доказателство за влияние"],
          rows: [
            ["Разпознава те", "„Виждал съм този бръснар.“", "Слабо"],
            ["Харесва публикация", "Одобрение без усилие", "Слабо"],
            ["Гледа до края", "Задържано внимание", "Средно"],
            ["Задава въпрос за покупка", "„Има ли час за петък?“", "Силно"],
            ["Действа по съвета ти", "Записва се, идва, връща се", "Най-силно"],
          ],
        },
        {
          t: "p",
          text: "Примери за местна услуга. Оценките са работна преценка, а не универсална скала. Винаги проверявай източника на записването, преди да го припишеш на съдържанието.",
        },
      ],
    },
    {
      label: "Одит на системата · Етапи 01–03: Привличай → Доказвай → Насочвай",
      title: "Гледанията растат. Действията падат.",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Преди етап 01 · Проследяване",
              body: "Работят ли линковете, кодовете и въпросът „Откъде научихте за нас?“ Ако не, поправи линковете и записването на източника.",
            },
            {
              title: "Привличай · Подходяща аудитория",
              body: "Местни ли са новите зрители и биха ли купили? Ако не, върни се към темите за основния клиент.",
            },
            {
              title: "Доказвай · Доверие",
              body: "Показва ли съдържанието реална работа, ясни цени и честни ограничения? Ако не, добави доказателства преди следващата оферта.",
            },
            {
              title: "Насочвай · Препоръка",
              body: "Съветът конкретен, подходящ и достатъчно рядък ли е, за да му вярват? Ако не, по-малко и по-подходящи оферти.",
            },
            {
              title: "Насочвай · Следваща стъпка",
              body: "Има ли едно ясно действие и довършва ли страницата за записване започнатото от публикацията? Ако не, един призив и един кратък път.",
            },
          ],
        },
        {
          t: "callout",
          label: "Правило за решение",
          text: "Оправи първата проверка, която не минава, и сравнявай действията на 1 000 достигнати души през следващите четири седмици. Ако гледанията паднат, но качествените действия растат, запази промяната.",
        },
      ],
    },
    {
      label: "Източник и икономика · Етап 04: Проверявай",
      title: "По-малък обхват, по-голям резултат",
      blocks: [
        {
          t: "table",
          head: ["Примерно сравнение", "Създател A", "Създател B"],
          rows: [
            ["Достигнати хора", "40 000", "6 000"],
            ["Кликове върху линка", "200 (0,5%)", "120 (2,0%)"],
            ["Проведени посещения", "4", "12"],
            ["Посещения на 1 000 достигнати", "0,1", "2,0"],
            ["Принос преди хонорара", "4 × €28 = €112", "12 × €28 = €336"],
            ["Хонорар на създателя", "−€100", "−€100"],
            ["Нетен принос преди общите разходи", "€12", "€236"],
          ],
        },
        {
          t: "p",
          text: "Праг на рентабилност: 4 проведени посещения на създател (€100 хонорар ÷ €28 принос = 3,6, закръглено нагоре). €28 е цената от €40 минус €12 променлив разход. Моделът приписва всяко посещение на създателя; ако само половината са допълнителни, A пада до −€44, а B до €68. Това не доказва, че малките профили винаги продават по-добре: 4 и 12 посещения са малки извадки, затова първо повтори теста.",
        },
      ],
    },
  ],
  closingTitle: "Превърни вниманието в измеримо действие.",
  closing:
    "Оценявам съдържанието и партньорствата със създатели по това какво правят хората след това и проверявам проследяването, преди да се доверя на резултата.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж системата (PDF)",
};

export const profitSystem002 = { en: system002En, bg: system002Bg };

// Source: "Profit Systems 004 — The Objection Intelligence Engine" (PDF). A sales-system framework;
// the salon playbook and the monthly scenarios are illustrative assumptions, not client results.

const system004En: StudyPage = {
  eyebrow: "Profit Systems 004 · Sales Systems · Framework",
  subtitle:
    "A practical system for uncovering buyer hesitation, improving the offer and turning recurring objections into decision-ready evidence: listen, diagnose, resolve, improve.",
  status:
    "A sales-system framework. The salon playbook and the monthly scenarios are illustrative assumptions, not actual client results.",
  meta: [
    ["Thesis", "An objection is information, not an argument to win"],
    ["System", "Listen → Diagnose → Resolve → Improve"],
    ["Example", "Independent salon considering a monthly marketing service"],
    ["Series", "Profit Systems"],
  ],
  tags: ["Sales process", "Objection handling", "Pricing", "Unit economics", "CRM"],
  headline: [],
  sections: [
    {
      label: "01 · Understand the buyer",
      title: "Diagnose before you defend",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Price is a signal",
              body: "Before offering a discount, ask why the buyer believes the fee is too high. Compare expectations, budget and perceived value.",
            },
            {
              title: "Look beneath the objection",
              body: "A price objection may conceal uncertainty about results, trust, timing or the decision process.",
            },
            {
              title: "Clarify uncertainty",
              body: "When someone needs time to think, ask which part of the offer remains unclear. Respect their need for time.",
            },
            {
              title: "Find recurring patterns",
              body: "If qualified prospects repeatedly raise the same concern, inspect the offer and the sales process before blaming the buyer.",
            },
          ],
        },
        {
          t: "p",
          text: "Address objections upstream: use relevant content, an FAQ, clear scope, credible evidence and transparent expectations to answer common concerns before a sales conversation.",
        },
        {
          t: "callout",
          label: "Decision rule",
          text: "Clarify the concern first; then resolve it with relevant information, a suitable next step or an honest decision not to proceed.",
        },
      ],
    },
    {
      label: "02 · Turn insight into action",
      title: "From objections to clear decisions",
      blocks: [
        {
          t: "table",
          head: ["Objection", "Question to ask", "Next step"],
          rows: [
            [
              "“That is too expensive.”",
              "“What are you comparing the fee with?”",
              "Separate budget, value and comparison; explain the relevant outcome and scope",
            ],
            [
              "“I need to think about it.”",
              "“Which part of the offer are you unsure about?”",
              "Identify the unresolved question; agree a follow-up only if the buyer wants one",
            ],
            [
              "“How do I know this will work?”",
              "“What evidence would help you evaluate the risk?”",
              "Share verified examples if available, or propose a clearly scoped pilot with measurable goals",
            ],
          ],
        },
        {
          t: "p",
          text: "Log each objection in the CRM with the prospect and stage, exact concern, root cause and next action. In a weekly review, group repeated concerns, choose one change, update the FAQ or offer, and test whether the same objection becomes less common.",
        },
      ],
    },
    {
      label: "03 · Protect the margin",
      title: "Discounting is not the only lever",
      blocks: [
        {
          t: "table",
          head: ["Illustrative month", "Baseline", "10% discount", "Full price"],
          rows: [
            ["Closed clients", "5", "6", "6"],
            ["Close rate", "25%", "30%", "30%"],
            ["Fee per client", "€600", "€540", "€600"],
            ["Contribution per client", "€300", "€240", "€300"],
            ["Monthly contribution", "€1,500", "€1,440", "€1,800"],
          ],
        },
        {
          t: "p",
          text: "The scenarios assume 20 qualified opportunities, a €600 list price and €300 variable delivery cost per client, before fixed overhead. At the same six sales, full price brings in €360 more than the discount. At €540, seven sales are needed to exceed the baseline contribution. Track objection frequency, close rate, realised fee and contribution, and test one change at a time.",
        },
      ],
    },
  ],
  closingTitle: "Turn objections into a better offer.",
  closing:
    "I ask what sits behind the objection, fix the offer or the process, and check the margin before reaching for a discount.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View System PDF",
};

const system004Bg: StudyPage = {
  eyebrow: "Profit Systems 004 · Система за продажби · Рамка",
  subtitle:
    "Практична система, която открива колебанието на купувача, подобрява офертата и превръща повтарящите се възражения в основа за решения: слушай, диагностицирай, разрешавай, подобрявай.",
  status:
    "Рамка за система за продажби. Разговорите със салона и месечните сценарии са примерни допускания, а не реални резултати на клиент.",
  meta: [
    ["Теза", "Възражението е информация, а не спор за печелене"],
    ["Система", "Слушай → Диагностицирай → Разрешавай → Подобрявай"],
    ["Пример", "Независим салон, който обмисля месечна маркетинг услуга"],
    ["Поредица", "Profit Systems"],
  ],
  tags: [
    "Процес на продажба",
    "Работа с възражения",
    "Ценообразуване",
    "Икономика на единица",
    "CRM",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Разбери купувача",
      title: "Диагностицирай, преди да се защитаваш",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Цената е сигнал",
              body: "Преди да предложиш отстъпка, попитай защо купувачът смята цената за висока. Сравни очаквания, бюджет и възприемана стойност.",
            },
            {
              title: "Погледни под възражението",
              body: "Възражение за цената може да крие несигурност за резултатите, доверието, момента или начина на вземане на решение.",
            },
            {
              title: "Изясни несигурността",
              body: "Когато някой иска време да помисли, попитай коя част от офертата остава неясна. Уважавай нуждата му от време.",
            },
            {
              title: "Открий повтарящите се модели",
              body: "Ако качествени потенциални клиенти повтарят едно и също притеснение, провери офертата и процеса, преди да обвиняваш купувача.",
            },
          ],
        },
        {
          t: "p",
          text: "Отговаряй на възраженията предварително: полезно съдържание, често задавани въпроси, ясен обхват, надеждни доказателства и прозрачни очаквания още преди разговора за продажба.",
        },
        {
          t: "callout",
          label: "Правило за решение",
          text: "Първо изясни притеснението; после го разреши с подходяща информация, подходяща следваща стъпка или честно решение да не продължавате.",
        },
      ],
    },
    {
      label: "02 · Превърни извода в действие",
      title: "От възражения към ясни решения",
      blocks: [
        {
          t: "table",
          head: ["Възражение", "Въпрос", "Следваща стъпка"],
          rows: [
            [
              "„Твърде скъпо е.“",
              "„С какво сравнявате цената?“",
              "Раздели бюджет, стойност и сравнение; обясни резултата и обхвата",
            ],
            [
              "„Трябва да си помисля.“",
              "„За коя част от офертата не сте сигурни?“",
              "Открий нерешения въпрос; уговори нов разговор само ако купувачът иска",
            ],
            [
              "„Как да знам, че ще проработи?“",
              "„Какво доказателство би ви помогнало да прецените риска?“",
              "Покажи проверени примери, ако има, или предложи пилот с ясен обхват и измерими цели",
            ],
          ],
        },
        {
          t: "p",
          text: "Записвай всяко възражение в CRM с потенциалния клиент и етапа, точното притеснение, причината и следващото действие. При седмичния преглед групирай повтарящите се притеснения, избери една промяна, обнови въпросите и отговорите или офертата и провери дали същото възражение се среща по-рядко.",
        },
      ],
    },
    {
      label: "03 · Пази маржа",
      title: "Отстъпката не е единственият лост",
      blocks: [
        {
          t: "table",
          head: ["Примерен месец", "База", "10% отстъпка", "Пълна цена"],
          rows: [
            ["Спечелени клиенти", "5", "6", "6"],
            ["Процент спечелени", "25%", "30%", "30%"],
            ["Цена на клиент", "€600", "€540", "€600"],
            ["Принос на клиент", "€300", "€240", "€300"],
            ["Месечен принос", "€1 500", "€1 440", "€1 800"],
          ],
        },
        {
          t: "p",
          text: "Сценариите приемат 20 качествени възможности, цена от €600 и €300 променлив разход на клиент, преди общите разходи. При същите шест продажби пълната цена носи €360 повече от отстъпката. При €540 са нужни седем продажби, за да се надмине базовият принос. Следи честотата на възраженията, процента спечелени, реалната цена и приноса и тествай по една промяна.",
        },
      ],
    },
  ],
  closingTitle: "Превърни възраженията в по-добра оферта.",
  closing:
    "Питам какво стои зад възражението, оправям офертата или процеса и проверявам маржа, преди да посегна към отстъпка.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж системата (PDF)",
};

export const profitSystem004 = { en: system004En, bg: system004Bg };

// Source: "Profit Systems 003 — The Outcome-Led Offer Engine" (PDF). An offer-design framework;
// the positioning comparison is illustrative and no client results are claimed.

const system003En: StudyPage = {
  eyebrow: "Profit Systems 003 · Offer Design · Framework",
  subtitle:
    "A practical system for designing offers customers trust, choose and buy, while protecting the economics of delivery: focus, value, proof, deliver.",
  status:
    "An offer-design framework. The positioning comparison is illustrative, and no client results are claimed.",
  meta: [
    ["Thesis", "Customers pay for a credible path to the outcome they want"],
    ["System", "Focus → Value → Proof → Deliver"],
    ["Example", "From content service to lead engine"],
    ["Series", "Profit Systems"],
  ],
  tags: ["Offer design", "Positioning", "Value proposition", "Unit economics", "Pilot testing"],
  headline: [],
  sections: [
    {
      label: "01 · Understand the buyer",
      title: "Build value before you add volume",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Credible outcomes justify price",
              body: "Two similar services can command different prices when buyers see a stronger likelihood of achieving their desired result.",
            },
            {
              title: "More is not always better",
              body: "Extra deliverables only add value if they help the buyer reach the outcome. Unnecessary work can erode margin.",
            },
            {
              title: "Proof reduces uncertainty",
              body: "Use relevant, permissioned case studies, references or measured pilot results to address the fear of wasting money.",
            },
            {
              title: "Sell the outcome, not the hours",
              body: "Position a content system around qualified inquiries rather than the number of edits or hours logged.",
            },
            {
              title: "Specificity increases relevance",
              body: "Narrowing the audience can make the same service feel more relevant when it addresses a specific need.",
            },
            {
              title: "Protect delivery economics",
              body: "Improve workflows, templates and scope control without compromising quality or the promised customer experience.",
            },
          ],
        },
        {
          t: "callout",
          label: "Decision rule",
          text: "Add a component only if it improves the customer outcome, confidence or delivery efficiency enough to justify its cost.",
        },
      ],
    },
    {
      label: "02 · Redesign the offer",
      title: "From content service to lead engine",
      blocks: [
        {
          t: "table",
          head: ["Illustrative positioning", "Offer", "Effect"],
          rows: [
            [
              "Before: deliverable-led",
              "“A monthly package of edits and hours.”",
              "Easy to compare on price and volume",
            ],
            [
              "After: outcome-led",
              "“A content system designed to generate qualified inquiries.”",
              "Clearer link to business value",
            ],
          ],
        },
        {
          t: "keyValue",
          title: "The offer blueprint",
          rows: [
            {
              k: "Audience",
              v: "One specific buyer segment, matched to the capacity available for new clients.",
            },
            {
              k: "Outcome",
              v: "One measurable result, such as qualified inquiries, and the metrics that track it.",
            },
            {
              k: "Mechanism",
              v: "Audience research, targeted short-form videos, a clear CTA and monthly optimization.",
            },
            {
              k: "Evidence",
              v: "Show relevant verified results if available; otherwise run a scoped pilot and report honestly.",
            },
            {
              k: "Scope control",
              v: "Agree content volume, revisions, response responsibilities and reporting cadence.",
            },
          ],
        },
        {
          t: "callout",
          label: "First test",
          text: "Run a 30-day pilot. Track inquiry quality, conversions and delivery hours; refine the offer using actual evidence. No guaranteed lead volume.",
        },
      ],
    },
    {
      label: "03 · Protect the margin",
      title: "A better offer must also be profitable",
      blocks: [
        {
          t: "p",
          text: "Compare monthly unit economics per client before and after the redesign, over comparable periods. Reduced delivery time counts as an improvement only if scope and quality are preserved.",
        },
        {
          t: "keyValue",
          title: "How to calculate",
          rows: [
            {
              k: "Contribution before fixed overhead",
              v: "Service fee − total variable cost (labor + tools and other variable costs)",
            },
            { k: "Contribution margin", v: "Contribution ÷ service fee" },
          ],
        },
        {
          t: "callout",
          label: "What to track",
          text: "Track qualified leads, conversion rate, delivery hours and contribution; retain process changes only if customer outcomes are maintained.",
        },
      ],
    },
  ],
  closingTitle: "Sell the result, not a longer list of tasks.",
  closing:
    "I define the buyer and the outcome first, test the offer in a pilot, and check that it is still profitable to deliver.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View System PDF",
};

const system003Bg: StudyPage = {
  eyebrow: "Profit Systems 003 · Създаване на оферта · Рамка",
  subtitle:
    "Практична система за оферти, на които клиентите вярват, които избират и купуват, без да се жертва печалбата от изпълнението: фокус, стойност, доказателство, изпълнение.",
  status:
    "Рамка за създаване на оферта. Сравнението на позиционирането е примерно и не се твърдят резултати на клиент.",
  meta: [
    ["Теза", "Клиентите плащат за надежден път до резултата, който искат"],
    ["Система", "Фокус → Стойност → Доказателство → Изпълнение"],
    ["Пример", "От услуга за съдържание към система за запитвания"],
    ["Поредица", "Profit Systems"],
  ],
  tags: [
    "Създаване на оферта",
    "Позициониране",
    "Стойност за клиента",
    "Икономика на единица",
    "Пилотен тест",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Разбери купувача",
      title: "Първо стойност, после обем",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Надеждният резултат оправдава цената",
              body: "Две сходни услуги могат да имат различна цена, когато купувачът вижда по-голяма вероятност да постигне желания резултат.",
            },
            {
              title: "Повече не винаги е по-добре",
              body: "Допълнителната работа носи стойност само ако помага на купувача да стигне до резултата. Излишната работа намалява маржа.",
            },
            {
              title: "Доказателството намалява несигурността",
              body: "Използвай подходящи казуси с разрешение, препоръки или измерени пилотни резултати, за да намалиш страха от похарчени напразно пари.",
            },
            {
              title: "Продавай резултата, а не часовете",
              body: "Представи системата за съдържание чрез качествените запитвания, а не чрез броя монтажи или отработени часове.",
            },
            {
              title: "Конкретността прави офертата по-близка",
              body: "При по-тясна аудитория същата услуга може да изглежда по-подходяща, когато отговаря на конкретна нужда.",
            },
            {
              title: "Пази икономиката на изпълнението",
              body: "Подобрявай процесите, шаблоните и контрола на обхвата, без да жертваш качеството или обещаното преживяване.",
            },
          ],
        },
        {
          t: "callout",
          label: "Правило за решение",
          text: "Добавяй елемент само ако подобрява резултата на клиента, увереността му или ефективността на изпълнението достатъчно, за да оправдае разхода.",
        },
      ],
    },
    {
      label: "02 · Преработи офертата",
      title: "От услуга за съдържание към система за запитвания",
      blocks: [
        {
          t: "table",
          head: ["Примерно позициониране", "Оферта", "Ефект"],
          rows: [
            [
              "Преди: според обема работа",
              "„Месечен пакет от монтажи и часове.“",
              "Лесно се сравнява по цена и обем",
            ],
            [
              "След: според резултата",
              "„Система за съдържание, създадена да носи качествени запитвания.“",
              "По-ясна връзка с ползата за бизнеса",
            ],
          ],
        },
        {
          t: "keyValue",
          title: "План на офертата",
          rows: [
            {
              k: "Аудитория",
              v: "Един конкретен сегмент купувачи, съобразен с капацитета за нови клиенти.",
            },
            {
              k: "Резултат",
              v: "Един измерим резултат, например качествени запитвания, и показателите, които го следят.",
            },
            {
              k: "Механизъм",
              v: "Проучване на аудиторията, насочени кратки видеа, ясен призив за действие и месечна оптимизация.",
            },
            {
              k: "Доказателство",
              v: "Покажи проверени резултати, ако има; иначе направи пилот с ясен обхват и отчети честно.",
            },
            {
              k: "Контрол на обхвата",
              v: "Уговори обема съдържание, корекциите, кой отговаря на запитванията и колко често се отчита.",
            },
          ],
        },
        {
          t: "callout",
          label: "Първи тест",
          text: "Направи 30-дневен пилот. Следи качеството на запитванията, конверсиите и часовете за изпълнение; подобрявай офертата по реалните данни. Без гарантиран брой запитвания.",
        },
      ],
    },
    {
      label: "03 · Пази маржа",
      title: "По-добрата оферта трябва да е и печеливша",
      blocks: [
        {
          t: "p",
          text: "Сравни месечната икономика на клиент преди и след промяната, за съпоставими периоди. По-краткото време за изпълнение е подобрение само ако обхватът и качеството са запазени.",
        },
        {
          t: "keyValue",
          title: "Как се изчислява",
          rows: [
            {
              k: "Принос преди общите разходи",
              v: "Цена на услугата − общи променливи разходи (труд + инструменти и други променливи разходи)",
            },
            { k: "Марж на приноса", v: "Принос ÷ цена на услугата" },
          ],
        },
        {
          t: "callout",
          label: "Какво да следиш",
          text: "Следи качествените запитвания, процента конверсия, часовете за изпълнение и приноса; запазвай промените в процеса само ако резултатите за клиента не се влошават.",
        },
      ],
    },
  ],
  closingTitle: "Продавай резултата, а не по-дълъг списък със задачи.",
  closing:
    "Първо определям купувача и резултата, тествам офертата с пилот и проверявам дали изпълнението ѝ остава печелившо.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж системата (PDF)",
};

export const profitSystem003 = { en: system003En, bg: system003Bg };
