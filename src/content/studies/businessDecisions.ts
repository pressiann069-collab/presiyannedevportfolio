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
    ["Series", "Business Decisions · Marketing & Client Management"],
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
    ["Поредица", "Бизнес решения · маркетинг и работа с клиенти"],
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
    ["Series", "Business Decisions · Marketing & Client Management"],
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
    ["Поредица", "Бизнес решения · маркетинг и работа с клиенти"],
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
    ["Series", "Business Decisions · Marketing & Client Management"],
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
    ["Поредица", "Бизнес решения · маркетинг и работа с клиенти"],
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
