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
