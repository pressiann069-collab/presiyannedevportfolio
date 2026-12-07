import type { CaseStudy } from "../types";

// Source: Content Management course project, SoftUni Digital (Oct 2026).
// Strategy framework for my own brand; every metric below is a plan, not a result.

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
    "Brand Core Map · 3 pillars × 4 funnel stages = 12 content ideas · 2 finished Instagram assets · Meta Ads A/B test plan",
  title: "Content Management — PN Digital Services",
  subtitle:
    "A content program for small local service businesses: positioning, market snapshot, a 12-idea funnel matrix, two finished Instagram assets and a measurement plan.",
  oneLiner: "Content that walks an owner from a post to a confirmed booking.",
  tags: ["Content management", "Brand positioning", "Content pillars", "Instagram"],
  projectType: "Strategic Portfolio Project · SoftUni Digital",
  projectStatus:
    "Framework and sample assets built for my own brand. KPIs and A/B tests are a measurement plan; no results are reported.",
  role: "Content Strategist: positioning, content program, copywriting, asset design",
  tools:
    "Instagram (carousel, static post, Reels), email, LinkedIn, portfolio website, Meta Ads A/B testing",
  goal: "Help small local service businesses turn online interest into enquiries and bookings, with content that shows where interest is lost and what to fix first.",
  deliverables: [
    "Positioning & market snapshot",
    "Brand Core Map (Sage)",
    "3 × 4 content matrix",
    "2 Instagram assets",
    "Measurement & A/B test plan",
  ],
  sections: [
    {
      label: "The Brief",
      title: "Interest that never becomes a booking",
      blocks: [
        {
          t: "lead",
          text: "Small service businesses get views and reactions, but enquiries come in unevenly. The owner usually answers messages personally and has no time to check every channel. PN Digital Services exists to find where that interest drops off, and to fix one thing at a time.",
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Offer",
              v: "Content strategy, SEO, customer-path audits, email marketing and automation that turn online interest into enquiries and bookings.",
            },
            {
              k: "How it sells",
              v: "Direct: through my portfolio, social channels and a conversation with the owner.",
            },
            {
              k: "Revenue model",
              v: "One-off fee for an audit or project; monthly fee for ongoing work.",
            },
            {
              k: "Market",
              v: "Bulgaria first. Remote across the country, in-person meetings in Sofia.",
            },
            {
              k: "Target client",
              v: "Owner of a local service business with a 2–5 person team. Already posting and getting reactions, but enquiries are inconsistent. Wants one concrete change they can apply and track.",
            },
          ],
        },
        {
          t: "callout",
          label: "Positioning",
          text: "Xplora offers consulting for small businesses; Netpeak sells SEO services backed by public case studies. PN Digital Services is a growing personal brand that wins its first projects through direct contact and a clearly scoped audit. The difference: focus on one problem on the path to the enquiry, with concrete fixes in priority order. The challenge: earning trust through a portfolio and verifiable examples.",
        },
        {
          t: "p",
          text: "Why this brand: it's my own. I already build a portfolio and publish educational marketing content, and I wanted to turn that content into a practical series for owners who feel they lose potential clients online.",
        },
      ],
    },
    {
      label: "Market Snapshot",
      title: "Three insights that shape the offer",
      blocks: [
        {
          t: "cards",
          items: [
            {
              meta: "Market & competitors",
              title: "A gap below full-service agencies",
              body: "Xplora and Netpeak cover broad consulting and specialist SEO. The gap is 2–5 person teams with a tight budget and one urgent problem, such as drop-off in online booking. For them: a one-off audit at a price agreed upfront, delivered within three working days, with three prioritised fixes and one metric to check each.",
            },
            {
              meta: "Audience · working hypothesis",
              title: "Two minutes on a phone",
              body: "The owner sees the gap between views and actual bookings but has no time to check every channel. They would spend two minutes checking from their phone, if they knew exactly what to tap and how to recognise the problem.",
            },
            {
              meta: "Opportunity",
              title: "Show the whole path",
              body: "Show the full path from a specific post to a confirmed booking. Every check ends with one fix and one metric to track. The next step offered is an audit with three changes in priority order.",
            },
          ],
        },
        {
          t: "p",
          text: "Sources: Xplora, “Business consulting”; Netpeak, “SEO services”.",
        },
      ],
    },
    {
      label: "Brand Core Map",
      title: "The Sage: explain, verify, prioritise",
      blocks: [
        {
          t: "callout",
          label: "Archetype · The Sage",
          text: "The brand explains the problem in plain language, shows how to check it and argues which change is worth making first. No hype and no promises: a diagnosis and a next step.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Who",
              title: "Owners who are visible online",
              body: "Owners of small Bulgarian service businesses who are already visible online and want a more predictable flow of enquiries.",
            },
            {
              meta: "Why",
              title: "See where interest drops",
              body: "So the owner can see where interest is lost on the way to a booking, and decide where to spend limited time.",
            },
            {
              meta: "What",
              title: "Audit plus a change plan",
              body: "An audit of the path from content to enquiry, plus a plan of concrete changes to the message, the page or the form.",
            },
            {
              meta: "How",
              title: "On the client's phone, ranked by impact",
              body: "I walk through the steps on the client's phone, rank issues by impact and effort to fix, and attach a metric to every change.",
            },
          ],
        },
        {
          t: "quote",
          text: "PN Digital Services helps small service businesses turn online interest into enquiries through clear fixes along the path from post to booking.",
        },
      ],
    },
    {
      label: "Mini Content Program",
      title: "3 pillars × 4 funnel stages",
      blocks: [
        {
          t: "p",
          text: "Each pillar gets one topic per stage of the customer journey, each with its own format and channel. Instagram carries reach, email carries loyalty, and the portfolio site (shared on LinkedIn) carries the deeper proof.",
        },
        {
          t: "table",
          head: ["Pillar", "Awareness", "Consideration", "Decision", "Loyalty"],
          rows: [
            [
              "From Interest to Enquiry: checks on the path to booking",
              "Getting views but few enquiries? Three checks · Carousel, Instagram",
              "Link to a form or a direct message? · Video comparison, Reels",
              "What does the enquiry audit include? · Static post, Instagram",
              "Where are new enquiries stalling this month? · Monthly report, email",
            ],
            [
              "Local Visibility: checks in Google and Maps",
              "Do you show up for “service + neighbourhood”? · Video, Reels",
              "What to check in your Google Business Profile · Checklist carousel, Instagram",
              "What the plan looks like after a local SEO audit · Sample report, portfolio site (traffic from LinkedIn)",
              "What to update in your profile before the holidays · Checklist, email",
            ],
            [
              "Enquiry Handling: reply and follow-up",
              "What happens to enquiries after hours? · Carousel, Instagram",
              "Auto-reply or personal confirmation? · Video comparison, Reels",
              "What happens after the enquiry? A 3-step demo · Demo post, Instagram + extended demo on the portfolio site, shared on LinkedIn",
              "Which enquiries are still waiting, and what to do · Personalised client checklist, email",
            ],
          ],
        },
      ],
    },
    {
      label: "Content Creation",
      title: "Asset 1 · Carousel: “Getting views but few enquiries?”",
      blocks: [
        {
          t: "keyValue",
          rows: [
            { k: "Pillar · stage", v: "From Interest to Enquiry · Awareness" },
            { k: "Format", v: "Instagram carousel, 4 vertical slides (1080 × 1350 px)" },
            {
              k: "Goal",
              v: "The owner spots where interest may be lost and checks the path on their own phone.",
            },
            {
              k: "Desired action",
              v: "Save the carousel and run the checks before the next post.",
            },
          ],
        },
        {
          t: "flow",
          items: [
            {
              title: "Getting views but few enquiries?",
              body: "Walk the customer's path from post to enquiry. → Swipe for 3 checks",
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
          text: "Open your profile as a customer. Is it clear what you offer? Does the link lead to booking? Do you get a confirmation? Save this carousel and run all three checks on your phone before your next post.",
        },
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: carousel,
              alt: "Four carousel slides in PN Digital Services blue and lime: three checks from post to enquiry",
              caption: "Final asset (Bulgarian original). Slide copy translated above.",
            },
          ],
        },
      ],
    },
    {
      label: "Content Creation",
      title: "Asset 2 · Static post: “What happens after the enquiry?”",
      blocks: [
        {
          t: "keyValue",
          rows: [
            { k: "Pillar · stage", v: "Enquiry Handling · Decision" },
            { k: "Format", v: "Square static Instagram post (1080 × 1080 px)" },
            {
              k: "Goal",
              v: "The owner judges whether the process would help them reply on time, and asks for a demo.",
            },
            {
              k: "Desired action",
              v: "Send “DEMO” by direct message to see an example for their own business.",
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
          text: "Run a salon or studio and already take bookings online? In three steps you can confirm the request, offer a time and see which clients are still waiting. DM “DEMO” for an example for your business.",
        },
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: post,
              alt: "Square post: What happens after the enquiry? Three steps and a DM DEMO call to action",
              caption: "Final asset (Bulgarian original). Post copy translated above.",
            },
          ],
        },
      ],
    },
    {
      label: "Measurement Plan",
      title: "One primary metric per asset, one variable per test",
      blocks: [
        {
          t: "table",
          head: ["", "Asset 1 · Carousel", "Asset 2 · Static post"],
          rows: [
            [
              "Goal",
              "Reach owners who get views but few enquiries, and get them to save the checks",
              "Generate qualified demo requests from service-business owners who already take online bookings",
            ],
            [
              "Primary metric",
              "Save rate = (saves ÷ accounts reached) × 100",
              "Qualified conversations per 1,000 accounts reached",
            ],
            [
              "Supporting metrics",
              "Reach, shares",
              "Total “DEMO” conversations and the share qualified (by business type, active booking channel, demo interest)",
            ],
            [
              "If results are weak",
              "Good reach, few saves → add more concrete examples, e.g. what a clear confirmation looks like after a form is sent",
              "Many messages from poor-fit businesses → move “Already taking bookings online?” into the main headline",
            ],
            [
              "Meta Ads A/B test",
              "Two covers: “Getting views but few enquiries?” vs “Find where you lose enquiries in 2 minutes”. Audience split at random; slides, caption, budget and period identical. Compare save rate.",
              "CTA only: “DM ‘DEMO’” vs “See an example for your business. DM ‘DEMO’.” Compare qualified conversations per 1,000 reached by ad variant.",
            ],
          ],
        },
        {
          t: "callout",
          label: "Status",
          text: "Planned metrics and test designs. No paid test was run and no results are reported.",
        },
      ],
    },
  ],
  takeaways: [
    "Narrow positioning makes content specific: one problem (interest lost on the way to a booking) drives every pillar.",
    "A pillar × funnel matrix keeps content balanced between reach, proof and conversion.",
    "Every asset has one job and one action: save, or DM “DEMO”.",
    "Each A/B test changes one variable and is judged on the metric tied to the asset's goal.",
  ],
  closing:
    "Content management isn't scheduling posts. It's deciding what each piece must get the reader to do, and how you'll know it worked.",
};

export const contentManagementBg: CaseStudy = {
  ...shared,
  date: "Oct 2026",
  scope:
    "Brand Core Map · 3 стълба × 4 етапа = 12 идеи за съдържание · 2 готови Instagram материала · план за A/B тест в Meta Ads",
  title: "Content Management — PN Digital Services",
  subtitle:
    "Контент програма за малки местни бизнеси за услуги: позициониране, моментна снимка на пазара, матрица от 12 идеи по фунията, два готови Instagram материала и план за измерване.",
  oneLiner: "Съдържание, което води собственика от поста до потвърдената заявка.",
  tags: ["Контент мениджмънт", "Позициониране", "Съдържателни стълбове", "Instagram"],
  projectType: "Стратегически портфолио проект · SoftUni Digital",
  projectStatus:
    "Рамка и примерни материали за собствената ми марка. Показателите и A/B тестовете са план за измерване; не се отчитат резултати.",
  role: "Контент стратег: позициониране, контент програма, копирайтинг, дизайн на материалите",
  tools:
    "Instagram (карусел, статичен пост, Reels), имейл, LinkedIn, сайт портфолио, A/B тест в Meta Ads",
  goal: "Да помогне на малки местни бизнеси за услуги да превръщат онлайн интереса в запитвания и резервации чрез съдържание, което показва къде се губи интересът и какво да се поправи първо.",
  deliverables: [
    "Позициониране и пазарна снимка",
    "Brand Core Map (Мъдрецът)",
    "Матрица 3 × 4",
    "2 Instagram материала",
    "План за измерване и A/B тест",
  ],
  sections: [
    {
      label: "Заданието",
      title: "Интерес, който не стига до записване",
      blocks: [
        {
          t: "lead",
          text: "Малките бизнеси за услуги получават гледания и реакции, но запитванията идват непостоянно. Собственикът обикновено отговаря сам на съобщенията и няма време да проверява всеки канал. PN Digital Services намира къде се губи този интерес и го поправя стъпка по стъпка.",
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
              v: "Директно: чрез портфолиото, социалните мрежи и разговор със собственика.",
            },
            {
              k: "Модел за приходи",
              v: "Еднократно плащане за одит или проект; месечна такса при текуща работа.",
            },
            {
              k: "Пазар",
              v: "Начален фокус България. Дистанционна работа в страната и лични срещи в София.",
            },
            {
              k: "Целеви клиент",
              v: "Собственик на местен бизнес за услуги с екип от 2–5 души. Вече публикува и получава реакции, но запитванията са непостоянни. Търси конкретна промяна, която може да приложи и проследи.",
            },
          ],
        },
        {
          t: "callout",
          label: "Позициониране",
          text: "Xplora предлага консултации за малки бизнеси, а Netpeak представя SEO услуги с публични казуси. PN Digital Services е развиваща се лична марка, която печели първите си проекти чрез директен контакт и одит с ясен обхват. Разликата: фокус върху един проблем по пътя до запитването и конкретни поправки по приоритет. Предизвикателството: да изгради доверие с портфолио и проверими примери.",
        },
        {
          t: "p",
          text: "Защо тази марка: тя е моя. Вече развивам портфолио и публикувам образователно съдържание за маркетинг и исках да го превърна в практична серия за собственици, които усещат, че губят потенциални клиенти онлайн.",
        },
      ],
    },
    {
      label: "Моментна снимка на пазара",
      title: "Три прозрения, които оформят офертата",
      blocks: [
        {
          t: "cards",
          items: [
            {
              meta: "Пазар и конкуренти",
              title: "Празнина под големите агенции",
              body: "Xplora и Netpeak покриват широки консултации и специализирано SEO. Празнината са екипи от 2–5 души с ограничен бюджет и един спешен проблем, например отпадане при онлайн записване. За тях: еднократен одит с предварително уговорена цена и срок до три работни дни, с три поправки по приоритет и показател за всяка.",
            },
            {
              meta: "Аудитория · работна хипотеза",
              title: "Две минути от телефона",
              body: "Собственикът вижда разликата между гледанията и реалните записвания, но няма време да проверява всеки канал. Би отделил две минути за проверка от телефона си, ако знае точно какво да натисне и как да разпознае проблема.",
            },
            {
              meta: "Възможност",
              title: "Целият път на клиента",
              body: "Да показвам целия път от конкретен пост до потвърдена заявка. Всяка проверка завършва с една поправка и показател за проследяване. Следващата стъпка е одит с три промени по приоритет.",
            },
          ],
        },
        {
          t: "p",
          text: "Източници: Xplora, „Консултация за бизнеси“; Netpeak, „SEO услуги“.",
        },
      ],
    },
    {
      label: "Brand Core Map",
      title: "Мъдрецът: обяснява, проверява, приоритизира",
      blocks: [
        {
          t: "callout",
          label: "Архетип · Мъдрецът",
          text: "Марката обяснява проблема на разбираем език, показва как да бъде проверен и аргументира коя промяна си струва да се направи първо. Без шум и без обещания: диагноза и следваща стъпка.",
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
              body: "За да може собственикът да вижда къде губи интерес по пътя към записването и да решава къде да вложи ограниченото си време.",
            },
            {
              meta: "What · Какво",
              title: "Одит и план с промени",
              body: "Одит на пътя от съдържанието до заявката и план с конкретни промени в посланието, страницата или формата.",
            },
            {
              meta: "How · Как",
              title: "От телефона на клиента, по ефект",
              body: "Преминавам през стъпките от телефона на клиента, подреждам проблемите според ефекта и усилието за поправка и за всяка промяна посочвам показател за проверка.",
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
      label: "Мини контент програма",
      title: "3 стълба × 4 етапа от пътя на клиента",
      blocks: [
        {
          t: "p",
          text: "Всеки стълб има по една тема за всеки етап, със собствен формат и канал. Instagram носи обхвата, имейлът задържа клиентите, а сайтът портфолио (споделен в LinkedIn) дава по-задълбочените доказателства.",
        },
        {
          t: "table",
          head: ["Стълб", "Awareness", "Consideration", "Decision", "Loyalty"],
          rows: [
            [
              "От интерес до заявка: проверки на пътя до записването",
              "Имаш гледания, а заявките са малко? Три проверки · Карусел, Instagram",
              "Линк към форма или лично съобщение? · Видео сравнение, Reels",
              "Какво включва одитът на запитванията? · Статичен пост, Instagram",
              "Къде спират новите заявки този месец? · Месечен отчет, имейл",
            ],
            [
              "Локална видимост: проверки в Google и Maps",
              "Появяваш ли се при „услуга + квартал“? · Видео, Reels",
              "Какво да провериш в Google Business Profile? · Чеклист карусел, Instagram",
              "Как изглежда планът след локален SEO одит? · Примерен отчет, сайт портфолио (трафик от LinkedIn)",
              "Какво да обновиш в профила преди празници? · Чеклист, имейл",
            ],
            [
              "Работа със запитвания: отговор и проследяване",
              "Какво се случва със заявките след работно време? · Карусел, Instagram",
              "Автоматичен отговор или лично потвърждение? · Видео сравнение, Reels",
              "Какво става след заявката? Демо в три стъпки · Пост с демо, Instagram + разширено демо в сайта, споделено в LinkedIn",
              "Кои заявки още чакат отговор и какво да направиш? · Персонализиран чеклист, имейл",
            ],
          ],
        },
      ],
    },
    {
      label: "Създаване на съдържание",
      title: "Материал 1 · Карусел: „Имаш гледания, а заявките са малко?“",
      blocks: [
        {
          t: "keyValue",
          rows: [
            { k: "Стълб · етап", v: "От интерес до заявка · Awareness" },
            { k: "Формат", v: "Instagram карусел, 4 вертикални слайда (1080 × 1350 px)" },
            {
              k: "Цел",
              v: "Собственикът да разпознае къде интересът може да се губи и да провери сам пътя от телефона си.",
            },
            {
              k: "Очаквано действие",
              v: "Да запази карусела и да направи проверките преди следващата си публикация.",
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
      label: "Създаване на съдържание",
      title: "Материал 2 · Статичен пост: „Какво става след заявката?“",
      blocks: [
        {
          t: "keyValue",
          rows: [
            { k: "Стълб · етап", v: "Работа със запитвания · Decision" },
            { k: "Формат", v: "Статична квадратна публикация за Instagram (1080 × 1080 px)" },
            {
              k: "Цел",
              v: "Собственикът да прецени дали процесът би му помогнал да отговаря навреме и да поиска демонстрация.",
            },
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
      label: "План за измерване",
      title: "Една основна метрика за материал, една променлива за тест",
      blocks: [
        {
          t: "table",
          head: ["", "Материал 1 · Карусел", "Материал 2 · Статичен пост"],
          rows: [
            [
              "Цел",
              "Да достигне до собственици с гледания, но малко заявки, и да ги насърчи да запазят проверките",
              "Да донесе квалифицирани запитвания за демо от собственици, които вече приемат онлайн записвания",
            ],
            [
              "Основна метрика",
              "Дял на запазванията = (запазвания ÷ достигнати акаунти) × 100",
              "Квалифицирани разговори на 1000 достигнати акаунта",
            ],
            [
              "Допълнителни метрики",
              "Обхват, споделяния",
              "Общ брой разговори с „ДЕМО“ и дял на квалифицираните (по тип бизнес, действащ канал за записване, интерес към демо)",
            ],
            [
              "При слаб резултат",
              "Добър обхват, малко запазвания → по-конкретни примери, напр. как изглежда ясно потвърждение след изпращане на формата",
              "Много съобщения от неподходящи бизнеси → въпросът „Вече приемаш записвания онлайн?“ отива в основното заглавие",
            ],
            [
              "A/B тест в Meta Ads",
              "Две корици: „Имаш гледания, а заявките са малко?“ срещу „Провери за 2 минути къде губиш заявки“. Аудиторията се разделя на случаен принцип; слайдове, текст, бюджет и период са еднакви. Сравнявам дела на запазванията.",
              "Променям само призива: „Пиши «ДЕМО» на лично“ срещу „Виж пример за твоя бизнес. Пиши «ДЕМО».“ Сравнявам квалифицираните разговори на 1000 достигнати акаунта по рекламен вариант.",
            ],
          ],
        },
        {
          t: "callout",
          label: "Статус",
          text: "Планирани метрики и тестове. Не е пускан платен тест и не се отчитат резултати.",
        },
      ],
    },
  ],
  takeaways: [
    "Тясното позициониране прави съдържанието конкретно: един проблем (интерес, загубен по пътя до записването) движи всички стълбове.",
    "Матрицата „стълб × етап“ пази баланса между обхват, доверие и конверсия.",
    "Всеки материал има една задача и едно действие: запази или пиши „ДЕМО“.",
    "Всеки A/B тест променя една променлива и се оценява по метриката, свързана с целта на материала.",
  ],
  closing:
    "Контент мениджмънтът не е планиране на публикации. Той е решението какво трябва да направи читателят след всеки материал и как ще разберем, че е сработило.",
};
