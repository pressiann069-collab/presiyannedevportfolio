import type { CaseStudy } from "../types";

// Source: "PN Digital Services — Content Management Case Study" (EN deck, 11 slides),
// built from the SoftUni Digital Content Management course project (Oct 2026).
// Strategic framework for my own brand: everything is labelled built vs. hypothesis/plan.

const shared = {
  slug: "content-management-pn-digital",
  num: "07",
  theme: "digital",
  kind: "concept",
  pdf: "portfolio",
} as const;

const carousel = "projects/content-management-carousel.jpg";
const post = "projects/content-management-post.jpg";

export const contentManagementEn: CaseStudy = {
  ...shared,
  date: "Oct 2026",
  scope:
    "Brand Core Map · 3 pillars × 4 funnel stages = 12 topics · 2 finished Instagram creatives · KPI framework · 2 planned A/B tests",
  title: "Content Management — PN Digital Services",
  subtitle:
    "From online interest to predictable inquiries: a content strategy for small service businesses, from brand positioning to finished creatives and a measurement plan.",
  oneLiner: "From online interest to predictable inquiries.",
  tags: ["Content Strategy", "Brand Positioning", "Funnel Design", "A/B Testing"],
  projectType: "Strategic Framework & Concept Case Study · SoftUni Digital",
  projectStatus:
    "Built for my own brand as part of a Content Management course: the full strategy, launch-ready creatives and a measurement plan. Performance data comes next, through a clear validation plan.",
  role: "Solo project: market analysis, positioning, content program, copywriting, creative design and measurement framework",
  tools:
    "Instagram (carousel, static post, Reels), email, LinkedIn, portfolio website, Meta Ads A/B testing",
  goal: "Help small service businesses turn online interest into a predictable flow of inquiries, with content that shows where interest drops off and what to fix first.",
  deliverables: [
    "Brand Core Map",
    "3×4 content matrix",
    "2 finished creatives + copy",
    "KPI framework",
    "2 A/B tests (planned)",
  ],
  sections: [
    {
      label: "01 · Project Overview",
      title: "Visibility is there. Inquiries are inconsistent.",
      blocks: [
        {
          t: "lead",
          text: "Small service businesses get views and reactions, but that doesn't turn into a predictable flow of bookings. The owner often answers messages personally and has no time to track where interest drops off.",
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Offer",
              v: "Content strategy, SEO, customer-path audits, email marketing and automation that turn online interest into inquiries and bookings.",
            },
            {
              k: "How it sells",
              v: "Direct: through my portfolio, social channels and a conversation with the owner. One-off fee for an audit or project; monthly fee for ongoing work.",
            },
            {
              k: "Market",
              v: "Bulgaria first. Remote across the country, in-person meetings in Sofia.",
            },
          ],
        },
        {
          t: "callout",
          label: "How to read this case study",
          text: "Every item is labelled as built (finished strategy and creatives) or as a hypothesis/plan (to be validated with real data). No performance results are claimed.",
        },
      ],
    },
    {
      label: "02 · Market Context & Audience",
      title: "Who it's for, and where the gap is",
      blocks: [
        {
          t: "callout",
          label: "Target client · team of 2–5",
          text: "Owner of a local service business in Bulgaria with a team of 2–5 people. Already posts and gets engagement, but bookings come in unevenly. Answers messages personally and wants one concrete change they can apply and track.",
        },
        {
          t: "callout",
          label: "Audience hypothesis",
          text: "The owner sees the gap between views and bookings but has no time to audit every channel. They would spend 2 minutes on a check from their phone if they knew exactly what to tap.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Competitor",
              title: "Xplora",
              body: "Broad-scope consulting for small businesses.",
            },
            {
              meta: "Competitor",
              title: "Netpeak",
              body: "Specialised SEO services with public case studies.",
            },
            {
              meta: "Alternative",
              title: "DIY / generalist freelancers",
              body: "Ad-hoc posting without a clear funnel or tracking.",
            },
            {
              meta: "My brand",
              title: "PN Digital Services",
              body: "New personal brand. Challenge: building trust without a client track record.",
            },
          ],
        },
        {
          t: "callout",
          label: "Identified niche",
          text: "One problem on the path to the inquiry, solved with a clear scope and no long-term commitment: a one-off audit · price agreed upfront · up to 3 working days · 3 prioritised fixes · a metric for each.",
        },
        {
          t: "p",
          text: "Sources: public pages of Xplora (“Business consultation”) and Netpeak (“SEO services”).",
        },
      ],
    },
    {
      label: "03 · Brand Core Map",
      title: "A brand that explains and prioritises",
      blocks: [
        {
          t: "callout",
          label: "Archetype · The Sage",
          text: "Explains the problem in plain language, shows how to check it, and argues which change is worth making first.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Who",
              title: "Owners who are visible online",
              body: "Owners of small Bulgarian service businesses who are visible online and want a more predictable flow of inquiries.",
            },
            {
              meta: "Why",
              title: "See where interest is lost",
              body: "So the owner can see where interest is lost on the way to a booking, and where to invest their limited time.",
            },
            {
              meta: "What",
              title: "Audit plus a change plan",
              body: "An audit of the path from content to inquiry, plus a plan of concrete changes to the message, page or form.",
            },
            {
              meta: "How",
              title: "On the client's phone, ranked by impact",
              body: "I walk the steps on the client's phone, rank issues by impact and effort, and attach a metric to every change.",
            },
          ],
        },
        {
          t: "quote",
          text: "PN Digital Services helps small service businesses turn online interest into inquiries through clear fixes along the path from post to booking.",
        },
      ],
    },
    {
      label: "04 · Mini Content Program",
      title: "3 pillars × 4 funnel stages",
      blocks: [
        {
          t: "table",
          head: ["Stage", "From interest to inquiry", "Local visibility", "Handling inquiries"],
          rows: [
            [
              "01 · Awareness",
              "Views but few bookings? 3 checks · Carousel, IG · ✓ Built",
              "Do you show up for “service + area”? · Video, Reels",
              "What happens to after-hours inquiries? · Carousel, IG",
            ],
            [
              "02 · Consideration",
              "Booking form or direct message? · Comparison, Reels",
              "Google Business Profile checklist · Carousel, IG",
              "Auto-reply or personal confirmation? · Comparison, Reels",
            ],
            [
              "03 · Decision",
              "What's in the inquiry audit? · Static post, IG",
              "What a local SEO audit plan looks like · Sample report, site + LinkedIn",
              "After the inquiry: a 3-step demo · Demo post, IG + site / LinkedIn · ✓ Built",
            ],
            [
              "04 · Loyalty",
              "Where are inquiries stalling this month? · Monthly report, email",
              "Profile updates before the holidays · Checklist, email",
              "Which inquiries still need a reply? · Checklist, email",
            ],
          ],
        },
        {
          t: "p",
          text: "Pillars: From interest to inquiry (checks on the path to booking) · Local visibility (checks in Google & Maps) · Handling inquiries (response & follow-up). IG = Instagram. ✓ Built = finished creative, shown below.",
        },
      ],
    },
    {
      label: "05 · Real Content #1 · Built",
      title: "“Getting views, but few bookings?”",
      blocks: [
        {
          t: "keyValue",
          rows: [
            { k: "Stage · pillar", v: "Awareness · From interest to inquiry" },
            {
              k: "Goal",
              v: "Help the owner spot where interest may be leaking and check the path themselves from their phone.",
            },
            { k: "Format", v: "Instagram carousel, 4 vertical slides, 1080 × 1350 px" },
            {
              k: "Expected action",
              v: "Save the carousel and run the 3 checks before the next post.",
            },
          ],
        },
        {
          t: "flow",
          items: [
            {
              title: "Getting views, but few bookings?",
              body: "Walk the customer's path from post to inquiry. → Swipe for 3 checks",
            },
            {
              title: "Check 1 · Is it clear what you offer?",
              body: "Open your profile. Can people see who the service is for and what they can book? Example: “Book a trial session”",
            },
            {
              title: "Check 2 · Does the link work?",
              body: "Tap it on your phone. Does it go straight to the booking page? → Try it in a private window",
            },
            {
              title: "Check 3 · Do you reach a confirmation?",
              body: "Send a test request. Do you see a confirmation and know what happens next? → Save for your next post",
            },
          ],
        },
        {
          t: "quote",
          text: "Open your profile as a customer. Is it clear what you offer? Does the link lead to booking? Do you get a confirmation? Save this carousel and run the three checks from your phone before your next post.",
        },
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: carousel,
              alt: "Four carousel slides in PN Digital Services blue and lime: three checks from post to inquiry",
              caption: "Original in Bulgarian. Slide copy and caption translated above.",
            },
          ],
        },
      ],
    },
    {
      label: "06 · Real Content #2 · Built",
      title: "“What happens after the inquiry?”",
      blocks: [
        {
          t: "keyValue",
          rows: [
            { k: "Stage · pillar", v: "Decision · Handling inquiries" },
            {
              k: "Goal",
              v: "Help the owner judge whether the process would help them reply on time, and request a demo.",
            },
            { k: "Format", v: "Static square Instagram post, 1080 × 1080 px" },
            {
              k: "Expected action",
              v: "Send “DEMO” in a direct message to see an example for their business.",
            },
          ],
        },
        {
          t: "flow",
          items: [
            { title: "Confirm receipt", body: "The client knows the request arrived." },
            { title: "Offer an open slot", body: "The client gets a specific option." },
            {
              title: "Check which requests are waiting",
              body: "The team sees where there's still no reply.",
            },
            { title: "DM “DEMO”", body: "One action, one channel." },
          ],
        },
        {
          t: "quote",
          text: "Run a salon or studio and already take bookings online? In three steps you can confirm the request, offer a time slot and see which clients are still waiting. DM “DEMO” for an example for your business.",
        },
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: post,
              alt: "Square post: What happens after the inquiry? Three steps and a DM DEMO call to action",
              caption: "Original in Bulgarian. Post copy and caption translated above.",
            },
          ],
        },
      ],
    },
    {
      label: "07 · Measurement · KPIs",
      title: "One primary metric per piece of content",
      blocks: [
        {
          t: "keyValue",
          title: "Content #1 · Awareness · Save rate",
          rows: [
            { k: "Formula", v: "(saves ÷ accounts reached) × 100" },
            {
              k: "Why this metric",
              v: "A save signals the checks are useful and will be used, not just seen.",
            },
            { k: "Secondary", v: "Reach and shares." },
            {
              k: "Decision rule",
              v: "With good reach but few saves, add more concrete examples, e.g. what a clear confirmation looks like after a form is submitted.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "Content #2 · Decision · Qualified conversations per 1,000 reached",
          rows: [
            { k: "Formula", v: "(qualified conversations ÷ accounts reached) × 1,000" },
            {
              k: "Qualified conversation",
              v: "Right business type · working booking channel · interest in a demo.",
            },
            { k: "Secondary", v: "Total “DEMO” conversations and the share qualified." },
            {
              k: "Decision rule",
              v: "If many messages come from poor-fit businesses, move the question “Already taking bookings online?” into the main headline.",
            },
          ],
        },
        {
          t: "p",
          text: "No targets are set yet because there is no baseline. They will be defined after the first organic posts.",
        },
      ],
    },
    {
      label: "08 · A/B Testing · Meta Ads",
      title: "Two planned A/B tests",
      blocks: [
        {
          t: "table",
          head: ["", "Test 1 · Carousel cover (Awareness)", "Test 2 · Call to action (Decision)"],
          rows: [
            ["Variant A", "“Getting views, but few bookings?”", "“DM us ‘DEMO’”"],
            [
              "Variant B",
              "“Check in 2 minutes where you're losing bookings”",
              "“See an example for your business. DM ‘DEMO’.”",
            ],
            [
              "Hypothesis",
              "A concrete time frame (“2 minutes”) lowers perceived effort and will lift the save rate.",
              "Promising an example “for your business” will drive more qualified conversations, not just more messages.",
            ],
            [
              "Variable",
              "Only the first slide (the cover). Other slides, caption, budget and period stay the same; audience split at random.",
              "CTA only; conversations attributed per ad variant.",
            ],
            ["Metric", "Save rate", "Qualified conversations per 1,000 accounts reached"],
          ],
        },
        {
          t: "callout",
          label: "Planned experiment",
          text: "Designed and ready to launch, not yet run. Variants are shown in English translation; the tests are planned for the Bulgarian-language creatives.",
        },
      ],
    },
    {
      label: "09 · Scope",
      title: "What's built, and what still needs validating",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "✓ Built",
              items: [
                "Market snapshot and identified niche",
                "Brand Core Map: archetype, WHO / WHY / WHAT / HOW, positioning statement",
                "Content matrix: 3 pillars × 4 stages = 12 topics with formats and channels",
                "4-slide Instagram carousel (Awareness) with caption",
                "Static demo post (Decision) with caption",
                "KPI definitions with formulas and decision rules",
              ],
            },
            {
              title: "? Hypothesis / recommendation",
              items: [
                "The “2 minutes from your phone” audience hypothesis: not yet validated with interviews",
                "Both Meta Ads A/B tests: designed and ready to launch",
                "Optimisation rules: conditional, triggered only by real data",
                "The audit's effect on inquiries: to be measured",
              ],
            },
          ],
        },
        {
          t: "flow",
          items: [
            { title: "Talk to owners", body: "3–5 conversations to test the audience hypothesis" },
            { title: "Publish organically", body: "Both creatives go live" },
            { title: "Set a baseline", body: "For both KPIs" },
            { title: "Run the A/B tests", body: "On a small budget with a pre-set threshold" },
          ],
        },
      ],
    },
  ],
  takeaways: [
    "Finding: options on the market range from broad consulting and specialised SEO to ad-hoc DIY posting. A narrow, one-off offer focused on one problem on the path to the inquiry looks like an open niche for teams of 2–5.",
    "Hypothesis: content that gives a concrete 2-minute check will engage this audience more than generic advice and lead to more qualified conversations.",
    "Recommendation: publish organically and set a baseline first, then A/B test.",
  ],
  closing:
    "Every creative is tied to one funnel stage, one metric and one action: content thought through all the way from the post to the inquiry.",
};

export const contentManagementBg: CaseStudy = {
  ...shared,
  date: "Oct 2026",
  scope:
    "Brand Core Map · 3 стълба × 4 етапа = 12 теми · 2 готови Instagram материала · рамка с KPI · 2 планирани A/B теста",
  title: "Content Management — PN Digital Services",
  subtitle:
    "От онлайн интерес до предвидими запитвания: контент стратегия за малки бизнеси за услуги, от позиционирането на марката до готови материали и план за измерване.",
  oneLiner: "От онлайн интерес до предвидими запитвания.",
  tags: ["Контент стратегия", "Позициониране", "Дизайн на фунията", "A/B тестове"],
  projectType: "Стратегическа рамка и концептуално кейс стъди · SoftUni Digital",
  projectStatus:
    "Създадено за собствената ми марка в курса Content Management: цялата стратегия, готови за публикуване материали и план за измерване. Данните за резултатите идват следващи, по ясен план за валидиране.",
  role: "Самостоятелен проект: пазарен анализ, позициониране, контент програма, копирайтинг, дизайн на материалите и рамка за измерване",
  tools:
    "Instagram (карусел, статичен пост, Reels), имейл, LinkedIn, сайт портфолио, A/B тест в Meta Ads",
  goal: "Да помогне на малки бизнеси за услуги да превърнат онлайн интереса в предвидим поток от запитвания чрез съдържание, което показва къде се губи интересът и какво да се поправи първо.",
  deliverables: [
    "Brand Core Map",
    "Матрица 3×4",
    "2 готови материала + текстове",
    "Рамка с KPI",
    "2 A/B теста (планирани)",
  ],
  sections: [
    {
      label: "01 · Преглед на проекта",
      title: "Видимост има. Запитванията са непостоянни.",
      blocks: [
        {
          t: "lead",
          text: "Малките бизнеси за услуги получават гледания и реакции, но това не се превръща в предвидим поток от записвания. Собственикът често отговаря сам на съобщенията и няма време да следи къде се губи интересът.",
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Какво предлага",
              v: "Стратегия за съдържание, SEO, одит на клиентската пътека, имейл маркетинг и автоматизации, които превръщат онлайн интереса в запитвания и резервации.",
            },
            {
              k: "Как продава",
              v: "Директно: чрез портфолиото, социалните мрежи и разговор със собственика. Еднократно плащане за одит или проект; месечна такса при текуща работа.",
            },
            {
              k: "Пазар",
              v: "Начален фокус България. Дистанционна работа в страната и лични срещи в София.",
            },
          ],
        },
        {
          t: "callout",
          label: "Как да четете кейс стъдито",
          text: "Всеки елемент е отбелязан като създаден (готова стратегия и материали) или като хипотеза/план (предстои да се провери с реални данни). Не се твърдят резултати.",
        },
      ],
    },
    {
      label: "02 · Пазар и аудитория",
      title: "За кого е и къде е празнината",
      blocks: [
        {
          t: "callout",
          label: "Целеви клиент · екип от 2–5 души",
          text: "Собственик на местен бизнес за услуги в България с екип от 2–5 души. Вече публикува и получава реакции, но записванията идват неравномерно. Отговаря сам на съобщенията и търси една конкретна промяна, която може да приложи и проследи.",
        },
        {
          t: "callout",
          label: "Хипотеза за аудиторията",
          text: "Собственикът вижда разликата между гледанията и записванията, но няма време да проверява всеки канал. Би отделил 2 минути за проверка от телефона си, ако знае точно какво да натисне.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Конкурент",
              title: "Xplora",
              body: "Консултации с широк обхват за малки бизнеси.",
            },
            {
              meta: "Конкурент",
              title: "Netpeak",
              body: "Специализирани SEO услуги с публични казуси.",
            },
            {
              meta: "Алтернатива",
              title: "Сами / фрийлансъри с общ профил",
              body: "Публикуване без ясна фуния и проследяване.",
            },
            {
              meta: "Моята марка",
              title: "PN Digital Services",
              body: "Нова лична марка. Предизвикателство: да изгради доверие без история с клиенти.",
            },
          ],
        },
        {
          t: "callout",
          label: "Открита ниша",
          text: "Един проблем по пътя до запитването, решен с ясен обхват и без дългосрочен ангажимент: еднократен одит · цена, уговорена предварително · до 3 работни дни · 3 поправки по приоритет · показател за всяка.",
        },
        {
          t: "p",
          text: "Източници: публичните страници на Xplora („Консултация за бизнеси“) и Netpeak („SEO услуги“).",
        },
      ],
    },
    {
      label: "03 · Brand Core Map",
      title: "Марка, която обяснява и подрежда по приоритет",
      blocks: [
        {
          t: "callout",
          label: "Архетип · Мъдрецът",
          text: "Обяснява проблема на разбираем език, показва как да бъде проверен и аргументира коя промяна си струва да се направи първо.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Who · Кой",
              title: "Собственици с видимост онлайн",
              body: "Собственици на малки български бизнеси за услуги, които имат видимост онлайн и търсят по-предвидим поток от запитвания.",
            },
            {
              meta: "Why · Защо",
              title: "Да види къде се губи интересът",
              body: "За да вижда собственикът къде губи интерес по пътя към записването и къде да вложи ограниченото си време.",
            },
            {
              meta: "What · Какво",
              title: "Одит и план с промени",
              body: "Одит на пътя от съдържанието до запитването и план с конкретни промени в посланието, страницата или формата.",
            },
            {
              meta: "How · Как",
              title: "От телефона на клиента, по ефект",
              body: "Минавам през стъпките от телефона на клиента, подреждам проблемите по ефект и усилие и за всяка промяна посочвам показател.",
            },
          ],
        },
        {
          t: "quote",
          text: "PN Digital Services помага на малки бизнеси за услуги да превръщат онлайн интереса в запитвания чрез ясни поправки по пътя от публикацията до записването.",
        },
      ],
    },
    {
      label: "04 · Мини контент програма",
      title: "3 стълба × 4 етапа от фунията",
      blocks: [
        {
          t: "table",
          head: ["Етап", "От интерес до запитване", "Локална видимост", "Работа със запитвания"],
          rows: [
            [
              "01 · Awareness",
              "Имаш гледания, а заявките са малко? 3 проверки · Карусел, IG · ✓ Създаден",
              "Появяваш ли се при „услуга + квартал“? · Видео, Reels",
              "Какво става със заявките след работно време? · Карусел, IG",
            ],
            [
              "02 · Consideration",
              "Форма за записване или лично съобщение? · Сравнение, Reels",
              "Чеклист за Google Business Profile · Карусел, IG",
              "Автоматичен отговор или лично потвърждение? · Сравнение, Reels",
            ],
            [
              "03 · Decision",
              "Какво включва одитът на запитванията? · Статичен пост, IG",
              "Как изглежда планът след локален SEO одит · Примерен отчет, сайт + LinkedIn",
              "След запитването: демо в 3 стъпки · Пост с демо, IG + сайт / LinkedIn · ✓ Създаден",
            ],
            [
              "04 · Loyalty",
              "Къде спират запитванията този месец? · Месечен отчет, имейл",
              "Какво да обновиш в профила преди празници · Чеклист, имейл",
              "Кои запитвания още чакат отговор? · Чеклист, имейл",
            ],
          ],
        },
        {
          t: "p",
          text: "Стълбове: От интерес до запитване (проверки на пътя до записването) · Локална видимост (проверки в Google и Maps) · Работа със запитвания (отговор и проследяване). IG = Instagram. ✓ Създаден = готов материал, показан по-долу.",
        },
      ],
    },
    {
      label: "05 · Реално съдържание #1 · Създадено",
      title: "„Имаш гледания, а заявките са малко?“",
      blocks: [
        {
          t: "keyValue",
          rows: [
            { k: "Етап · стълб", v: "Awareness · От интерес до запитване" },
            {
              k: "Цел",
              v: "Собственикът да забележи къде може да изтича интересът и да провери сам пътя от телефона си.",
            },
            { k: "Формат", v: "Instagram карусел, 4 вертикални слайда, 1080 × 1350 px" },
            {
              k: "Очаквано действие",
              v: "Да запази карусела и да направи 3-те проверки преди следващия пост.",
            },
          ],
        },
        {
          t: "flow",
          items: [
            {
              title: "Имаш гледания, а заявките са малко?",
              body: "Мини по пътя на клиента от поста до запитването. → Плъзни за 3 проверки",
            },
            {
              title: "Проверка 1 · Ясно ли е какво предлагаш?",
              body: "Отвори профила. Вижда ли се за кого е услугата и какво може да запише? Пример: „Запиши пробен час“",
            },
            {
              title: "Проверка 2 · Работи ли линкът?",
              body: "Натисни го от телефона. Води ли директно до страницата за записване? → Пробвай в частен прозорец",
            },
            {
              title: "Проверка 3 · Стигаш ли до потвърждение?",
              body: "Изпрати тестова заявка. Виждаш ли потвърждение и знаеш ли какво следва? → Запази за следващия пост",
            },
          ],
        },
        {
          t: "quote",
          text: "Отвори профила си като клиент. Ясно ли е какво предлагаш? Линкът води ли до записване? Получаваш ли потвърждение? Запази карусела и направи трите проверки от телефона си преди следващия пост.",
        },
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: carousel,
              alt: "Четири слайда на карусел в синьо и лимонено: три проверки от поста до запитването",
              caption: "Готовият материал.",
            },
          ],
        },
      ],
    },
    {
      label: "06 · Реално съдържание #2 · Създадено",
      title: "„Какво става след заявката?“",
      blocks: [
        {
          t: "keyValue",
          rows: [
            { k: "Етап · стълб", v: "Decision · Работа със запитвания" },
            {
              k: "Цел",
              v: "Собственикът да прецени дали процесът би му помогнал да отговаря навреме и да поиска демо.",
            },
            { k: "Формат", v: "Статичен квадратен Instagram пост, 1080 × 1080 px" },
            {
              k: "Очаквано действие",
              v: "Да изпрати „ДЕМО“ на лично, за да види пример за своя бизнес.",
            },
          ],
        },
        {
          t: "flow",
          items: [
            { title: "Потвърди получаването", body: "Клиентът знае, че заявката е получена." },
            { title: "Предложи свободен час", body: "Клиентът получава конкретна опция." },
            { title: "Провери кои заявки чакат", body: "Екипът вижда къде още няма отговор." },
            { title: "Пиши „ДЕМО“ на лично", body: "Едно действие, един канал." },
          ],
        },
        {
          t: "quote",
          text: "Имаш салон или студио и вече приемаш записвания онлайн? С три стъпки можеш да потвърдиш заявката, да предложиш час и да видиш кои клиенти още чакат. Пиши „ДЕМО“ на лично за пример за твоя бизнес.",
        },
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: post,
              alt: "Квадратен пост: Какво става след заявката? Три стъпки и призив Пиши ДЕМО на лично",
              caption: "Готовият материал.",
            },
          ],
        },
      ],
    },
    {
      label: "07 · Измерване · KPI",
      title: "Една основна метрика за всеки материал",
      blocks: [
        {
          t: "keyValue",
          title: "Материал #1 · Awareness · Дял на запазванията",
          rows: [
            { k: "Формула", v: "(запазвания ÷ достигнати акаунти) × 100" },
            {
              k: "Защо тази метрика",
              v: "Запазването показва, че проверките са полезни и ще бъдат използвани, а не само видени.",
            },
            { k: "Допълнителни", v: "Обхват и споделяния." },
            {
              k: "Правило за решение",
              v: "При добър обхват, но малко запазвания, добавям по-конкретни примери, напр. как изглежда ясно потвърждение след изпращане на формата.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "Материал #2 · Decision · Квалифицирани разговори на 1000 достигнати",
          rows: [
            { k: "Формула", v: "(квалифицирани разговори ÷ достигнати акаунти) × 1000" },
            {
              k: "Квалифициран разговор",
              v: "Подходящ тип бизнес · действащ канал за записване · интерес към демо.",
            },
            { k: "Допълнителни", v: "Общ брой разговори с „ДЕМО“ и дял на квалифицираните." },
            {
              k: "Правило за решение",
              v: "Ако много съобщения идват от неподходящи бизнеси, въпросът „Вече приемаш записвания онлайн?“ отива в основното заглавие.",
            },
          ],
        },
        {
          t: "p",
          text: "Все още няма зададени целеви стойности, защото няма базова линия. Ще бъдат определени след първите органични публикации.",
        },
      ],
    },
    {
      label: "08 · A/B тестове · Meta Ads",
      title: "Два планирани A/B теста",
      blocks: [
        {
          t: "table",
          head: [
            "",
            "Тест 1 · Корица на карусела (Awareness)",
            "Тест 2 · Призив към действие (Decision)",
          ],
          rows: [
            ["Вариант A", "„Имаш гледания, а заявките са малко?“", "„Пиши «ДЕМО» на лично“"],
            [
              "Вариант B",
              "„Провери за 2 минути къде губиш заявки“",
              "„Виж пример за твоя бизнес. Пиши «ДЕМО».“",
            ],
            [
              "Хипотеза",
              "Конкретният срок („2 минути“) намалява усещането за усилие и ще повиши дела на запазванията.",
              "Обещанието за пример „за твоя бизнес“ ще доведе до повече квалифицирани разговори, а не просто до повече съобщения.",
            ],
            [
              "Променлива",
              "Само първият слайд (корицата). Останалите слайдове, текстът, бюджетът и периодът са еднакви; аудиторията се разделя на случаен принцип.",
              "Само призивът; разговорите се отчитат по рекламен вариант.",
            ],
            [
              "Метрика",
              "Дял на запазванията",
              "Квалифицирани разговори на 1000 достигнати акаунта",
            ],
          ],
        },
        {
          t: "callout",
          label: "Планиран експеримент",
          text: "Тестовете са подготвени и готови за старт, но още не са пускани.",
        },
      ],
    },
    {
      label: "09 · Обхват",
      title: "Какво е създадено и какво предстои да се провери",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "✓ Създадено",
              items: [
                "Моментна снимка на пазара и открита ниша",
                "Brand Core Map: архетип, WHO / WHY / WHAT / HOW, позициониращо изречение",
                "Контент матрица: 3 стълба × 4 етапа = 12 теми с формати и канали",
                "Instagram карусел от 4 слайда (Awareness) с текст",
                "Статичен пост с демо (Decision) с текст",
                "KPI с формули и правила за решение",
              ],
            },
            {
              title: "? Хипотеза / препоръка",
              items: [
                "Хипотезата „2 минути от телефона“: още не е проверена с интервюта",
                "Двата A/B теста в Meta Ads: подготвени и готови за старт",
                "Правилата за оптимизация: условни, задействат се само от реални данни",
                "Ефектът на одита върху запитванията: предстои да се измери",
              ],
            },
          ],
        },
        {
          t: "flow",
          items: [
            { title: "Разговори със собственици", body: "3–5 разговора за проверка на хипотезата" },
            { title: "Органично публикуване", body: "И двата материала се публикуват" },
            { title: "Базова линия", body: "За двата KPI" },
            { title: "A/B тестове", body: "С малък бюджет и предварително зададен праг" },
          ],
        },
      ],
    },
  ],
  takeaways: [
    "Извод: пазарът предлага от широки консултации и специализирано SEO до хаотично публикуване на своя глава. Тясна, еднократна оферта за един проблем по пътя до запитването изглежда като свободна ниша за екипи от 2–5 души.",
    "Хипотеза: съдържание с конкретна 2-минутна проверка ще ангажира тази аудитория повече от общите съвети и ще доведе до повече квалифицирани разговори.",
    "Препоръка: първо органично публикуване и базова линия, после A/B тестове.",
  ],
  closing:
    "Всеки материал е свързан с един етап от фунията, една метрика и едно действие: съдържание, обмислено по целия път от поста до запитването.",
};
