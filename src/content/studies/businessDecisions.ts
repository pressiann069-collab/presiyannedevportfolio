import type { StudyPage } from "./solBor";

// Source: "Business Decisions — Case 001" (PDF). A simulated client situation, not a real client.

const case001En: StudyPage = {
  eyebrow: "Case 001 · Client Communication · Simulation",
  subtitle:
    "“What happened to our marketing?” A butcher shop's January sales fell 35% after the owner turned down a holiday offer. How I would handle the call, and what I would check before deciding anything.",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed.",
  meta: [
    ["Situation", "Artisan butcher shop · January sales down 35%"],
    ["Skill", "Client communication under pressure"],
    ["Format", "One decision, one script, one check, one next step"],
    ["Series", "Strategic Marketing · Client Management"],
  ],
  tags: ["Client communication", "Marketing analysis", "Paid ads", "Seasonality", "Break-even"],
  headline: [],
  sections: [
    {
      label: "01 · The situation",
      title: "January sales fell 35%. Now what?",
      blocks: [
        {
          t: "p",
          text: "Britt runs ads for an artisan butcher shop. In September, she warned the owner that January was usually slow. She proposed selling holiday gift boxes in November to bring in extra revenue before the slump. He declined. Now he's on the phone, blaming the ads.",
        },
      ],
    },
    {
      label: "02 · My decision",
      title: "Mention the forecast once, then ask what 35% is measured against",
      blocks: [
        {
          t: "p",
          text: "I'd mention the September forecast once. Forwarding the email could turn the call into an argument over blame. Instead, I'd ask what the 35% drop is measured against. A fall from December's holiday peak and a fall from last January call for different responses.",
        },
        {
          t: "quote",
          text: "“I understand why that number worries you. We expected a quieter January when we spoke in September. Let's check whether this drop is bigger than usual. Can we pull up the sales report together? I'll bring the ad figures and walk you through what changed.”",
        },
      ],
    },
    {
      label: "03 · What I'd check first",
      title: "Orders or order value?",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Same days, year on year",
              body: "Compare the same trading days across Januaries.",
            },
            { title: "Split the revenue", body: "Order count × average order value." },
            { title: "If orders fell", body: "Check ad spend, clicks and purchases." },
            { title: "If orders held", body: "Look at which cuts and bundles customers bought." },
          ],
        },
        {
          t: "callout",
          label: "Why the forecast only answers part of the question",
          text: "The forecast anticipated a slow month. It can't tell us whether the ads performed well. The gift boxes might have increased holiday profit, but we have no evidence they would have changed January sales.",
        },
      ],
    },
    {
      label: "04 · The next decision",
      title: "A capped test, judged on profit",
      blocks: [
        {
          t: "list",
          items: [
            "If paid clicks fell after a budget cut, review the lost traffic with the owner before changing the offer.",
            "For next holiday season, propose a small November preorder test with a spending cap.",
            "Agree on a break-even order count upfront, including packaging, labour and ad costs.",
            "Expand the offer only if it generates extra profit after allowing for the regular orders it replaced.",
          ],
        },
      ],
    },
  ],
  closingTitle: "Need someone who can explain the numbers to the client, not just run the ads?",
  closing:
    "I keep client conversations on evidence rather than blame, and turn the next step into a small test with a clear break-even.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case001Bg: StudyPage = {
  eyebrow: "Казус 001 · Комуникация с клиента · Симулация",
  subtitle:
    "„Какво стана с маркетинга ни?“ Продажбите на месарница през януари падат с 35%, след като собственикът е отказал празнична оферта. Как бих водил разговора и какво бих проверил, преди да реша каквото и да е.",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати.",
  meta: [
    ["Ситуация", "Занаятчийска месарница · продажбите през януари −35%"],
    ["Умение", "Комуникация с клиента под напрежение"],
    ["Формат", "Едно решение, една реплика, една проверка, една следваща стъпка"],
    ["Поредица", "Strategic Marketing · работа с клиенти"],
  ],
  tags: [
    "Комуникация с клиенти",
    "Маркетингов анализ",
    "Платени реклами",
    "Сезонност",
    "Точка на рентабилност",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Продажбите през януари паднаха с 35%. И сега какво?",
      blocks: [
        {
          t: "p",
          text: "Брит пуска рекламите на занаятчийска месарница. През септември е предупредила собственика, че януари обикновено е слаб месец, и е предложила през ноември да продават празнични подаръчни кутии, за да има допълнителни приходи преди спада. Той е отказал. Сега се обажда и обвинява рекламите.",
        },
      ],
    },
    {
      label: "02 · Моето решение",
      title: "Споменавам прогнозата веднъж и питам спрямо какво са тези 35%",
      blocks: [
        {
          t: "p",
          text: "Бих споменал септемврийската прогноза само веднъж. Ако препратя имейла, разговорът може да се превърне в спор кой е виновен. Вместо това бих попитал спрямо какво е измерен спадът от 35%. Спад спрямо празничния пик през декември и спад спрямо миналия януари изискват различна реакция.",
        },
        {
          t: "quote",
          text: "„Разбирам защо това число ви тревожи. Когато говорихме през септември, очаквахме по-спокоен януари. Нека проверим дали спадът е по-голям от обичайното. Можем ли да отворим заедно отчета за продажбите? Ще донеса данните от рекламите и ще ви покажа какво се е променило.“",
        },
      ],
    },
    {
      label: "03 · Какво бих проверил първо",
      title: "По-малко поръчки или по-ниска стойност на поръчка?",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Същите дни, година спрямо година",
              body: "Сравнявам едни и същи търговски дни в различните януари.",
            },
            { title: "Разделям приходите", body: "Брой поръчки × средна стойност на поръчка." },
            {
              title: "Ако поръчките са паднали",
              body: "Проверявам бюджета, кликовете и покупките от рекламите.",
            },
            {
              title: "Ако поръчките са същите",
              body: "Гледам кои разфасовки и пакети са купували клиентите.",
            },
          ],
        },
        {
          t: "callout",
          label: "Защо прогнозата отговаря само на част от въпроса",
          text: "Прогнозата е предвидила слаб месец. Тя не може да каже дали рекламите са работили добре. Подаръчните кутии може би щяха да увеличат празничната печалба, но нямаме доказателства, че щяха да променят продажбите през януари.",
        },
      ],
    },
    {
      label: "04 · Следващото решение",
      title: "Тест с таван на разходите, оценен по печалбата",
      blocks: [
        {
          t: "list",
          items: [
            "Ако платените кликове са паднали след съкращаване на бюджета, преглеждам загубения трафик със собственика, преди да променям офертата.",
            "За следващия празничен сезон предлагам малък тест с предварителни поръчки през ноември и таван на разходите.",
            "Предварително се договаряме за броя поръчки за рентабилност, включително опаковка, труд и реклама.",
            "Разширявам офертата само ако носи допълнителна печалба след приспадане на редовните поръчки, които е заместила.",
          ],
        },
      ],
    },
  ],
  closingTitle: "Нужен ви е човек, който обяснява числата на клиента, а не само пуска реклами?",
  closing:
    "Водя разговорите с клиенти с данни, а не с обвинения, и превръщам следващата стъпка в малък тест с ясна точка на рентабилност.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision001 = { en: case001En, bg: case001Bg };

// Source: "Business Decisions — Case 002" (PDF). A simulated client situation, not a real client.

const case002En: StudyPage = {
  eyebrow: "Case 002 · Pricing Strategy · Simulation",
  subtitle:
    "“My friend said you charge $800 a month. I'm ready to start.” A referral arrives expecting a long-standing client's old rate, while new clients now pay $1,600. Whether I would honour the $800, and how I would say it to both people.",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed.",
  meta: [
    ["Situation", "Pole fitness studio referred by a client on an $800 rate"],
    ["Skill", "Pricing and client communication"],
    ["Format", "One decision, two scripts, a fallback, a review rule"],
    ["Series", "Strategic Marketing · Client Management"],
  ],
  tags: ["Pricing strategy", "Client communication", "Referrals", "Scope", "Renewals"],
  headline: [],
  sections: [
    {
      label: "01 · The situation",
      title: "Would I honour the $800 rate?",
      blocks: [
        {
          t: "p",
          text: "A pole fitness studio owner calls Dion after a recommendation from one of his best clients. His client has paid $800 a month since 2023. She had no idea that Dion now charges new clients $1,600 for the monthly package.",
        },
      ],
    },
    {
      label: "02 · My decision",
      title: "Quote $1,600 on the first call",
      blocks: [
        {
          t: "p",
          text: "I'd quote $1,600 on the first call. The owner heard a price from a friend, so I'd give her room to reconsider. A $1,000 compromise would bring in $7,200 less over a year for the same work, and I'd have no clear reason to offer that price to the next referral.",
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "To the studio owner",
              v: "“I'm glad she put us in touch. My rates have changed since we started working together. The monthly package is now $1,600. I know that's twice what you expected. Would you like to walk through what's included, or is $800 your limit?”",
            },
            {
              k: "To the referring client",
              v: "“Thanks for recommending me. I should have sent you my updated rates sooner. New clients pay $1,600 a month. Our current agreement stays in place. I'll send you a link you can share next time so you won't have to keep track of my prices.”",
            },
          ],
        },
      ],
    },
    {
      label: "03 · If the studio has an $800 limit",
      title: "Smaller scope, not a smaller price",
      blocks: [
        {
          t: "p",
          text: "I'd ask which classes have empty spots and how many trial bookings turn into memberships. If one class needs support, I'd price a one-off campaign for that class and spell out who will manage it after launch.",
        },
      ],
    },
    {
      label: "04 · When I'd review the existing rate",
      title: "At renewal, on time and cost",
      blocks: [
        {
          t: "list",
          items: [
            "At renewal, compare the time and costs of serving the account with the $800 fee.",
            "If the arrangement still works, keep it.",
            "If the workload has grown, give advance notice and offer a choice between a narrower scope and a revised fee.",
          ],
        },
      ],
    },
  ],
  closingTitle: "Need someone who protects the margin without losing the relationship?",
  closing:
    "I price consistently, say it plainly, and offer a smaller scope instead of a quiet discount.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case002Bg: StudyPage = {
  eyebrow: "Казус 002 · Ценова стратегия · Симулация",
  subtitle:
    "„Приятелката ми каза, че взимаш $800 на месец. Готова съм да започнем.“ Нов клиент идва по препоръка и очаква старата цена на дългогодишна клиентка, а новите клиенти вече плащат $1 600. Дали бих приел $800 и как бих го казал и на двете.",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати.",
  meta: [
    ["Ситуация", "Студио за пол фитнес по препоръка на клиентка с цена $800"],
    ["Умение", "Ценообразуване и комуникация с клиенти"],
    ["Формат", "Едно решение, две реплики, резервен вариант, правило за преглед"],
    ["Поредица", "Strategic Marketing · работа с клиенти"],
  ],
  tags: ["Ценова стратегия", "Комуникация с клиенти", "Препоръки", "Обхват", "Подновяване"],
  headline: [],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Бих ли приел цена от $800?",
      blocks: [
        {
          t: "p",
          text: "Собственичка на студио за пол фитнес се обажда на Дион по препоръка на една от най-добрите му клиентки. Тази клиентка плаща $800 на месец от 2023 г. и не знае, че Дион вече взима $1 600 от новите клиенти за месечния пакет.",
        },
      ],
    },
    {
      label: "02 · Моето решение",
      title: "Казвам $1 600 още при първия разговор",
      blocks: [
        {
          t: "p",
          text: "Бих казал $1 600 още при първия разговор. Собственичката е чула цена от приятелка, затова бих ѝ дал възможност да премисли. Компромис от $1 000 би донесъл с $7 200 по-малко за година за същата работа, а и нямаше да имам ясна причина да не предложа същата цена на следващата препоръка.",
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "На собственичката на студиото",
              v: "„Радвам се, че ни свърза. Цените ми се промениха, откакто започнахме работа с нея. Месечният пакет вече е $1 600. Знам, че това е два пъти повече, отколкото очаквахте. Искате ли да минем заедно какво включва, или $800 е вашата граница?“",
            },
            {
              k: "На клиентката, която ме препоръча",
              v: "„Благодаря, че ме препоръча. Трябваше по-рано да ти изпратя новите си цени. Новите клиенти плащат $1 600 на месец. Нашият договор остава същият. Ще ти пратя линк, който да споделяш следващия път, за да не се налага да следиш цените ми.“",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Ако студиото има граница от $800",
      title: "По-малък обхват, а не по-ниска цена",
      blocks: [
        {
          t: "p",
          text: "Бих попитал кои часове имат свободни места и колко от пробните посещения стават членства. Ако един час има нужда от подкрепа, бих оценил еднократна кампания само за него и бих уточнил кой ще я поддържа след старта.",
        },
      ],
    },
    {
      label: "04 · Кога бих преразгледал старата цена",
      title: "При подновяване, по време и разходи",
      blocks: [
        {
          t: "list",
          items: [
            "При подновяване сравнявам времето и разходите за обслужване на клиента с таксата от $800.",
            "Ако условията още работят, ги запазвам.",
            "Ако работата е нараснала, предупреждавам предварително и предлагам избор между по-тесен обхват и нова такса.",
          ],
        },
      ],
    },
  ],
  closingTitle: "Нужен ви е човек, който пази маржа, без да губи отношенията?",
  closing:
    "Ценообразувам последователно, казвам го ясно и предлагам по-малък обхват вместо тиха отстъпка.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision002 = { en: case002En, bg: case002Bg };

// Source: "Business Decisions — Case 003" (PDF). A simulated client situation, not a real client.

const case003En: StudyPage = {
  eyebrow: "Case 003 · Sales Qualification · Simulation",
  subtitle:
    "“Went with someone else but your proposal was really helpful.” Five hours of proposal and projections, for a client who already had a marketer on the job. Was Vince ever in the running, and what I would ask before writing a single page.",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed.",
  meta: [
    ["Situation", "Mobile bartending business · proposal lost to an existing marketer"],
    ["Skill", "Qualifying a lead before doing free work"],
    ["Format", "One decision, two scripts, a free estimate, a paid option"],
    ["Series", "Strategic Marketing · Client Management"],
  ],
  tags: ["Sales qualification", "Proposals", "Client communication", "Forecasting", "Pricing"],
  headline: [],
  sections: [
    {
      label: "01 · The situation",
      title: "Was Vince ever in the running?",
      blocks: [
        {
          t: "p",
          text: "Vince spent four hours writing a proposal for a mobile bartending business and another hour breaking down his ad management fee. Then he added monthly projections. After the owner turned him down, Vince learned another marketer had already been on the job for three weeks.",
        },
      ],
    },
    {
      label: "02 · My decision",
      title: "Find out what the owner is hiring for first",
      blocks: [
        {
          t: "p",
          text: "I doubt Vince was the first choice. I'd check what the owner was hiring for before spending four hours on a proposal. The owner had asked for a timeline in the proposal but had never said when he wanted Vince to start. He could have been comparing fees or looking for extra help. I'd ask which role was still open.",
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "On the first call",
              v: "“Who's handling your ads right now? Are you looking for someone to take over, or do you need help filling specific dates? When would you want me to start?”",
            },
            {
              k: "When asked for projections",
              v: "“I can estimate how many enquiries you'd need to fill those dates. How many dates are open next month? Of your last ten enquiries, how many led to a booking? Could we review the numbers together on Friday?”",
            },
          ],
        },
      ],
    },
    {
      label: "03 · What I'd share for free",
      title: "One estimate, on one page",
      blocks: [
        {
          t: "callout",
          label: "Example · the owner usually turns 3 out of 10 enquiries into bookings",
          text: "6 open dates ÷ 30% booking rate ≈ 20 enquiries needed",
        },
        {
          t: "p",
          text: "I'd include this estimate, my fee and what it covers in a one-page proposal.",
        },
      ],
    },
    {
      label: "04 · When I'd charge for the work",
      title: "A forecast is a paid review",
      blocks: [
        {
          t: "p",
          text: "If the owner planned to keep his marketer and wanted a forecast for their next campaign, I'd offer a paid review of past ad spend, enquiries and confirmed bookings. We'd agree on the fee and the questions the forecast should answer before I started.",
        },
      ],
    },
  ],
  closingTitle: "Need someone who qualifies the lead before writing the proposal?",
  closing:
    "I ask who is doing the work today and what the client is really hiring for, keep the free part to one page, and charge for the forecast.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case003Bg: StudyPage = {
  eyebrow: "Казус 003 · Квалифициране на клиент · Симулация",
  subtitle:
    "„Избрахме друг, но предложението ти беше много полезно.“ Пет часа предложение и прогнози за клиент, който вече е имал маркетолог. Имал ли е Винс изобщо шанс и какво бих попитал, преди да напиша и една страница.",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати.",
  meta: [
    ["Ситуация", "Мобилен бар за събития · предложението губи от вече нает маркетолог"],
    ["Умение", "Квалифициране на клиента преди безплатна работа"],
    ["Формат", "Едно решение, две реплики, безплатна оценка, платен вариант"],
    ["Поредица", "Strategic Marketing · работа с клиенти"],
  ],
  tags: [
    "Квалифициране на клиенти",
    "Предложения",
    "Комуникация с клиенти",
    "Прогнози",
    "Ценообразуване",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Имал ли е Винс изобщо шанс?",
      blocks: [
        {
          t: "p",
          text: "Винс прекарва четири часа в писане на предложение за мобилен бар за събития и още час в разбивка на таксата си за управление на реклами. После добавя и месечни прогнози. След като собственикът му отказва, Винс разбира, че друг маркетолог вече работи по проекта от три седмици.",
        },
      ],
    },
    {
      label: "02 · Моето решение",
      title: "Първо разбирам за какво точно наема собственикът",
      blocks: [
        {
          t: "p",
          text: "Съмнявам се, че Винс е бил първият избор. Преди да отделя четири часа за предложение, бих проверил за какво наема собственикът. Той е поискал срокове в предложението, но никога не е казал кога иска Винс да започне. Може да е сравнявал цени или да е търсил допълнителна помощ. Бих попитал коя роля всъщност е свободна.",
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "При първия разговор",
              v: "„Кой се занимава с рекламите ви в момента? Търсите ли някой, който да поеме, или ви трябва помощ за конкретни дати? Кога бихте искали да започна?“",
            },
            {
              k: "Когато поиска прогнози",
              v: "„Мога да преценя колко запитвания ви трябват, за да запълните тези дати. Колко дати са свободни следващия месец? От последните ви десет запитвания колко станаха резервации? Можем ли да прегледаме числата заедно в петък?“",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Какво бих дал безплатно",
      title: "Една оценка, на една страница",
      blocks: [
        {
          t: "callout",
          label: "Пример · собственикът обикновено превръща 3 от 10 запитвания в резервации",
          text: "6 свободни дати ÷ 30% резервации ≈ 20 нужни запитвания",
        },
        {
          t: "p",
          text: "Бих включил тази оценка, таксата си и какво покрива в предложение от една страница.",
        },
      ],
    },
    {
      label: "04 · Кога бих взел пари за работата",
      title: "Прогнозата е платен преглед",
      blocks: [
        {
          t: "p",
          text: "Ако собственикът смята да задържи своя маркетолог и иска прогноза за следващата им кампания, бих предложил платен преглед на досегашния рекламен бюджет, запитванията и потвърдените резервации. Преди да започна, бихме се договорили за таксата и за въпросите, на които прогнозата трябва да отговори.",
        },
      ],
    },
  ],
  closingTitle: "Нужен ви е човек, който проверява клиента, преди да пише предложение?",
  closing:
    "Питам кой върши работата днес и за какво всъщност наема клиентът, държа безплатната част на една страница и вземам пари за прогнозата.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision003 = { en: case003En, bg: case003Bg };

// Source: "Business Decisions — Case 004" (PDF). A simulated client situation, not a real client.

const case004En: StudyPage = {
  eyebrow: "Case 004 · Client Conflict · Simulation",
  subtitle:
    "A laser tag arena's SEO and ads strategy ranks on page one and revenue is up 55%. Now its biggest rival offers twice the fee for the same strategy, and there is no non-compete clause. Would you trade trust for $3,500?",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed.",
  meta: [
    ["Situation", "Two laser tag arenas in one metro area · rival offers 2× the fee"],
    ["Skill", "Handling a conflict of interest"],
    ["Format", "One decision, the risk, one script, the next step with the client"],
    ["Series", "Strategic Marketing · Client Management"],
  ],
  tags: ["Conflict of interest", "Client trust", "Local SEO", "Paid search", "Agency policy"],
  headline: [
    { value: "$1,750", label: "Current monthly fee" },
    { value: "$3,500", label: "Rival's monthly offer" },
  ],
  sections: [
    {
      label: "01 · The situation",
      title: "Would you trade trust for $3,500?",
      blocks: [
        {
          t: "p",
          text: "Reid built a local SEO and ads strategy for a laser tag arena. It ranks on page one for every local keyword and revenue is up 55%. Now its biggest rival wants the same strategy for twice his fee. Both arenas serve one metro area with limited laser tag demand, so a search position or ad click won by one is lost by the other. There is no non-compete clause.",
        },
      ],
    },
    {
      label: "02 · My decision",
      title: "Decline if the purpose is to copy the current client's campaign",
      blocks: [
        {
          t: "p",
          text: "The contract may not prohibit it, but the commercial conflict is obvious: both arenas compete for the same local searches, ad auctions and customers.",
        },
        {
          t: "cards",
          items: [
            {
              title: "What I would lose",
              body: "The extra $3,500 a month is attractive, but it puts the existing $1,750 retainer, future referrals and my reputation at risk. If both clients leave, fees from this niche fall to $0. The upside is capped at one retainer; the downside is the agency's long-term equity.",
            },
            {
              title: "Why a different strategy is not enough",
              body: "In one local niche, both bidding algorithms chase the same conversion signals and inflate each other's costs. I would never reuse confidential campaign data. A genuinely separate scope would need disclosure first and the existing client's informed consent.",
            },
          ],
        },
        {
          t: "quote",
          text: "“Thank you for the offer. I maintain category exclusivity as a matter of agency policy, and my local entertainment slot is currently filled, so I must decline. I would be happy to refer you to another qualified marketer.”",
        },
      ],
    },
    {
      label: "03 · The existing client",
      title: "No leverage, a separate pricing conversation",
      blocks: [
        {
          t: "p",
          text: "I would not use the rival's offer as a threat to raise my fee. If the results and workload justify a higher rate, I would discuss pricing separately, based on expanded scope, ROI benchmarks and the value of proactively offering category exclusivity.",
        },
        {
          t: "callout",
          label: "The principle",
          text: "A short-term revenue opportunity is not worth undermining the trust that made it possible.",
        },
      ],
    },
  ],
  closingTitle: "Need a marketer who protects your position, not just your rankings?",
  closing:
    "I keep one client per local category, never reuse campaign data, and talk about price on the merits.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case004Bg: StudyPage = {
  eyebrow: "Казус 004 · Конфликт с клиент · Симулация",
  subtitle:
    "SEO и рекламната стратегия на зала за лазертаг я извеждат на първа страница, а приходите са с 55% нагоре. Сега най-големият конкурент предлага двойна такса за същата стратегия, а клауза за неконкуренция няма. Би ли заменил доверието за $3 500?",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати.",
  meta: [
    ["Ситуация", "Две зали за лазертаг в един град · конкурентът предлага 2× таксата"],
    ["Умение", "Справяне с конфликт на интереси"],
    ["Формат", "Едно решение, рискът, една реплика, следващата стъпка с клиента"],
    ["Поредица", "Strategic Marketing · работа с клиенти"],
  ],
  tags: [
    "Конфликт на интереси",
    "Доверие на клиента",
    "Локално SEO",
    "Платено търсене",
    "Политика на агенцията",
  ],
  headline: [
    { value: "$1 750", label: "Сегашна месечна такса" },
    { value: "$3 500", label: "Месечна оферта на конкурента" },
  ],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Би ли заменил доверието за $3 500?",
      blocks: [
        {
          t: "p",
          text: "Рийд изгражда стратегия за локално SEO и реклами за зала за лазертаг. Тя е на първа страница за всяка местна ключова дума, а приходите са с 55% нагоре. Сега най-големият конкурент иска същата стратегия за двойна такса. Двете зали обслужват един град с ограничено търсене на лазертаг, така че позиция в търсачката или клик по реклама, спечелени от едната, са загубени за другата. Клауза за неконкуренция няма.",
        },
      ],
    },
    {
      label: "02 · Моето решение",
      title: "Отказвам, ако целта е да се копира кампанията на сегашния клиент",
      blocks: [
        {
          t: "p",
          text: "Договорът може и да не го забранява, но търговският конфликт е очевиден: двете зали се борят за едни и същи местни търсения, рекламни търгове и клиенти.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Какво бих загубил",
              body: "Допълнителните $3 500 на месец са примамливи, но рискуват сегашните $1 750, бъдещите препоръки и репутацията ми. Ако и двата клиента си тръгнат, таксите от тази ниша падат до $0. Ползата е най-много една такса; рискът е дългосрочната стойност на агенцията.",
            },
            {
              title: "Защо различна стратегия не стига",
              body: "В една местна ниша двата алгоритъма за наддаване гонят едни и същи сигнали за конверсия и вдигат цените си взаимно. Никога не бих използвал повторно поверителни данни от кампании. Наистина отделен обхват би изисквал първо да кажа за конфликта и информирано съгласие от сегашния клиент.",
            },
          ],
        },
        {
          t: "quote",
          text: "„Благодаря за офертата. Като политика на агенцията работя с един клиент в категория, а мястото за местни развлечения в момента е заето, затова трябва да откажа. С удоволствие ще ви препоръчам друг квалифициран маркетолог.“",
        },
      ],
    },
    {
      label: "03 · Сегашният клиент",
      title: "Без натиск, отделен разговор за цената",
      blocks: [
        {
          t: "p",
          text: "Не бих използвал офертата на конкурента като заплаха, за да вдигна таксата си. Ако резултатите и работата оправдават по-висока цена, бих обсъдил цената отделно, на базата на по-широк обхват, сравнения за възвръщаемост и стойността да предложа сам ексклузивност в категорията.",
        },
        {
          t: "callout",
          label: "Принципът",
          text: "Краткосрочна възможност за приход не си струва да подкопае доверието, което я е направило възможна.",
        },
      ],
    },
  ],
  closingTitle: "Нужен ви е маркетолог, който пази позицията ви, а не само класирането?",
  closing:
    "Работя с един клиент в местна категория, никога не използвам повторно данни от кампании и говоря за цена по същество.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision004 = { en: case004En, bg: case004Bg };

// Source: "Business Decisions — Case 005" (PDF). A simulated client situation, not a real client.

const case005En: StudyPage = {
  eyebrow: "Case 005 · Client Retention · Simulation",
  subtitle:
    "In September, the marketer warned a butcher shop about January and proposed a November gift-box campaign. The owner said no. Now sales are down 35% and the marketing gets the blame. How I would win the client, not the argument.",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed.",
  meta: [
    ["Situation", "Artisan butcher shop · January sales down 35%, warning ignored"],
    ["Skill", "Client retention and recovery planning"],
    ["Format", "One decision, four checks, one script, a two-stage plan"],
    ["Series", "Strategic Marketing · Client Management"],
  ],
  tags: ["Client retention", "Difficult conversations", "Seasonality", "ROAS", "Repeat customers"],
  headline: [
    { value: "−35%", label: "January sales, as reported by the owner" },
    { value: "Sep", label: "When the January dip was flagged" },
  ],
  sections: [
    {
      label: "01 · The situation",
      title: "Right in September, blamed in January",
      blocks: [
        {
          t: "p",
          text: "Brett manages ads for an artisan butcher shop. In September, he warned of a January downturn and proposed a November holiday gift-box campaign. The owner rejected it. Four months later, sales fell 35% and the owner blamed the marketing.",
        },
      ],
    },
    {
      label: "02 · Strategic decision",
      title: "Mention the forecast once, without blame, then move to recovery",
      blocks: [
        {
          t: "p",
          text: "Stepping into Brett's shoes, my priority is protecting the client relationship and revenue, not scoring points on a past email. The September email documents the risk. It does not prove that the gift boxes would have prevented the decline, or that the ads performed well. Four checks separate seasonal demand from campaign performance:",
        },
        {
          t: "cards",
          items: [
            { title: "Baseline", body: "January year over year, not vs. December." },
            { title: "Paid traffic", body: "Clicks and return on ad spend (ROAS)." },
            { title: "Conversion", body: "Checkout conversion rate and order count." },
            { title: "Product", body: "Stock gaps and margin by product." },
          ],
        },
        {
          t: "quote",
          text: "“A 35% drop is serious, and I understand why you're worried. Part of it may be the January slowdown we discussed in September, but let's not assume. Can we take 30 minutes tomorrow to go through the sales and ad numbers? I'll bring an offer for your regulars that we could launch this week.”",
        },
      ],
    },
    {
      label: "03 · The next win",
      title: "Recover now, prepare for next season",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "This week",
              v: "Audit the year-over-year change in January traffic and conversion, agree on a realistic Q1 recovery baseline, and offer repeat buyers a slow-cook or freezer pack built from cuts with healthy margins and stock.",
            },
            {
              k: "By next September",
              v: "Agree on a Q4–Q1 demand calendar, with gift-box creative and budget approved by October. Track ROAS, total revenue per ad dollar (MER), repeat purchase rate and contribution margin, and keep a shared log of decisions and reasons.",
            },
          ],
        },
        {
          t: "callout",
          label: "The principle",
          text: "Use a correct prediction to build trust and prepare for the next opportunity, not to win an argument about the past.",
        },
      ],
    },
  ],
  closingTitle: "Need a marketer who brings a plan, not an “I told you so”?",
  closing: "I check the numbers first, say what they can't prove, and come with a next step.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case005Bg: StudyPage = {
  eyebrow: "Казус 005 · Задържане на клиент · Симулация",
  subtitle:
    "През септември маркетологът предупреждава месарница за слаб януари и предлага кампания с подаръчни кутии през ноември. Собственикът отказва. Сега продажбите са с 35% надолу и вината е на маркетинга. Как бих спечелил клиента, а не спора.",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати.",
  meta: [
    [
      "Ситуация",
      "Занаятчийска месарница · продажбите през януари с 35% надолу след пренебрегнато предупреждение",
    ],
    ["Умение", "Задържане на клиент и план за възстановяване"],
    ["Формат", "Едно решение, четири проверки, една реплика, план на два етапа"],
    ["Поредица", "Strategic Marketing · работа с клиенти"],
  ],
  tags: ["Задържане на клиенти", "Трудни разговори", "Сезонност", "ROAS", "Повторни покупки"],
  headline: [
    { value: "−35%", label: "Продажби през януари по думите на собственика" },
    { value: "Септ.", label: "Кога е дадено предупреждението" },
  ],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Прав през септември, виновен през януари",
      blocks: [
        {
          t: "p",
          text: "Брет управлява рекламите на занаятчийска месарница. През септември той предупреждава за спад през януари и предлага празнична кампания с подаръчни кутии през ноември. Собственикът я отхвърля. Четири месеца по-късно продажбите падат с 35% и собственикът обвинява маркетинга.",
        },
      ],
    },
    {
      label: "02 · Стратегическо решение",
      title: "Споменавам прогнозата веднъж, без упрек, и минавам към възстановяването",
      blocks: [
        {
          t: "p",
          text: "На мястото на Брет приоритетът ми е да запазя отношенията с клиента и приходите му, а не да печеля точки със стар имейл. Имейлът от септември документира риска. Той не доказва, че подаръчните кутии биха предотвратили спада, нито че рекламите са работили добре. Четири проверки отделят сезонното търсене от представянето на кампаниите:",
        },
        {
          t: "cards",
          items: [
            {
              title: "База за сравнение",
              body: "Януари спрямо миналия януари, а не спрямо декември.",
            },
            {
              title: "Платен трафик",
              body: "Кликове и възвръщаемост на рекламните разходи (ROAS).",
            },
            { title: "Конверсия", body: "Процент завършени покупки и брой поръчки." },
            { title: "Продукти", body: "Липси в наличностите и марж по продукти." },
          ],
        },
        {
          t: "quote",
          text: "„Спад от 35% е сериозен и разбирам защо се притеснявате. Част от него може да е януарското забавяне, за което говорихме през септември, но нека не гадаем. Може ли утре да отделим 30 минути за числата от продажбите и рекламите? Ще донеса оферта за редовните ви клиенти, която можем да пуснем още тази седмица.“",
        },
      ],
    },
    {
      label: "03 · Следващият успех",
      title: "Възстановяване сега, подготовка за следващия сезон",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Тази седмица",
              v: "Проверявам как трафикът и конверсията през януари се променят спрямо миналата година, договарям реалистична база за възстановяване през първото тримесечие и предлагам на редовните купувачи пакет за бавно готвене или за фризера от меса с добър марж и наличност.",
            },
            {
              k: "До следващия септември",
              v: "Договаряме календар на търсенето от октомври до март, а рекламните материали и бюджетът за подаръчните кутии са одобрени до октомври. Следя ROAS, общите приходи на долар реклама (MER), дела на повторните покупки и контрибуционния марж и водим общ дневник на решенията и причините за тях.",
            },
          ],
        },
        {
          t: "callout",
          label: "Принципът",
          text: "Използвай вярната прогноза, за да изградиш доверие и да се подготвиш за следващата възможност, а не за да спечелиш спор за миналото.",
        },
      ],
    },
  ],
  closingTitle: "Нужен ви е маркетолог, който идва с план, а не с „нали ви казах“?",
  closing:
    "Първо проверявам числата, казвам какво не могат да докажат и идвам със следваща стъпка.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision005 = { en: case005En, bg: case005Bg };

// Source: "Business Decisions — Case 006" (PDF). A simulated client situation, not a real client.
// Follow-up to Case 002 (same scenario): the focus here is the pricing system behind the answer.

const case006En: StudyPage = {
  eyebrow: "Case 006 · Pricing Strategy · Simulation",
  subtitle:
    "A referral expects the $800 a month that Dion's best client has paid since 2023, but his current rate is $1,600. How I would correct the expectation, protect both relationships and stop it from happening again.",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed.",
  meta: [
    ["Situation", "Pole dancing fitness studio, referred by a client on a legacy rate"],
    ["Skill", "Pricing systems and client communication"],
    ["Format", "Two decisions, two scripts, a prevention plan"],
    ["Series", "Strategic Marketing · Client Management"],
  ],
  tags: ["Pricing strategy", "Legacy rates", "Referrals", "Client communication", "Renewals"],
  headline: [
    { value: "$800", label: "Legacy rate, existing client per month" },
    { value: "$1,600", label: "Current rate, new client per month" },
    { value: "$9,600", label: "Revenue gap per client over 12 paid months" },
  ],
  sections: [
    {
      label: "01 · My decision",
      title: "Protect trust. Price with a system.",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Decline the legacy match",
              body: "I would not extend an outdated rate to a new client.",
            },
            {
              title: "Separate the conversations",
              body: "I would explain today's price to the prospect and discuss a fair rate review with the existing client privately.",
            },
          ],
        },
        {
          t: "p",
          text: "Matching $800 cuts the current price by 50%. That may create an unsustainable precedent. I would explain the $1,600 scope and value; if the budget is $800, I would offer a smaller scope only if viable, not an arbitrary referral discount.",
        },
      ],
    },
    {
      label: "02 · What I would say",
      title: "Two people, two conversations",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "To the referral",
              v: "“Thanks for getting in touch. That was my 2023 rate. My current rate is $1,600 per month. Let me show you what that includes and see whether it fits your goals.”",
            },
            {
              k: "To the existing client",
              v: "“Thank you for referring me. New clients now pay $1,600 a month, while you are on a legacy rate. Your current agreement stays unchanged until renewal, when we can review scope and next-term pricing together.”",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Prevention",
      title: "How I would prevent the next pricing trap",
      blocks: [
        {
          t: "list",
          items: [
            "Publish a current rate or range in referral materials.",
            "Explain legacy rates, document scope and renewal dates, and review pricing periodically.",
            "Make any increase follow existing agreement terms, notice requirements and a transparent transition.",
          ],
        },
        {
          t: "callout",
          label: "The principle",
          text: "A referral quoting your old rate is a sign your pricing conversations are overdue. One honest week of awkward conversations beats months of hidden resentment and mismatched expectations on both sides.",
        },
      ],
    },
  ],
  closingTitle: "Do your current clients know your real rates?",
  closing:
    "I keep prices clear for new clients and fair for existing ones, so a referral starts with the right number.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case006Bg: StudyPage = {
  eyebrow: "Казус 006 · Ценова стратегия · Симулация",
  subtitle:
    "Нов клиент по препоръка очаква цената от $800 на месец, която най-добрата клиентка на Дион плаща от 2023 г., но сега цената му е $1 600. Как бих поправил очакването, бих запазил и двете отношения и бих предотвратил следващия такъв случай.",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати.",
  meta: [
    ["Ситуация", "Студио за пол денс фитнес по препоръка на клиентка със стара цена"],
    ["Умение", "Ценова система и комуникация с клиенти"],
    ["Формат", "Две решения, две реплики, план за предотвратяване"],
    ["Поредица", "Strategic Marketing · работа с клиенти"],
  ],
  tags: ["Ценова стратегия", "Стари цени", "Препоръки", "Комуникация с клиенти", "Подновяване"],
  headline: [
    { value: "$800", label: "Стара цена, настояща клиентка на месец" },
    { value: "$1 600", label: "Текуща цена, нов клиент на месец" },
    { value: "$9 600", label: "Разлика в прихода на клиент за 12 платени месеца" },
  ],
  sections: [
    {
      label: "01 · Моето решение",
      title: "Пази доверието. Определяй цените със система.",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Отказвам старата цена",
              body: "Не бих дал остаряла цена на нов клиент.",
            },
            {
              title: "Разделям разговорите",
              body: "Обяснявам днешната цена на новия клиент, а с настоящата клиентка обсъждам насаме честен преглед на нейната.",
            },
          ],
        },
        {
          t: "p",
          text: "Цена от $800 намалява текущата с 50% и може да създаде неустойчив прецедент. Бих обяснил какво включват $1 600 и каква е стойността; ако бюджетът е $800, бих предложил по-малък обхват само ако има смисъл, а не произволна отстъпка заради препоръката.",
        },
      ],
    },
    {
      label: "02 · Какво бих казал",
      title: "Двама души, два разговора",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "На новия клиент",
              v: "„Благодаря, че се свързахте с мен. Това беше цената ми през 2023 г. Сега е $1 600 на месец. Нека ви покажа какво включва и да видим дали отговаря на целите ви.“",
            },
            {
              k: "На настоящата клиентка",
              v: "„Благодаря, че ме препоръчахте. Новите клиенти вече плащат $1 600 на месец, а вие сте на стара цена. Сегашното ни споразумение остава непроменено до подновяването, когато можем заедно да прегледаме обхвата и цената за следващия период.“",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Предотвратяване",
      title: "Как бих избегнал следващия ценови капан",
      blocks: [
        {
          t: "list",
          items: [
            "Публикувам текущата цена или диапазон в материалите за препоръки.",
            "Обяснявам старите цени, записвам обхвата и датите за подновяване и преглеждам цените периодично.",
            "Всяко увеличение следва условията на споразумението, сроковете за предизвестие и прозрачен преход.",
          ],
        },
        {
          t: "callout",
          label: "Принципът",
          text: "Когато нов клиент цитира старата ти цена, разговорите за цените са закъснели. Една честна седмица с неудобни разговори е по-добра от месеци скрито недоволство и разминати очаквания и от двете страни.",
        },
      ],
    },
  ],
  closingTitle: "Знаят ли настоящите ви клиенти реалните ви цени?",
  closing:
    "Държа цените ясни за новите клиенти и честни за настоящите, така че всяка препоръка да започва с правилното число.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision006 = { en: case006En, bg: case006Bg };

// Source: "Business Decisions — Case 007" (PDF). A simulated client situation, not a real client.

const case007En: StudyPage = {
  eyebrow: "Case 007 · Client Brand Strategy · Simulation",
  subtitle:
    "Miles manages a surf school's social media while publishing marketing advice on his own Instagram. His reels outperform the school's, and the owner asks who is really benefiting. How I would make the client the destination.",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed. Ratios are calculated from scenario figures; the single reported booking is anecdotal, not a conversion rate.",
  meta: [
    ["Situation", "Surf school · the marketer's own page outperforms the client's"],
    ["Skill", "Client brand strategy and channel attribution"],
    ["Format", "Two decisions, one ground rule, one script, a three-step fix"],
    ["Series", "Strategic Marketing · Client Management"],
  ],
  tags: ["Client brand", "Social media", "Content governance", "Funnel strategy", "Attribution"],
  headline: [
    { value: "13.3×", label: "Follower gap: 24,000 vs 1,800" },
    { value: "125×", label: "Reel view gap: 50,000 vs 400" },
    { value: "1", label: "Reported booking from Miles's reel" },
  ],
  sections: [
    {
      label: "01 · My decision",
      title: "Build their brand, not yours",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Separate personal reach from client value",
              body: "A large personal following is optional. In client work, it matters only when it produces measurable client outcomes.",
            },
            {
              title: "Make the client the primary destination",
              body: "I would rebuild the funnel around the school's account and keep behind-the-scenes insights secondary, on my own page.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Why the funnel is misaligned",
      title: "Marketers are watching. The school needs surfers.",
      blocks: [
        {
          t: "p",
          text: "Miles's marketing tips may attract other marketers, while the school needs prospective surfers. His reach can still generate bookings, so I would use cross-promotion to transfer relevant attention, not as a substitute for building the client's own audience.",
        },
        {
          t: "callout",
          label: "Ground rule",
          text: "I would share client work on a personal channel only with the client's explicit approval, and only after the client's own channels have published it first.",
        },
        {
          t: "quote",
          text: "“You're right to raise this. My content should help your business stand on its own. I'll shift the school's best stories to your account, use my reach to send relevant visitors to you, and report qualified inquiries and bookings from each channel.”",
        },
      ],
    },
    {
      label: "03 · How I would fix the funnel",
      title: "Re-anchor, bridge, measure",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Re-anchor core content",
              body: "Publish customer stories, beginner surf tips and lesson offers directly on the school's account.",
            },
            {
              title: "Bridge relevant traffic",
              body: "Use client-approved case studies, Collab posts and direct booking CTAs to transfer qualified attention.",
            },
            {
              title: "Measure channel attribution",
              body: "Track client profile visits, qualified inquiries, tagged booking links and confirmed bookings against a pre-change baseline.",
            },
          ],
        },
        {
          t: "callout",
          label: "The principle",
          text: "When people follow you rather than the client you are hired to grow, the funnel may be serving the wrong brand. Your role is to make the client's business the destination, not merely the subject of your success story.",
        },
      ],
    },
  ],
  closingTitle: "Need a marketer who grows your account, not just their own?",
  closing:
    "I publish on your channels first, ask before I share your work, and report the bookings each channel brings.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case007Bg: StudyPage = {
  eyebrow: "Казус 007 · Бранд стратегия за клиент · Симулация",
  subtitle:
    "Майлс управлява социалните мрежи на сърф училище и същевременно публикува маркетинг съвети в собствения си Instagram. Неговите reels се представят по-добре от тези на училището и собственикът пита кой всъщност печели. Как бих направил клиента крайната дестинация.",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати. Съотношенията са изчислени от числата в казуса; единственото съобщено записване е отделен случай, а не процент на конверсия.",
  meta: [
    ["Ситуация", "Сърф училище · профилът на маркетолога изпреварва този на клиента"],
    ["Умение", "Бранд стратегия за клиент и проследяване по канали"],
    ["Формат", "Две решения, едно основно правило, една реплика, план в три стъпки"],
    ["Поредица", "Strategic Marketing · работа с клиенти"],
  ],
  tags: [
    "Бранд на клиента",
    "Социални мрежи",
    "Правила за съдържанието",
    "Стратегия на фунията",
    "Проследяване по канали",
  ],
  headline: [
    { value: "13,3×", label: "Разлика в последователите: 24 000 срещу 1 800" },
    { value: "125×", label: "Разлика в гледанията на reels: 50 000 срещу 400" },
    { value: "1", label: "Съобщено записване от reel на Майлс" },
  ],
  sections: [
    {
      label: "01 · Моето решение",
      title: "Изграждай техния бранд, не своя",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Разделям личния обхват от ползата за клиента",
              body: "Голямата лична аудитория не е задължителна. В работата с клиенти тя има значение само когато носи измерими резултати за клиента.",
            },
            {
              title: "Правя клиента основната дестинация",
              body: "Бих изградил фунията наново около профила на училището, а съдържанието зад кулисите остава на заден план, на моята страница.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Защо фунията е изместена",
      title: "Гледат маркетолози. Училището има нужда от сърфисти.",
      blocks: [
        {
          t: "p",
          text: "Маркетинг съветите на Майлс вероятно привличат други маркетолози, а училището има нужда от бъдещи сърфисти. Обхватът му все пак може да носи записвания, затова бих използвал кръстосано популяризиране, за да насоча подходящото внимание, а не като заместител на собствената аудитория на клиента.",
        },
        {
          t: "callout",
          label: "Основно правило",
          text: "Бих споделял работа за клиент в личен канал само с изричното му одобрение и само след като тя е публикувана първо в неговите канали.",
        },
        {
          t: "quote",
          text: "„Прави сте да повдигнете въпроса. Моето съдържание трябва да помага на бизнеса ви да стои на собствените си крака. Ще преместя най-добрите истории на училището във вашия профил, ще използвам обхвата си, за да ви пращам подходящи посетители, и ще отчитам качествените запитвания и записвания от всеки канал.“",
        },
      ],
    },
    {
      label: "03 · Как бих поправил фунията",
      title: "Премести, свържи, измери",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Връщам основното съдържание при клиента",
              body: "Истории на клиенти, съвети за начинаещи и оферти за уроци директно в профила на училището.",
            },
            {
              title: "Насочвам подходящия трафик",
              body: "Одобрени от клиента казуси, съвместни публикации (Collab) и директни призиви за записване.",
            },
            {
              title: "Измервам по канали",
              body: "Посещения на профила, качествени запитвания, маркирани линкове и потвърдени записвания спрямо базата отпреди промяната.",
            },
          ],
        },
        {
          t: "callout",
          label: "Принципът",
          text: "Когато хората следват теб, а не клиента, когото си нает да развиваш, фунията може би работи за грешния бранд. Ролята ти е да направиш бизнеса на клиента дестинацията, а не само тема на твоята история за успех.",
        },
      ],
    },
  ],
  closingTitle: "Търсите маркетолог, който развива вашия профил, а не само своя?",
  closing:
    "Публикувам първо във вашите канали, питам, преди да споделя работата ви, и отчитам записванията от всеки канал.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision007 = { en: case007En, bg: case007Bg };

// Source: "Business Decisions — Case 008" (PDF). A simulated client situation, not a real client.

const case008En: StudyPage = {
  eyebrow: "Case 008 · Audience Strategy & Sales · Simulation",
  subtitle:
    "Sol runs advertising for a hot air balloon tour company. The owner wants couples celebrating anniversaries, but Sol promotes a 10/10 review describing a terrifying, adrenaline-filled flight. The ad earns strong engagement and attracts a different audience.",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed. The -20%, +35% and 50% figures come from the scenario; every index value in the model rests on my stated assumptions.",
  meta: [
    ["Situation", "Balloon tours · an engaging ad brings the wrong buyers"],
    ["Skill", "Audience fit, unit economics and sales discovery"],
    ["Format", "Three decisions, a sensitivity model, a split-test rule, a testimonial audit"],
    ["Series", "Strategic Marketing · Client Management"],
  ],
  tags: ["Audience strategy", "Testimonials", "Unit economics", "Sales discovery", "Brand risk"],
  headline: [
    { value: "-20%", label: "Couple bookings vs. the previous level" },
    { value: "+35%", label: "Solo bookings from thrill-seekers" },
    { value: "50%", label: "Solo spend relative to couples, with no champagne package" },
  ],
  sections: [
    {
      label: "01 · My decisions",
      title: "The loudest review isn't the right one",
      blocks: [
        {
          t: "p",
          text: "The ad won attention from the wrong buyer. It is a targeting error that looks like a creative success.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Don't promote the high-engagement review",
              body: "Emotional intensity is not evidence of audience fit. Engagement shows that people reacted, not that the right people booked.",
            },
            {
              title: "Replace it with authentic proof from couples",
              body: "Calm sunsets and memorable anniversaries show the outcome the target buyer wants to purchase.",
            },
            {
              title: "Open the pitch with questions",
              body: "I would ask about current challenges before presenting packages, discounts or comparisons. An offer made before diagnosis is a guess.",
            },
          ],
        },
        {
          t: "quote",
          text: "“Before we change the offer, let's define which customer you want and what a successful booking is worth. I'll align our message and proof with that customer, then measure whether the campaign generates the right bookings.”",
        },
      ],
    },
    {
      label: "02 · Unit economics",
      title: "When more bookings earn less",
      blocks: [
        {
          t: "p",
          text: "The scenario does not give the starting mix, so this is an illustrative model in index units, not actual results. I assume a couple contributes 90 per booking and a solo flyer 30, after 20 units of cost to acquire and serve each booking.",
        },
        {
          t: "table",
          head: ["Scenario (50/50 start)", "Total bookings", "Booking value", "Contribution"],
          rows: [
            ["Baseline", "100", "8,000", "6,000"],
            ["Ad-skewed", "107.5 (+7.5%)", "7,775 (-2.8%)", "5,625 (-6.3%)"],
            ["Realigned (assumed target)", "105 (+5.0%)", "8,550 (+6.9%)", "6,450 (+7.5%)"],
          ],
        },
        {
          t: "callout",
          label: "What the model tells us",
          text: "If couples were between about 37% and 64% of bookings, total bookings rise while contribution falls. Below 37%, the ad pays off in the model, and the case against it rests on strategy and brand risk. The first number I would request is the baseline mix.",
        },
      ],
    },
    {
      label: "03 · Risk and testing",
      title: "Pause the ad, then test solo demand separately",
      blocks: [
        {
          t: "p",
          text: "Promoting “terrifying” could be quoted back at the company after an incident or complaint. I would pause the ad, have operations review the flight and contact the reviewer, and run a solo track only if all four conditions are true.",
        },
        {
          t: "flow",
          items: [
            { title: "Goal", body: "The owner actively wants solo customers." },
            {
              title: "Safety",
              body: "The original concern is reviewed and closed. Copy says “adventure”, never “terrifying”.",
            },
            {
              title: "Separation",
              body: "It has its own campaign, budget, audience and landing page.",
            },
            {
              title: "Economics",
              body: "Contribution per seat at least matches couples, or the flights fill seats that would otherwise stay empty.",
            },
          ],
        },
        {
          t: "callout",
          label: "The principle",
          text: "A testimonial is a targeting signal. Show evidence that reflects the outcome your ideal customer wants, and diagnose the customer's problem before prescribing a solution.",
        },
        {
          t: "p",
          text: "The PDF adds the sales objection playbook, the discovery questions, the KPI definitions with attribution caveats, and a 5-point testimonial audit you can apply to your own homepage.",
        },
      ],
    },
  ],
  closingTitle: "Does your best review speak to your best customer?",
  closing:
    "I match the proof to the buyer you want, and judge the campaign on the right bookings, not on likes.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case008Bg: StudyPage = {
  eyebrow: "Казус 008 · Стратегия за аудиторията и продажби · Симулация",
  subtitle:
    "Сол управлява рекламата на компания за полети с балон. Собственикът иска двойки, които празнуват годишнина, но Сол рекламира отзив 10/10 за ужасяващ полет, пълен с адреналин. Рекламата събира много реакции и привлича друга аудитория.",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати. Числата -20%, +35% и 50% са от казуса; всички индексни стойности в модела се основават на посочените от мен допускания.",
  meta: [
    ["Ситуация", "Полети с балон · реклама с много реакции води грешните купувачи"],
    ["Умение", "Съответствие с аудиторията, икономика на резервацията и въпроси преди продажба"],
    ["Формат", "Три решения, модел на чувствителност, правило за тест, одит на отзиви"],
    ["Поредица", "Strategic Marketing · работа с клиенти"],
  ],
  tags: [
    "Стратегия за аудиторията",
    "Отзиви",
    "Икономика на резервацията",
    "Въпроси преди продажба",
    "Риск за бранда",
  ],
  headline: [
    { value: "-20%", label: "Резервации от двойки спрямо предишното ниво" },
    { value: "+35%", label: "Индивидуални резервации от търсачи на адреналин" },
    { value: "50%", label: "Разход на индивидуален клиент спрямо двойка, без пакета с шампанско" },
  ],
  sections: [
    {
      label: "01 · Моите решения",
      title: "Най-шумният отзив не е правилният",
      blocks: [
        {
          t: "p",
          text: "Рекламата спечели вниманието на грешния купувач. Това е грешка в таргетирането, която изглежда като творчески успех.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Не рекламирам отзива с най-много реакции",
              body: "Силната емоция не доказва, че посланието е за правилната аудитория. Реакциите показват, че хората са се развълнували, а не че са резервирали правилните хора.",
            },
            {
              title: "Заменям го с истински отзиви от двойки",
              body: "Спокойни залези и запомнящи се годишнини показват резултата, който желаният клиент иска да купи.",
            },
            {
              title: "Започвам разговора с въпроси",
              body: "Бих попитал за текущите трудности, преди да представя пакети, отстъпки или сравнения. Оферта без диагноза е предположение.",
            },
          ],
        },
        {
          t: "quote",
          text: "„Преди да променим офертата, нека определим кой клиент искате и колко струва една успешна резервация. Ще съобразя посланието и отзивите с този клиент, а после ще измеря дали кампанията носи правилните резервации.“",
        },
      ],
    },
    {
      label: "02 · Икономика на резервацията",
      title: "Когато повече резервации носят по-малко",
      blocks: [
        {
          t: "p",
          text: "Казусът не посочва началното съотношение, затова това е примерен модел в индексни единици, а не реални резултати. Допускам, че двойка носи принос 90 на резервация, а индивидуален клиент 30, след 20 единици разход за привличане и обслужване на всяка резервация.",
        },
        {
          t: "table",
          head: ["Сценарий (начало 50/50)", "Общо резервации", "Стойност", "Принос"],
          rows: [
            ["Начално ниво", "100", "8 000", "6 000"],
            ["Изместен от рекламата", "107,5 (+7,5%)", "7 775 (-2,8%)", "5 625 (-6,3%)"],
            ["Пренасочен (допусната цел)", "105 (+5,0%)", "8 550 (+6,9%)", "6 450 (+7,5%)"],
          ],
        },
        {
          t: "callout",
          label: "Какво показва моделът",
          text: "Ако двойките са между около 37% и 64% от резервациите, общият брой расте, а приносът пада. Под 37% рекламата се изплаща в модела и аргументите срещу нея са стратегията и рискът за бранда. Първото число, което бих поискал, е началното съотношение.",
        },
      ],
    },
    {
      label: "03 · Риск и тестване",
      title: "Спирам рекламата и тествам индивидуалното търсене отделно",
      blocks: [
        {
          t: "p",
          text: "Реклама с думата „ужасяващ“ може да бъде цитирана срещу компанията след инцидент или оплакване. Бих спрял рекламата, бих поискал екипът да провери полета и да се свърже с автора на отзива и бих пуснал отделна кампания за индивидуални клиенти само ако са изпълнени и четирите условия.",
        },
        {
          t: "flow",
          items: [
            { title: "Цел", body: "Собственикът наистина иска индивидуални клиенти." },
            {
              title: "Безопасност",
              body: "Първоначалният сигнал е проверен и приключен. Текстът казва „приключение“, никога „ужасяващо“.",
            },
            {
              title: "Разделяне",
              body: "Има собствена кампания, бюджет, аудитория и целева страница.",
            },
            {
              title: "Икономика",
              body: "Приносът на място е поне колкото при двойките или полетите запълват места, които иначе биха останали празни.",
            },
          ],
        },
        {
          t: "callout",
          label: "Принципът",
          text: "Отзивът е сигнал за таргетиране. Покажи доказателство за резултата, който идеалният ти клиент иска, и диагностицирай проблема му, преди да предложиш решение.",
        },
        {
          t: "p",
          text: "PDF-ът добавя отговори на възражения, въпроси за първия разговор, дефиниции на показателите с уговорки за атрибуцията и одит на отзиви в 5 точки, който можеш да приложиш към собствената си начална страница.",
        },
      ],
    },
  ],
  closingTitle: "Говори ли най-добрият ви отзив на най-добрия ви клиент?",
  closing:
    "Съобразявам доказателствата с купувача, когото искате, и оценявам кампанията по правилните резервации, а не по харесванията.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision008 = { en: case008En, bg: case008Bg };

// Source: "Strategic Marketing — Case 009" (PDF). A simulated client situation, not a real client.
// Case facts: 60%, 12%, 340 leads, three months. The unit economics are illustrative.

const case009En: StudyPage = {
  eyebrow: "Case 009 · Client Data & Lead Strategy · Simulation",
  subtitle:
    "Felix runs marketing for a private investigation firm. The owner says they close 60% of their leads and just need more volume, so Felix builds a broad-reach lead machine. Three months and 340 leads later, the CRM shows the real close rate: 12%.",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed. The 60%, 12%, 340 leads and three months come from the scenario; the unit economics are illustrative and rest on my own assumptions.",
  meta: [
    ["Situation", "Investigation firm · a strategy built on a number nobody checked"],
    ["Skill", "Data verification, lead qualification and unit economics"],
    ["Format", "Two decisions, a unit economics model, a 90-day plan, a 5-point data check"],
    ["Series", "Strategic Marketing · Marketing & Client Management"],
  ],
  tags: ["Client data", "Lead qualification", "Unit economics", "CRM", "Client communication"],
  headline: [
    { value: "60%", label: "Claimed close rate, stated on the sales call" },
    { value: "12%", label: "Real close rate, found in the CRM after three months" },
    { value: "340", label: "Leads delivered through high volume and broad reach" },
  ],
  sections: [
    {
      label: "01 · My decisions",
      title: "The 60% that was really 12%",
      blocks: [
        {
          t: "p",
          text: "Felix solved a volume problem the client did not have. A 60% close rate says “send more leads”. A 12% rate says “find out why 88% do not buy”.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Confront the owner about the number",
              body: "Every decision for three months was built on it. Adjusting quietly protects the mood, but the next campaign would be judged against 60% too.",
            },
            {
              title: "Get into the CRM before building anything",
              body: "With the next client, access comes first. A 20-lead test gives only a rough answer, and a results disclaimer may protect the contract, but not the strategy.",
            },
          ],
        },
        {
          t: "quote",
          text: "“We planned around a 60% close rate. The CRM shows 12%. How was the 60% calculated? I should have checked that before I built the campaign. I didn't, and that's on me.”",
        },
      ],
    },
    {
      label: "02 · Unit economics",
      title: "When fewer, dearer leads win",
      blocks: [
        {
          t: "p",
          text: "At 60%, 340 leads would mean 204 expected clients. At 12%, they mean about 41. The model below is illustrative: €750 gross profit per client, €20 per broad lead, €40 per qualified-campaign lead and 30 minutes of sales time per lead at €30 an hour.",
        },
        {
          t: "table",
          head: ["Scenario", "Leads", "Close rate", "Acquisition cost", "Left after acquisition"],
          rows: [
            ["Broad today", "340", "12%", "€11,900", "€18,700"],
            ["50% more volume", "510", "12%", "€17,850", "€28,050"],
            ["Qualified, on target", "170", "30%", "€9,350", "€28,900"],
            ["Qualified, weak filter or slow reply", "170", "20%", "€9,350", "€16,150"],
          ],
        },
        {
          t: "callout",
          label: "The thresholds that decide it",
          text: "Below a 22% close rate, the qualified plan earns less than today's broad campaign. Above 29.3%, it beats even the 510-lead plan. Between the two, it improves on today, but volume would earn more if the team could handle it.",
        },
      ],
    },
    {
      label: "03 · The rebuild",
      title: "30 days to rebuild, 90 days to prove it",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Days 1–5 · One number",
              body: "Pause broad targeting and match CRM wins to invoices, by source and case type.",
            },
            {
              title: "Days 6–15 · Requalify",
              body: "Review won and lost enquiries, then rebuild the ads, page and form with screening questions.",
            },
            {
              title: "Days 16–30 · Relaunch",
              body: "Run a limited budget. Gate: 70% of leads qualify, with a first reply within one business hour.",
            },
            {
              title: "Day 60 · Consultations",
              body: "Gate: 50% of leads reach a consultation.",
            },
            {
              title: "Day 90 · Verdict",
              body: "Scale above 29.3%, improve between 22% and 29.3%, stop below 22%.",
            },
          ],
        },
        {
          t: "callout",
          label: "The principle",
          text: "Verify before you build. Treat a number from a sales call as a hypothesis until the CRM confirms it.",
        },
        {
          t: "p",
          text: "The PDF adds replies to the owner's objections, the stress test, screening questions, KPI definitions, rules for ending the contract, notes on handling the CRM export under GDPR, and a 5-point client data check. General guidance, not legal advice.",
        },
      ],
    },
  ],
  closingTitle: "Have you verified your client's close rate yourself?",
  closing:
    "I check the numbers in the CRM before I build the campaign, and set volume only once the close rate is proven.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case009Bg: StudyPage = {
  eyebrow: "Казус 009 · Данни от клиента и стратегия за запитвания · Симулация",
  subtitle:
    "Феликс води маркетинга на частна детективска агенция. Собственикът твърди, че 60% от запитванията стават клиенти и им трябва само повече обем, затова Феликс изгражда кампания с широк обхват. Три месеца и 340 запитвания по-късно CRM системата показва реалния процент: 12%.",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати. Числата 60%, 12%, 340 запитвания и три месеца са от казуса; икономическият модел е примерен и се основава на моите допускания.",
  meta: [
    ["Ситуация", "Детективска агенция · стратегия върху число, което никой не е проверил"],
    ["Умение", "Проверка на данни, квалифициране на запитвания и икономика на единица"],
    ["Формат", "Две решения, икономически модел, 90-дневен план, проверка на данните в 5 точки"],
    ["Поредица", "Strategic Marketing · маркетинг и работа с клиенти"],
  ],
  tags: [
    "Данни от клиента",
    "Квалифициране на запитвания",
    "Икономика на единица",
    "CRM",
    "Комуникация с клиенти",
  ],
  headline: [
    { value: "60%", label: "Твърдян процент сключени сделки, казан в разговора за продажба" },
    { value: "12%", label: "Реален процент, открит в CRM след три месеца" },
    { value: "340", label: "Доставени запитвания с голям обем и широк обхват" },
  ],
  sections: [
    {
      label: "01 · Моите решения",
      title: "Онези 60%, които всъщност бяха 12%",
      blocks: [
        {
          t: "p",
          text: "Феликс реши проблем с обема, какъвто клиентът нямаше. 60% сключени сделки казват „прати още запитвания“. 12% казват „разбери защо 88% не купуват“.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Повдигам въпроса за числото пред собственика",
              body: "Всяко решение за три месеца стъпва на него. Тихата корекция пази настроението, но и следващата кампания ще се мери спрямо 60%.",
            },
            {
              title: "Влизам в CRM, преди да изграждам каквото и да е",
              body: "При следващия клиент достъпът е първата стъпка. Тест с 20 запитвания дава само груб отговор, а уговорка, че резултатите не са гарантирани, може да пази договора, но не и стратегията.",
            },
          ],
        },
        {
          t: "quote",
          text: "„Планирахме при 60% сключени сделки. CRM показва 12%. Как бяха изчислени тези 60%? Трябваше да го проверя, преди да изградя кампанията. Не го направих и това е моя грешка.“",
        },
      ],
    },
    {
      label: "02 · Икономика на единица",
      title: "Когато по-малко и по-скъпи запитвания печелят",
      blocks: [
        {
          t: "p",
          text: "При 60% от 340 запитвания се очакват 204 клиенти. При 12% са около 41. Моделът по-долу е примерен: €750 брутна печалба на клиент, €20 за запитване от широката кампания, €40 за запитване от квалифицираната и 30 минути работа по продажбата на запитване при €30 на час.",
        },
        {
          t: "table",
          head: [
            "Сценарий",
            "Запитвания",
            "Сключени сделки",
            "Разход за привличане",
            "Остава след привличане",
          ],
          rows: [
            ["Широка кампания днес", "340", "12%", "€11 900", "€18 700"],
            ["50% повече обем", "510", "12%", "€17 850", "€28 050"],
            ["Квалифицирана, по план", "170", "30%", "€9 350", "€28 900"],
            ["Квалифицирана, слаб филтър или бавен отговор", "170", "20%", "€9 350", "€16 150"],
          ],
        },
        {
          t: "callout",
          label: "Праговете, които решават",
          text: "Под 22% сключени сделки квалифицираният план печели по-малко от днешната широка кампания. Над 29,3% изпреварва дори плана с 510 запитвания. Между двете е по-добър от днешното положение, но обемът би донесъл повече, ако екипът може да го поеме.",
        },
      ],
    },
    {
      label: "03 · Новият план",
      title: "30 дни за промяната, 90 дни за доказателството",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Дни 1–5 · Едно число",
              body: "Спирам широкото таргетиране и сверявам спечелените сделки в CRM с фактурите, по източник и вид случай.",
            },
            {
              title: "Дни 6–15 · Нов филтър",
              body: "Преглеждам спечелените и загубените запитвания и преработвам рекламите, страницата и формата с въпроси за подбор.",
            },
            {
              title: "Дни 16–30 · Нов старт",
              body: "Пускам с ограничен бюджет. Праг: 70% от запитванията са квалифицирани, а първият отговор идва до един работен час.",
            },
            {
              title: "Ден 60 · Консултации",
              body: "Праг: 50% от запитванията стигат до консултация.",
            },
            {
              title: "Ден 90 · Решение",
              body: "Над 29,3% увеличавам бюджета, между 22% и 29,3% подобрявам, под 22% спирам.",
            },
          ],
        },
        {
          t: "callout",
          label: "Принципът",
          text: "Провери, преди да градиш. Число от разговор за продажба е хипотеза, докато CRM не го потвърди.",
        },
        {
          t: "p",
          text: "PDF-ът добавя отговори на възраженията на собственика, стрес тест, въпроси за подбор, дефиниции на показателите, правила за прекратяване на договора, бележки за работа с данните от CRM според GDPR и проверка на данните в 5 точки. Това са общи насоки, а не правен съвет.",
        },
      ],
    },
  ],
  closingTitle: "Проверихте ли сами какъв процент от запитванията стават клиенти?",
  closing:
    "Проверявам числата в CRM, преди да изградя кампанията, и определям обема чак когато процентът сключени сделки е доказан.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision009 = { en: case009En, bg: case009Bg };

// Source: "Strategic Marketing — Case 010" (PDF). A simulated client situation, not a real client.
// Case facts: 200K followers, 4,000 comments, +180% weekly orders. The unit economics are assumed figures.

const case010En: StudyPage = {
  eyebrow: "Case 010 · Reputation & Audience Intelligence · Simulation",
  subtitle:
    "Hugo runs ads for a ghost kitchen selling loaded mac and cheese bowls. A playful ad using guilt and diet-related language draws criticism from a wellness influencer, while weekly orders climb. Should the owner pull the ad or apologize?",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed. The follower, comment and order figures come from the scenario; the unit economics are assumed and the thresholds are proposed starting points, not benchmarks.",
  meta: [
    ["Situation", "Ghost kitchen · a playful ad under public criticism"],
    ["Skill", "Reputation management, audience analysis and unit economics"],
    ["Format", "Two decisions, a pinned reply, a scale/hold/stop table, an A/B test plan"],
    ["Series", "Strategic Marketing · Marketing & Client Management"],
  ],
  tags: ["Reputation", "Audience analysis", "Crisis response", "Unit economics", "A/B testing"],
  headline: [
    { value: "200K", label: "Influencer followers: the maximum audience, not the reach" },
    { value: "4,000", label: "Angry comments, which are not 4,000 unique people" },
    { value: "+180%", label: "Weekly orders vs. baseline; the ad's share is unproven" },
  ],
  sections: [
    {
      label: "01 · My decisions",
      title: "Keep the ad live. Clarify, don't apologize. Don't scale yet.",
      blocks: [
        {
          t: "p",
          text: "The anger comes from people who have not ordered, while orders and reviews are up. That supports keeping the ad on at its current budget. It does not prove the ad is profitable or harmless.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Pull the campaign? Not yet",
              body: "Freeze the budget, pin a clarification, and sort commenters into customers, prospects and outsiders. Log every credible harm concern.",
            },
            {
              title: "Apologize? Not now, but no silence either",
              body: "An apology would admit a harm not yet established. Food-guilt language can still hurt people with a history of disordered eating, so if the harm limit is hit, the ad is paused and the line retired the same day, and an apology for the wording follows within one working day.",
            },
          ],
        },
        {
          t: "quote",
          text: "“This ad is about loving mac and cheese, not about anyone's body or diet. We're reading your feedback on the wording. If food guilt is a hard subject for you, message us. A person will reply.”",
        },
      ],
    },
    {
      label: "02 · Unit economics",
      title: "More orders can still lose money",
      blocks: [
        {
          t: "table",
          head: ["Per order, assumed figures", "Amount"],
          rows: [
            ["Net order value ($20.00 menu price − $4.00 promo)", "$16.00"],
            ["App commission (25% of net order value)", "−$4.00"],
            ["Food and packaging", "−$6.00"],
            ["Refund allowance", "−$0.50"],
            ["Margin before ad cost", "$5.50"],
            ["Ad cost per new order (CAC)", "−$7.00"],
            ["Contribution per order", "−$1.50"],
          ],
        },
        {
          t: "p",
          text: "In this example the ad must win an order for less than $5.50. At $7.00, every extra order adds to the loss unless customers come back at full price.",
        },
      ],
    },
    {
      label: "03 · Guardrails",
      title: "Scale, hold or stop",
      blocks: [
        {
          t: "table",
          head: ["Signal", "Scale: all must be true", "Hold: any one", "Stop: any one"],
          rows: [
            [
              "Contribution per order",
              "10% or more of net order value",
              "Below 10%",
              "Below zero 3 days in a row",
            ],
            ["Refund rate, 7-day", "Up to 1.2× baseline", "Above 1.2×", "Above 2×"],
            [
              "App rating, verified orders",
              "Down less than 0.1",
              "Down 0.1 or more, or a wave of reviews with no order",
              "Down more than 0.3",
            ],
            [
              "Repeat rate vs. pre-ad customers",
              "90% or more at D14, rechecked at D30",
              "Below 90% at D14 or D30",
              "Below 75% at D30",
            ],
            [
              "Credible harm concerns",
              "None open",
              "1–2 people in 7 days",
              "3 or more people in 7 days, or one eating-disorder specialist",
            ],
            [
              "Ad platform status",
              "No flags",
              "Under review or delivery limited",
              "Ad rejected, or account warned or restricted",
            ],
          ],
        },
        {
          t: "p",
          text: "Stop beats Hold; Hold beats Scale. The next step is an A/B test of the guilt line against an equally playful flavor line, then a two-week zone holdout to see whether the ad really lifts orders. The PDF has the full setup and sample-size limits.",
        },
        {
          t: "callout",
          label: "The principle",
          text: "Separate public outrage from customer evidence, but take credible harm seriously. If the harm limit is hit, retire the line, even if it sells.",
        },
      ],
    },
  ],
  closingTitle: "Do you know who is behind the angry comments?",
  closing:
    "I check whether the critics are customers, whether the business is hurt and whether anyone is harmed before I recommend pulling, keeping or scaling an ad.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case010Bg: StudyPage = {
  eyebrow: "Казус 010 · Репутация и анализ на аудиторията · Симулация",
  subtitle:
    "Хюго води рекламите на кухня само за доставки, която продава купи с мак енд чийз. Закачлива реклама с намеци за вина и диети предизвиква критика от уелнес инфлуенсър, а седмичните поръчки растат. Да спре ли собственикът рекламата, или да се извини?",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати. Числата за последователите, коментарите и поръчките са от казуса; икономическият модел е с допуснати стойности, а праговете са предложени начални стойности, а не пазарни норми.",
  meta: [
    ["Ситуация", "Кухня само за доставки · закачлива реклама под публична критика"],
    ["Умение", "Управление на репутацията, анализ на аудиторията и икономика на единица"],
    ["Формат", "Две решения, закачен отговор, таблица за мащабиране или спиране, план за A/B тест"],
    ["Поредица", "Strategic Marketing · маркетинг и работа с клиенти"],
  ],
  tags: [
    "Репутация",
    "Анализ на аудиторията",
    "Реакция при криза",
    "Икономика на единица",
    "A/B тестове",
  ],
  headline: [
    { value: "200K", label: "Последователи на инфлуенсъра: максимална аудитория, а не обхват" },
    { value: "4 000", label: "Гневни коментара, което не значи 4 000 различни души" },
    { value: "+180%", label: "Седмични поръчки спрямо базата; делът на рекламата не е доказан" },
  ],
  sections: [
    {
      label: "01 · Моите решения",
      title: "Рекламата остава. Пояснявам, без да се извинявам. Още не увеличавам бюджета.",
      blocks: [
        {
          t: "p",
          text: "Гневът идва от хора, които не са поръчвали, а поръчките и добрите отзиви растат. Това е довод рекламата да продължи със сегашния бюджет. Не доказва, че е печеливша или безвредна.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Да спрем кампанията? Още не",
              body: "Замразявам бюджета, закачам пояснение и разделям коментиращите на клиенти, потенциални клиенти и външни хора. Записвам всеки основателен сигнал за вреда.",
            },
            {
              title: "Да се извиним? Не сега, но и без мълчание",
              body: "Извинението би признало вреда, която още не е установена. Езикът за вина от храната все пак може да нарани хора с хранителни разстройства в миналото. Затова при достигнат праг за вреда рекламата спира и репликата отпада още същия ден, а до един работен ден следва извинение за формулировката.",
            },
          ],
        },
        {
          t: "quote",
          text: "„Тази реклама е за любовта към мак енд чийз, а не за нечие тяло или диета. Четем мненията ви за формулировката. Ако вината от храната е трудна тема за вас, пишете ни. Ще ви отговори човек.“",
        },
      ],
    },
    {
      label: "02 · Икономика на единица",
      title: "Повече поръчки пак могат да носят загуба",
      blocks: [
        {
          t: "table",
          head: ["На поръчка, допуснати стойности", "Сума"],
          rows: [
            ["Нетна стойност ($20,00 по меню − $4,00 промоция)", "$16,00"],
            ["Комисиона на приложението (25% от нетната стойност)", "−$4,00"],
            ["Храна и опаковка", "−$6,00"],
            ["Резерв за възстановени суми", "−$0,50"],
            ["Марж преди рекламата", "$5,50"],
            ["Разход за реклама на нова поръчка (CAC)", "−$7,00"],
            ["Принос на поръчка", "−$1,50"],
          ],
        },
        {
          t: "p",
          text: "В този пример рекламата трябва да печели поръчка за под $5,50. При $7,00 всяка допълнителна поръчка увеличава загубата, освен ако клиентите не се върнат на пълна цена.",
        },
      ],
    },
    {
      label: "03 · Предпазни прагове",
      title: "Увеличи, задръж или спри",
      blocks: [
        {
          t: "table",
          head: ["Сигнал", "Увеличи: всички условия", "Задръж: поне едно", "Спри: поне едно"],
          rows: [
            [
              "Принос на поръчка",
              "10% или повече от нетната стойност",
              "Под 10%",
              "Под нулата 3 поредни дни",
            ],
            ["Възстановени суми, 7 дни", "До 1,2× базата", "Над 1,2×", "Над 2×"],
            [
              "Оценка в приложението, реални поръчки",
              "Спад под 0,1",
              "Спад 0,1 или повече, или вълна от отзиви без поръчка",
              "Спад над 0,3",
            ],
            [
              "Повторни поръчки спрямо клиентите преди рекламата",
              "90% или повече на ден 14, с проверка на ден 30",
              "Под 90% на ден 14 или 30",
              "Под 75% на ден 30",
            ],
            [
              "Основателни сигнали за вреда",
              "Няма отворени",
              "1–2 души за 7 дни",
              "3 или повече души за 7 дни или един специалист по хранителни разстройства",
            ],
            [
              "Статус в рекламната платформа",
              "Без забележки",
              "В преглед или с ограничено показване",
              "Отхвърлена реклама, предупреден или ограничен акаунт",
            ],
          ],
        },
        {
          t: "p",
          text: "„Спри“ има предимство пред „Задръж“, а „Задръж“ пред „Увеличи“. Следва A/B тест на репликата за вината срещу също толкова закачлива реплика за вкуса, а после двуседмична пауза на рекламата в една зона, за да се види дали тя наистина вдига поръчките. В PDF-а са пълната настройка и ограниченията на извадката.",
        },
        {
          t: "callout",
          label: "Принципът",
          text: "Отдели публичното възмущение от данните за клиентите, но приемай сериозно основателните сигнали за вреда. Ако прагът за вреда е достигнат, махни репликата, дори да продава.",
        },
      ],
    },
  ],
  closingTitle: "Знаете ли кой стои зад гневните коментари?",
  closing:
    "Проверявам дали критиците са клиенти, дали бизнесът губи и дали някой е наранен, преди да препоръчам спиране, запазване или увеличаване на рекламата.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision010 = { en: case010En, bg: case010Bg };

// Source: "Strategic Marketing — Case 011" (PDF). A simulated client situation, not a real client.
// Case facts: 8 months on Meta, 2,000 visitors, $9 per trial, 4x retargeting. All other figures are assumed or proposed.

const case011En: StudyPage = {
  eyebrow: "Case 011 · Platform Dependency & Resilience · Simulation",
  subtitle:
    "Wade has run Meta ads for a fencing academy for eight months, with no second acquisition channel. Meta flags the fencing sword imagery as weapons promotion and permanently disables the account. Two appeals fail. What comes first, and what has to change?",
  status:
    "Simulation: a realistic client scenario used to show my reasoning. It is not a real client, and no results are claimed. The visitor, trial cost and retargeting figures come from the scenario; the rest of the unit economics is assumed, and the gates and thresholds are proposed targets, not benchmarks.",
  meta: [
    ["Situation", "Fencing academy · only ad account permanently disabled"],
    ["Skill", "Channel strategy, risk planning and unit economics"],
    ["Format", "Two decisions, a 60-day recovery playbook, a scale/hold/stop table"],
    ["Series", "Strategic Marketing · Case-based learning"],
  ],
  tags: ["Platform risk", "Channel mix", "Google Search", "CRM", "Unit economics"],
  headline: [
    { value: "2,000", label: "Website visitors: anonymous, so not a contact list" },
    { value: "$9", label: "Per trial class, from lookalike campaigns" },
    { value: "4x", label: "Retargeting conversion; baseline not given, so not proof of lift" },
  ],
  sections: [
    {
      label: "01 · My decisions",
      title: "Rescue the pipeline first. Then rebuild it on more than one channel.",
      blocks: [
        {
          t: "p",
          text: "Search and partnerships need time to ramp, and the academy is losing enrollments now. I would start with the people who already know it, and I would not open another Meta account to get around the ban.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Root cause: a single point of failure",
              body: "All acquisition depended on Meta, with no backup. The flagged imagery was the trigger, not the underlying weakness.",
            },
            {
              title: "Recovery: diversify and preserve data",
              body: "Launch Google Search and email, and keep permitted exports in a CRM the academy owns.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Recovery playbook",
      title: "Fastest source first",
      blocks: [
        {
          t: "table",
          head: ["When", "What Wade does", "Gate"],
          rows: [
            [
              "0–72 hours: rescue",
              "Contact upcoming trials, recent no-shows, attendees who never joined, then unanswered enquiries. Ask parents for a referral and two schools or clubs for a joint trial day.",
              "First qualified trial booked without Meta",
            ],
            [
              "Days 4–14: restart",
              "Google Search on high-intent local terms, with garden-fence searches blocked from day one. Track each booking by source through to membership.",
              "50% of normal weekly qualified trials",
            ],
            [
              "Days 15–60: rebuild",
              "Local SEO pages, a steady flow of parent reviews and repeat school days. Test one visual channel with adapted creative.",
              "100% of normal, with no channel above 60%",
            ],
          ],
        },
        {
          t: "p",
          text: "Normal is the average number of weekly qualified trials in the 8 weeks before the lock. Call first; email or text only where consent covers it.",
        },
      ],
    },
    {
      label: "03 · Unit economics",
      title: "A $9 trial is not a $9 member",
      blocks: [
        {
          t: "table",
          head: ["Per 100 booked trials, illustrative", "Meta", "Search"],
          rows: [
            ["Cost per booked trial", "$9", "$35"],
            ["Show-up rate", "50%", "75%"],
            ["Attendees who join", "20%", "35%"],
            ["New members", "10.0", "26.3"],
            ["Ads + coaching cost", "$1,650", "$4,625"],
            ["Full cost per member (CAC)", "$165", "$176"],
            ["Net contribution", "$4,110", "$10,495"],
          ],
        },
        {
          t: "p",
          text: "Search costs almost four times more per booking here, yet a new member costs about the same, and both fit under the $192 limit. The cushion is thin: if only 25% of Search attendees join, a member costs $247. Only the $9 comes from the case; the rest should be replaced with academy data.",
        },
      ],
    },
    {
      label: "04 · Guardrails",
      title: "Scale, hold or stop",
      blocks: [
        {
          t: "table",
          head: [
            "Signal, per channel",
            "Scale: all must be true",
            "Hold: any one",
            "Stop: any one",
          ],
          rows: [
            ["Full CAC", "Up to $192", "$193–$288", "Above $288"],
            [
              "Trial-to-member rate",
              "At or above plan",
              "Up to 30% below plan",
              "More than 30% below plan",
            ],
            [
              "Share of qualified trials",
              "Up to 60%",
              "Above 60%: freeze budget",
              "Never stop on share alone",
            ],
            ["Account status", "No flags", "One ad rejected", "Account warned or restricted"],
          ],
        },
        {
          t: "list",
          items: [
            "Keep 15% of the budget on a second paid channel, so it is proven before it is needed.",
            "Raise the backup to half of the budget within 24 hours of an account warning, or of a 50% drop in trials over 7 days.",
            "Each quarter, pause the lead channel for 7 days. The drill passes at 50% of normal trials.",
          ],
        },
        {
          t: "p",
          text: "The PDF also covers what survives an account lock, how to adapt the creative for each platform and the ad policies behind it.",
        },
        {
          t: "callout",
          label: "The principle",
          text: "Own the customer relationship. Diversify the traffic sources.",
        },
      ],
    },
  ],
  closingTitle: "If your main ad account were disabled tomorrow, where would leads come from?",
  closing:
    "I look for the single point of failure in your marketing, put a tested second channel beside it and keep the customer data in a system you own.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const case011Bg: StudyPage = {
  eyebrow: "Казус 011 · Зависимост от платформа и устойчивост · Симулация",
  subtitle:
    "Уейд води рекламите в Meta на академия по фехтовка от осем месеца, без втори канал за нови клиенти. Meta приема кадрите с шпаги за реклама на оръжие и закрива акаунта окончателно. Две обжалвания са отхвърлени. Какво се прави първо и какво трябва да се промени?",
  status:
    "Симулация: реалистичен казус с клиент, който показва как разсъждавам. Не е реален клиент и не се твърдят резултати. Числата за посетителите, цената на пробен час и ретаргетинга са от казуса; останалите стойности в икономическия модел са допуснати, а целите и праговете са предложени, а не пазарни норми.",
  meta: [
    ["Ситуация", "Академия по фехтовка · единственият рекламен акаунт е закрит окончателно"],
    ["Умение", "Стратегия за каналите, планиране на риска и икономика на единица"],
    ["Формат", "Две решения, 60-дневен план за възстановяване, таблица за мащабиране или спиране"],
    ["Поредица", "Strategic Marketing · учене чрез казуси"],
  ],
  tags: ["Риск от платформата", "Микс от канали", "Google Search", "CRM", "Икономика на единица"],
  headline: [
    { value: "2 000", label: "Посетители на сайта: анонимни, така че не са списък с контакти" },
    { value: "$9", label: "За пробен час, от кампании с подобни аудитории (lookalike)" },
    {
      value: "4x",
      label: "Конверсия от ретаргетинг; базата не е дадена, така че не доказва ефект",
    },
  ],
  sections: [
    {
      label: "01 · Моите решения",
      title: "Първо спасявам записванията. После ги изграждам върху повече от един канал.",
      blocks: [
        {
          t: "p",
          text: "Търсенето и партньорствата искат време, а академията губи записвания сега. Бих започнал с хората, които вече я познават, и не бих отварял нов акаунт в Meta, за да заобиколя забраната.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Причината: една-единствена точка на отказ",
              body: "Всички нови клиенти идват от Meta, без резервен канал. Кадрите с шпаги са поводът, а не същинската слабост.",
            },
            {
              title: "Възстановяването: повече канали и запазени данни",
              body: "Пускам Google Search и имейл и пазя позволените експорти в CRM, който е собственост на академията.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · План за възстановяване",
      title: "Първо най-бързият източник",
      blocks: [
        {
          t: "table",
          head: ["Кога", "Какво прави Уейд", "Цел"],
          rows: [
            [
              "0–72 часа: спасяване",
              "Свързва се със записаните за пробен час, с неявилите се наскоро, с пробвалите, които не са се записали, и накрая с неотговорените запитвания. Моли родителите за препоръка и две училища или клуба за общ пробен ден.",
              "Първи квалифициран пробен час без Meta",
            ],
            [
              "Дни 4–14: рестарт",
              "Google Search по местни търсения с ясно намерение, като търсенията за градински огради (също „fencing“ на английски) са изключени от първия ден. Проследява всяко записване по източник до членство.",
              "50% от нормалните седмични квалифицирани пробни часове",
            ],
            [
              "Дни 15–60: изграждане",
              "Страници за локално SEO, постоянен поток от отзиви на родители и нови училищни дни. Тества един визуален канал с адаптирани реклами.",
              "100% от нормалното, като нито един канал не е над 60%",
            ],
          ],
        },
        {
          t: "p",
          text: "„Нормално“ е средният брой квалифицирани пробни часове на седмица за 8-те седмици преди закриването. Първо се звъни; имейл или SMS се праща само при дадено съгласие.",
        },
      ],
    },
    {
      label: "03 · Икономика на единица",
      title: "Пробен час за $9 не е член за $9",
      blocks: [
        {
          t: "table",
          head: ["На 100 записани пробни часа, примерно", "Meta", "Search"],
          rows: [
            ["Цена на записан пробен час", "$9", "$35"],
            ["Явили се", "50%", "75%"],
            ["Записали се от явилите се", "20%", "35%"],
            ["Нови членове", "10,0", "26,3"],
            ["Разход за реклама и треньори", "$1 650", "$4 625"],
            ["Пълна цена на нов член (CAC)", "$165", "$176"],
            ["Нетен принос", "$4 110", "$10 495"],
          ],
        },
        {
          t: "p",
          text: "Тук Search струва почти четири пъти повече на записан час, но новият член излиза почти на същата цена и двата канала са под тавана от $192. Резервът е малък: ако се запишат само 25% от явилите се през Search, един член струва $247. Само тези $9 са от казуса; останалото трябва да се замени с данни на академията.",
        },
      ],
    },
    {
      label: "04 · Предпазни прагове",
      title: "Увеличи, задръж или спри",
      blocks: [
        {
          t: "table",
          head: [
            "Сигнал, по канал",
            "Увеличи: всички условия",
            "Задръж: поне едно",
            "Спри: поне едно",
          ],
          rows: [
            ["Пълен CAC", "До $192", "$193–$288", "Над $288"],
            [
              "От пробен час до членство",
              "По план или над него",
              "До 30% под плана",
              "Над 30% под плана",
            ],
            [
              "Дял от квалифицираните пробни часове",
              "До 60%",
              "Над 60%: замрази бюджета",
              "Не се спира само заради дела",
            ],
            [
              "Статус на акаунта",
              "Без забележки",
              "Една отхвърлена реклама",
              "Предупреден или ограничен акаунт",
            ],
          ],
        },
        {
          t: "list",
          items: [
            "15% от бюджета остават във втори платен канал, за да е доказан, преди да потрябва.",
            "До 24 часа след предупреждение към акаунта или спад от 50% в пробните часове за 7 дни резервният канал получава половината бюджет.",
            "Всяко тримесечие основният канал спира за 7 дни. Проверката е успешна при 50% от нормалните пробни часове.",
          ],
        },
        {
          t: "p",
          text: "В PDF-а са и какво остава след закрит акаунт, как се адаптират рекламите за всяка платформа и рекламните политики зад това.",
        },
        {
          t: "callout",
          label: "Принципът",
          text: "Притежавай връзката с клиента. Разнообразявай източниците на трафик.",
        },
      ],
    },
  ],
  closingTitle: "Ако утре закрият основния ви рекламен акаунт, откъде ще идват клиентите?",
  closing:
    "Откривам единствената точка на отказ в маркетинга ви, поставям до нея проверен втори канал и пазя данните за клиентите в система, която е ваша.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessDecision011 = { en: case011En, bg: case011Bg };
