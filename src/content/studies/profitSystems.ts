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

// Source: "Profit Systems 005 — The Profitable Growth Engine" (PDF). A decision framework;
// the thresholds, agency scenarios and campaign figures are illustrative, not client results.

const system005En: StudyPage = {
  eyebrow: "Profit Systems 005 · Profitable Growth · Framework",
  subtitle:
    "A decision system for turning revenue, marketing and operations into sustainable profit, rather than growth at any cost: measure, qualify, simplify, reinvest.",
  status:
    "A decision framework. The agency scenarios, campaign figures and client examples are hypothetical, not client results, and the thresholds are proposed starting points, not benchmarks.",
  meta: [
    ["Thesis", "Growth is valuable only when it strengthens the business"],
    ["System", "Measure → Qualify → Simplify → Reinvest"],
    ["Example", "Small agency selling marketing packages to independent salons"],
    ["Series", "Profit Systems"],
  ],
  tags: ["Profitability", "Cash flow", "Unit economics", "CAC", "Capacity planning"],
  headline: [],
  sections: [
    {
      label: "01 · Separate signal from noise",
      title: "Six myths that can undermine profit",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Revenue ≠ profit",
              body: "More revenue can mean less profit if costs grow faster, and delayed payments can still create a cash shortage.",
              meta: "Track operating margin and cash flow",
            },
            {
              title: "Engagement ≠ buyer fit",
              body: "A smaller, more relevant audience can outperform a large one. Views do not prove that the right prospects are watching.",
              meta: "Track qualified leads and sales",
            },
            {
              title: "Lower price ≠ better offer",
              body: "A buyer may afford the fee but still question the outcome, trust or fit.",
              meta: "Ask better questions before cutting price",
            },
            {
              title: "Delegation ≠ process repair",
              body: "Delegating a broken workflow transfers the problem. Remove unnecessary work first, then document and delegate.",
              meta: "Track rework, cycle time and handoffs",
            },
            {
              title: "Headcount ≠ capacity",
              body: "Hiring can add coordination and training overhead while the bottleneck stays in place.",
              meta: "Track utilization and on-time delivery",
            },
            {
              title: "Paying customer ≠ good customer",
              body: "Some clients consume more time and cost than they return. Declining poor-fit work can improve profit.",
              meta: "Track client contribution and referrals",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Turn insight into action",
      title: "A weekly growth control loop",
      blocks: [
        {
          t: "table",
          head: ["Area", "Watch", "Pause or act"],
          rows: [
            [
              "Profit and cash",
              "Collected < 90%, margin < 25%, runway < 3 months",
              "Collected < 80%, margin < 15%, runway < 2 months",
            ],
            ["Acquisition", "CAC payback > 1 month", "CAC payback > 3 months: stop that channel"],
            ["Offer and pricing", "Contribution margin < 45%", "No deal below 40%"],
            [
              "Process and capacity",
              "Utilization ≥ 85%",
              "Utilization ≥ 90%: no new client starts",
            ],
            [
              "Customer mix",
              "One month below 35% contribution",
              "Two months below 35%: start the exit playbook",
            ],
          ],
        },
        {
          t: "callout",
          label: "The pause-scaling rule",
          text: "Freeze new ad spend and client starts if collections, margin, runway or utilization reaches its pause level, or if net operating cash flow is negative. Resume only when every trigger has been clear for two weekly reviews in a row.",
        },
      ],
    },
    {
      label: "03 · Model the trade-off",
      title: "More revenue. Less profit?",
      blocks: [
        {
          t: "table",
          head: ["Illustrative month", "Baseline", "Fast growth", "Disciplined"],
          rows: [
            ["Active clients", "8", "12", "9"],
            ["Average monthly fee", "€600", "€540", "€650"],
            ["Revenue", "€4,800", "€6,480", "€5,850"],
            ["Operating profit", "€1,400", "€660", "€2,150"],
            ["Operating margin", "29.2%", "10.2%", "36.8%"],
            ["Net operating cash flow", "€920", "−€1,284", "€1,565"],
            ["Delivery hours (96 available)", "64", "120", "72"],
            ["Decision", "Test growth", "Pause", "Continue"],
          ],
        },
        {
          t: "p",
          text: "Disciplined growth earns €1,490 more operating profit a month than fast growth, on €630 less revenue. The model assumes 90%, 70% and 90% of revenue is collected in the month and all costs are paid; tax, financing and opening cash are excluded.",
        },
      ],
    },
    {
      label: "04 · Question the numbers",
      title: "A low CAC is only as good as its timing",
      blocks: [
        {
          t: "table",
          head: ["Illustrative campaign (€300 each)", "Broad content", "Focused content"],
          rows: [
            ["Views", "20,000", "6,000"],
            ["Qualified leads", "12", "24"],
            ["New customers", "3", "6"],
            ["CAC", "€100", "€50"],
          ],
        },
        {
          t: "p",
          text: "Sales-cycle lag, mixed cohorts, a drifting close rate, seasonality and unpaid content hours can all distort this comparison. With 3 and 6 customers the samples are too small to prove a difference, so the result is a reason to run a second cohort, not to move the whole budget.",
        },
        {
          t: "callout",
          label: "When capacity runs out",
          text: "From the baseline of 8 clients, only two of the six new customers can start before the 85% watch level. For now the €300 buys two active clients: €150 per started client, not €50.",
        },
      ],
    },
    {
      label: "05 · Protect the customer mix",
      title: "Reset first. Exit well if you must.",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Days 1–14 · Reset the scope",
              body: "Check your own process, show the facts and offer a smaller scope or a higher fee.",
            },
            {
              title: "Days 15–44 · Give notice",
              body: "If there is no agreement, send written notice under the contract and list the final deliverables.",
            },
            {
              title: "Last week of notice · Hand over",
              body: "Transfer client-owned accounts, files and data, then remove your access.",
            },
          ],
        },
        {
          t: "table",
          head: ["Option (illustrative, per month)", "Contribution", "Margin", "Per hour"],
          rows: [
            ["Today (fast-growth client)", "€180", "33.3%", "€18.00"],
            ["Reset scope to 8 hours", "€240", "44.4%", "€30.00"],
            ["Reset scope and fee", "€300", "50.0%", "€37.50"],
            ["Exit, hours stay empty", "€0", "n/a", "n/a"],
            ["Exit and replace", "€350", "53.8%", "€43.75"],
          ],
        },
        {
          t: "p",
          text: "A weak account still contributes €180 a month. Leaving pays only if the hours are resold, relieve an overload or remove a cost, which is why the reset comes first. General operating guidance, not legal advice.",
        },
      ],
    },
  ],
  closingTitle: "Grow only when it strengthens the business.",
  closing:
    "I review margin, cash and capacity next to the marketing numbers, and recommend scaling only when all of them support it.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View System PDF",
};

const system005Bg: StudyPage = {
  eyebrow: "Profit Systems 005 · Печеливш растеж · Рамка",
  subtitle:
    "Система за решения, която превръща приходите, маркетинга и операциите в устойчива печалба вместо в растеж на всяка цена: измервай, подбирай, опростявай, реинвестирай.",
  status:
    "Рамка за вземане на решения. Сценариите за агенцията, числата за кампаниите и примерите с клиенти са хипотетични, а не реални резултати; праговете са предложени начални стойности, а не пазарни норми.",
  meta: [
    ["Теза", "Растежът има стойност само когато прави бизнеса по-силен"],
    ["Система", "Измервай → Подбирай → Опростявай → Реинвестирай"],
    ["Пример", "Малка агенция с маркетингови пакети за независими салони"],
    ["Поредица", "Profit Systems"],
  ],
  tags: [
    "Печалба",
    "Паричен поток",
    "Икономика на единица",
    "Цена на клиент (CAC)",
    "Планиране на капацитета",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Отдели сигнала от шума",
      title: "Шест мита, които могат да изядат печалбата",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Приход ≠ печалба",
              body: "Повече приходи могат да значат по-малко печалба, ако разходите растат по-бързо, а забавените плащания пак водят до недостиг на пари.",
              meta: "Следи оперативния марж и паричния поток",
            },
            {
              title: "Ангажираност ≠ подходящ купувач",
              body: "По-малка, но по-подходяща аудитория може да се представи по-добре от голяма. Гледанията не доказват, че гледат правилните хора.",
              meta: "Следи качествените запитвания и продажбите",
            },
            {
              title: "По-ниска цена ≠ по-добра оферта",
              body: "Купувачът може да има пари за услугата и пак да се съмнява в резултата, доверието или съвместимостта.",
              meta: "Задай по-добри въпроси, преди да сваляш цената",
            },
            {
              title: "Делегиране ≠ поправен процес",
              body: "Ако делегираш счупен процес, прехвърляш проблема. Първо махни излишната работа, после опиши процеса и го възложи.",
              meta: "Следи преработките, времето за цикъл и предаванията",
            },
            {
              title: "Повече хора ≠ повече капацитет",
              body: "Наемането добавя координация и обучение, а тясното място може да си остане.",
              meta: "Следи натовареността и спазените срокове",
            },
            {
              title: "Плащащ клиент ≠ добър клиент",
              body: "Някои клиенти отнемат повече време и разходи, отколкото носят. Отказът от неподходяща работа може да увеличи печалбата.",
              meta: "Следи приноса на клиент и препоръките",
            },
          ],
        },
      ],
    },
    {
      label: "02 · От извод към действие",
      title: "Седмичен контрол на растежа",
      blocks: [
        {
          t: "table",
          head: ["Област", "Наблюдавай", "Спри или действай"],
          rows: [
            [
              "Печалба и пари",
              "Събрани < 90%, марж < 25%, резерв < 3 месеца",
              "Събрани < 80%, марж < 15%, резерв < 2 месеца",
            ],
            [
              "Привличане",
              "CAC се изплаща за > 1 месец",
              "CAC се изплаща за > 3 месеца: спри канала",
            ],
            ["Оферта и цена", "Марж на приноса < 45%", "Без сделки под 40%"],
            ["Процес и капацитет", "Натовареност ≥ 85%", "Натовареност ≥ 90%: без нови клиенти"],
            [
              "Клиентски микс",
              "Един месец под 35% принос",
              "Два месеца под 35%: започни плана за раздяла",
            ],
          ],
        },
        {
          t: "callout",
          label: "Правилото за пауза",
          text: "Спри новите разходи за реклама и новите клиенти, ако събраните плащания, маржът, резервът или натовареността стигнат прага за пауза или ако нетният оперативен паричен поток е отрицателен. Продължи чак когато всички прагове са чисти в два поредни седмични прегледа.",
        },
      ],
    },
    {
      label: "03 · Сметни компромиса",
      title: "Повече приходи. По-малко печалба?",
      blocks: [
        {
          t: "table",
          head: ["Примерен месец", "Изходно ниво", "Бърз растеж", "Дисциплиниран растеж"],
          rows: [
            ["Активни клиенти", "8", "12", "9"],
            ["Средна месечна такса", "€600", "€540", "€650"],
            ["Приход", "€4 800", "€6 480", "€5 850"],
            ["Оперативна печалба", "€1 400", "€660", "€2 150"],
            ["Оперативен марж", "29,2%", "10,2%", "36,8%"],
            ["Нетен оперативен паричен поток", "€920", "−€1 284", "€1 565"],
            ["Часове за изпълнение (от 96)", "64", "120", "72"],
            ["Решение", "Тествай растеж", "Пауза", "Продължи"],
          ],
        },
        {
          t: "p",
          text: "Дисциплинираният растеж носи с €1 490 повече оперативна печалба на месец от бързия, при €630 по-малко приход. Моделът приема, че в рамките на месеца се събират 90%, 70% и 90% от приходите и се плащат всички разходи; данъци, финансиране и начална наличност не са включени.",
        },
      ],
    },
    {
      label: "04 · Провери числата",
      title: "Ниският CAC зависи от момента, в който го мериш",
      blocks: [
        {
          t: "table",
          head: ["Примерна кампания (по €300)", "Широко съдържание", "Насочено съдържание"],
          rows: [
            ["Гледания", "20 000", "6 000"],
            ["Качествени запитвания", "12", "24"],
            ["Нови клиенти", "3", "6"],
            ["CAC (цена на нов клиент)", "€100", "€50"],
          ],
        },
        {
          t: "p",
          text: "Дългият цикъл на продажба, смесените групи запитвания, промененият процент продажби, сезонът и неотчетените часове за съдържание могат да изкривят сравнението. При 3 и 6 клиенти извадките са твърде малки, за да докажат разлика, затова резултатът е причина за втори тест, а не за местене на целия бюджет.",
        },
        {
          t: "callout",
          label: "Когато капацитетът свърши",
          text: "При изходно ниво от 8 клиенти само двама от шестимата нови могат да започнат, преди натовареността да стигне 85%. Засега тези €300 купуват двама активни клиенти: по €150 на започнал клиент, а не €50.",
        },
      ],
    },
    {
      label: "05 · Пази клиентския микс",
      title: "Първо предоговори. Ако се налага, раздели се добре.",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Дни 1–14 · Нов обхват",
              body: "Провери собствения си процес, покажи фактите и предложи по-малък обхват или по-висока такса.",
            },
            {
              title: "Дни 15–44 · Предизвестие",
              body: "Ако няма съгласие, изпрати писмено предизвестие според договора и опиши последните задачи.",
            },
            {
              title: "Последна седмица · Предаване",
              body: "Предай профилите, файловете и данните на клиента, после премахни своя достъп.",
            },
          ],
        },
        {
          t: "table",
          head: ["Вариант (примерно, на месец)", "Принос", "Марж", "На час"],
          rows: [
            ["Днес (клиент от бързия растеж)", "€180", "33,3%", "€18,00"],
            ["Обхват, намален до 8 часа", "€240", "44,4%", "€30,00"],
            ["Нов обхват и нова такса", "€300", "50,0%", "€37,50"],
            ["Раздяла, часовете остават празни", "€0", "няма", "няма"],
            ["Раздяла и нов клиент", "€350", "53,8%", "€43,75"],
          ],
        },
        {
          t: "p",
          text: "Слабият клиент пак носи €180 принос на месец. Раздялата се изплаща само ако часовете се продадат отново, облекчат претоварване или премахнат разход, затова първо се предоговаря. Това са общи насоки за работа, а не правен съвет.",
        },
      ],
    },
  ],
  closingTitle: "Расти само когато това прави бизнеса по-силен.",
  closing:
    "Преглеждам маржа, паричния поток и капацитета заедно с маркетинговите числа и препоръчвам мащабиране само когато всички те го позволяват.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж системата (PDF)",
};

export const profitSystem005 = { en: system005En, bg: system005Bg };

// Source: "Profit Systems 006 — The Evidence-Based Profit Engine" (PDF). A decision framework;
// every figure is illustrative, not a client result.

const system006En: StudyPage = {
  eyebrow: "Profit Systems 006 · Evidence & Testing · Framework",
  subtitle:
    "A weekly operating system for deciding what to stop, hold or scale, using controlled tests and contribution instead of headline metrics: observe, diagnose, test, decide.",
  status:
    "A decision framework. All figures are illustrative, no client results are claimed, and the thresholds are starting defaults to recalibrate on your own data.",
  meta: [
    ["Thesis", "A better metric is not proof of a better business"],
    ["System", "Observe → Diagnose → Test → Decide"],
    ["Example", "A €600 salon package against a €500 discount and a value-add"],
    ["Series", "Profit Systems"],
  ],
  tags: ["Controlled tests", "Causality", "Unit economics", "Retention", "Pricing"],
  headline: [],
  sections: [
    {
      label: "01 · Look behind the metric",
      title: "Better numbers, uncertain causes",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Two changes, one outcome",
              body: "Unit sales rise 30% after a new website and a price cut shipped together. Neither gets the credit, and contribution falls 11%.",
              meta: "Run all four combinations at once",
            },
            {
              title: "More replies, same sales",
              body: "The reply rate doubles while sales stay flat. The constraint has moved to lead fit, the sales call or the offer.",
              meta: "Manage qualified replies and sales per 1,000 messages",
            },
            {
              title: "A habit is not a cause",
              body: "Five successful founders credit waking up at 5 AM. Nobody asked the early risers who failed.",
              meta: "Treat the story as a hypothesis",
            },
            {
              title: "An average hides dependency",
              body: "Average sales are €10,000 per person, but one seller brings in 70% and the median is €4,000.",
              meta: "Report top-seller share and median",
            },
            {
              title: "Happy does not mean loyal",
              body: "CSAT rises from 80% to 90% while retention falls from 85% to 75%. Nine of the ten extra losses are failed payments and lapsed contracts.",
              meta: "Split voluntary from involuntary losses",
            },
            {
              title: "A flat test is not a “no”",
              body: "At €600 and €500, 10 of 100 prospects buy. The data still fit anything from −9 to +9 points, and €500 needs +7 to break even.",
              meta: "Hold; do not record it as disproved",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Test it fairly",
      title: "Five rules set before launch",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Randomize cleanly",
              body: "Assign before first contact and analyze everyone as assigned.",
            },
            {
              title: "Contain leakage",
              body: "Salons in one town talk, so assign by town, not by lead, and enlarge the sample.",
            },
            {
              title: "Count cannibalization",
              body: "Subtract downgrades and sales pulled forward. Score net new contribution only.",
            },
            {
              title: "Fix the window",
              body: "At least 4 full weeks plus one sales cycle after the last prospect enters. No early winners.",
            },
            {
              title: "Read a null honestly",
              body: "If the 95% interval for contribution crosses €0, the result is inconclusive: hold and redesign.",
            },
          ],
        },
        {
          t: "p",
          text: "Sample size decides what a test can show. From a 10% baseline, detecting 20% needs 199 prospects per arm, 17% needs 373 and 14% needs 1,035 (80% power, 5% significance, two-sided).",
        },
      ],
    },
    {
      label: "03 · Price the capacity",
      title: "What a discount really has to earn",
      blocks: [
        {
          t: "table",
          head: ["Per 100 prospects a month", "€600 control", "€600 + value-add", "€500 discount"],
          rows: [
            ["Contribution per sale, first 12 sales", "€350", "€320", "€250"],
            ["Contribution per sale, after 12", "€200", "€170", "€100"],
            ["Total contribution at 10 sales", "€3,500", "€3,200", "€2,500"],
            ["Sales needed to earn €3,500", "10", "11", "17"],
          ],
        },
        {
          t: "callout",
          label: "14 → 17",
          text: "With unlimited capacity, 14 sales at €500 would match the control. Only 12 fit in-house, so the real figure is 17. The value-add needs 11, so test it before the discount.",
        },
      ],
    },
    {
      label: "04 · Decide every week",
      title: "A weekly decision control loop",
      blocks: [
        {
          t: "p",
          text: "Data is frozen on Monday, diagnosed on Tuesday, decided on Wednesday, acted on by Thursday and logged on Friday. Every signal has one owner, three possible statuses and a named escalation.",
        },
        {
          t: "table",
          head: ["Signal", "Stop", "Hold", "Scale"],
          rows: [
            [
              "Sales lift",
              "Contribution interval below €0",
              "Interval crosses €0, or two changes shipped together",
              "Interval above €0",
            ],
            [
              "Top-seller share",
              "Above 50%: route new accounts to others",
              "30% to 50%: add a second contact",
              "Below 30%: add volume",
            ],
            [
              "Price",
              "Lift interval below break-even",
              "Interval includes break-even",
              "Interval above break-even",
            ],
            [
              "Capacity guardrail",
              "100% booked: no new promotions",
              "85% to 99%: fill open hours only",
              "Below 85%: clear to scale",
            ],
          ],
        },
        {
          t: "callout",
          label: "The capacity rule",
          text: "No signal scales while the capacity guardrail says stop. No decision by the deadline means hold, and nobody signs off their own test.",
        },
        {
          t: "p",
          text: "The PDF has the full board, including reply growth, success stories and retention, with owners, escalations and response times.",
        },
      ],
    },
  ],
  closingTitle: "A better metric is not proof of a better business.",
  closing:
    "I look for the cause, the contribution and the capacity behind a number before I recommend scaling it.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View System PDF",
};

const system006Bg: StudyPage = {
  eyebrow: "Profit Systems 006 · Доказателства и тестове · Рамка",
  subtitle:
    "Седмична система за решения какво да спреш, задържиш или увеличиш, с контролирани тестове и принос вместо лъскави показатели: наблюдавай, диагностицирай, тествай, решавай.",
  status:
    "Рамка за вземане на решения. Всички числа са примерни, не се твърдят резултати на клиенти, а праговете са начални стойности, които се настройват по собствените ти данни.",
  meta: [
    ["Теза", "По-добър показател не доказва по-добър бизнес"],
    ["Система", "Наблюдавай → Диагностицирай → Тествай → Решавай"],
    ["Пример", "Пакет за салони за €600 срещу отстъпка до €500 и добавена стойност"],
    ["Поредица", "Profit Systems"],
  ],
  tags: [
    "Контролирани тестове",
    "Причинност",
    "Икономика на единица",
    "Задържане на клиенти",
    "Ценообразуване",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Виж какво стои зад показателя",
      title: "По-добри числа, неясни причини",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Две промени, един резултат",
              body: "Продажбите растат с 30% след нов сайт и по-ниска цена, пуснати заедно. Заслугата не е ясна, а приносът пада с 11%.",
              meta: "Тествай и четирите комбинации едновременно",
            },
            {
              title: "Повече отговори, същите продажби",
              body: "Процентът отговори се удвоява, а продажбите не мърдат. Тясното място вече е в подбора, разговора или офертата.",
              meta: "Следи качествените отговори и продажбите на 1 000 съобщения",
            },
            {
              title: "Навикът не е причина",
              body: "Петима успешни предприемачи се хвалят със ставане в 5 сутринта. Никой не е питал ранобудните, които са се провалили.",
              meta: "Приеми историята за хипотеза",
            },
            {
              title: "Средното крие зависимост",
              body: "Средните продажби са €10 000 на човек, но един търговец носи 70%, а медианата е €4 000.",
              meta: "Показвай дела на най-силния търговец и медианата",
            },
            {
              title: "Доволен не значи лоялен",
              body: "CSAT расте от 80% на 90%, а задържането пада от 85% на 75%. Девет от десетте допълнителни загуби са неуспешни плащания и изтекли договори.",
              meta: "Отдели доброволните от неволните загуби",
            },
            {
              title: "Тест без разлика не е „не“",
              body: "При €600 и €500 купуват по 10 от 100 души. Данните допускат всичко от −9 до +9 пункта, а цената от €500 се изплаща при +7.",
              meta: "Задръж; не го записвай като опровергано",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Тествай честно",
      title: "Пет правила преди старта",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Разпредели случайно",
              body: "Определи групата преди първия контакт и анализирай всеки според нея.",
            },
            {
              title: "Ограничи изтичането",
              body: "Салоните в един град си говорят, затова разпределяй по градове, а не по запитвания, и увеличи извадката.",
            },
            {
              title: "Отчети канибализацията",
              body: "Извади преминалите на по-евтин пакет и изтеглените напред продажби. Брой само новия нетен принос.",
            },
            {
              title: "Фиксирай срока",
              body: "Поне 4 пълни седмици плюс един цикъл на продажба след последния включен. Без ранни победители.",
            },
            {
              title: "Чети нулата честно",
              body: "Ако 95% интервалът за приноса пресича €0, резултатът е неясен: задръж и преработи теста.",
            },
          ],
        },
        {
          t: "p",
          text: "Размерът на извадката определя какво може да покаже тестът. При база 10% са нужни 199 души на група, за да се улови ръст до 20%, 373 за 17% и 1 035 за 14% (80% мощност, 5% значимост, двустранен тест).",
        },
      ],
    },
    {
      label: "03 · Остойности капацитета",
      title: "Колко трябва да донесе една отстъпка",
      blocks: [
        {
          t: "table",
          head: [
            "На 100 потенциални клиенти месечно",
            "€600 контрола",
            "€600 + добавена стойност",
            "€500 с отстъпка",
          ],
          rows: [
            ["Принос на продажба, първите 12", "€350", "€320", "€250"],
            ["Принос на продажба, след 12-ата", "€200", "€170", "€100"],
            ["Общ принос при 10 продажби", "€3 500", "€3 200", "€2 500"],
            ["Продажби, нужни за €3 500", "10", "11", "17"],
          ],
        },
        {
          t: "callout",
          label: "14 → 17",
          text: "При неограничен капацитет 14 продажби по €500 биха изравнили контролата. Екипът поема само 12, затова реалното число е 17. На добавената стойност ѝ трябват 11, затова тествай първо нея, а после отстъпката.",
        },
      ],
    },
    {
      label: "04 · Решавай всяка седмица",
      title: "Седмичен цикъл за решения",
      blocks: [
        {
          t: "p",
          text: "В понеделник данните се замразяват, във вторник се търси причината, в сряда се решава, в четвъртък се действа, а в петък се записва. Всеки сигнал има един отговорник, три възможни статуса и ясно към кого се отнася.",
        },
        {
          t: "table",
          head: ["Сигнал", "Спри", "Задръж", "Увеличи"],
          rows: [
            [
              "Ръст на продажбите",
              "Интервалът за приноса е под €0",
              "Интервалът пресича €0 или две промени са пуснати заедно",
              "Интервалът е над €0",
            ],
            [
              "Дял на най-силния търговец",
              "Над 50%: новите клиенти отиват при други",
              "30% до 50%: добави втори контакт",
              "Под 30%: добави обем",
            ],
            [
              "Цена",
              "Интервалът е под точката на изплащане",
              "Интервалът включва точката на изплащане",
              "Интервалът е над точката на изплащане",
            ],
            [
              "Праг за капацитета",
              "100% заетост: без нови промоции",
              "85% до 99%: запълвай само свободните часове",
              "Под 85%: може да се увеличава",
            ],
          ],
        },
        {
          t: "callout",
          label: "Правилото за капацитета",
          text: "Нищо не се увеличава, докато прагът за капацитета казва „спри“. Липсата на решение в срок значи „задръж“, а никой не одобрява собствения си тест.",
        },
        {
          t: "p",
          text: "В PDF-а е цялото табло, включително ръстът на отговорите, историите за успех и задържането, с отговорници, ескалация и срокове за реакция.",
        },
      ],
    },
  ],
  closingTitle: "По-добър показател не доказва по-добър бизнес.",
  closing:
    "Търся причината, приноса и капацитета зад едно число, преди да препоръчам да се увеличава.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж системата (PDF)",
};

export const profitSystem006 = { en: system006En, bg: system006Bg };
