import type { StudyPage } from "./solBor";

// Source: "SEO Audits 001 — Dental Clinic" (PDF). Simulated case adapted from Real World App's
// Daily Puzzle; the audit plan and the illustrative calculations are Presiyan's.

const audit001En: StudyPage = {
  eyebrow: "SEO Audit 001 · Local Search · Simulated Case",
  subtitle:
    "Organic traffic to a dental clinic rose 60% in three months, yet bookings and revenue from search barely moved. What to check first, how to trace search to appointment, and whether SEO pays for itself.",
  status:
    "Simulated case adapted from Real World App's Daily Puzzle. The audit plan and the illustrative calculations are mine; actual visit counts were not provided, so traffic is shown as an index and the money figures only illustrate the method.",
  meta: [
    ["Situation", "Dental clinic · organic traffic +60%, bookings flat"],
    ["Focus", "Search intent and the search-to-revenue funnel"],
    ["Tools", "Google Search Console, GA4, CRM & POS records"],
    ["Series", "Business Mastery"],
  ],
  tags: ["SEO", "Local search", "Search intent", "GSC", "GA4", "ROI"],
  headline: [{ value: "+60%", label: "Organic traffic in the case, 3 months (index 100 → 160)" }],
  sections: [
    {
      label: "01 · The situation",
      title: "More traffic, flat revenue",
      blocks: [
        {
          t: "p",
          text: "Over three months, a dental clinic saw organic traffic rise by 60%, yet bookings and revenue from search barely moved. Enquiries about high-value treatments like implants stayed flat. What do you check first?",
        },
        {
          t: "callout",
          label: "First check · Search intent",
          text: "Were the new visitors looking to book? Find the pages that gained clicks, then check whether those pages brought the practice more local enquiries and confirmed bookings.",
        },
      ],
    },
    {
      label: "02 · The audit plan",
      title: "From search to appointment",
      blocks: [
        {
          t: "p",
          text: "Start with two comparable periods. Use the same definition of an organic visit and allow equal time for patients to book and pay.",
        },
        {
          t: "flow",
          items: [
            {
              title: "GSC · Find the pages that gained clicks",
              body: "Sort pages by the change in clicks, review the queries behind the largest gains, and separate general questions from searches for local treatment.",
            },
            {
              title: "GA4 · Check what visitors did next",
              body: "Filter to organic sessions; per landing page compare visits, booking starts and completed bookings. Test the form on mobile and make sure each booking counts once.",
            },
            {
              title: "CRM & POS · Reconcile bookings with payments",
              body: "Match online bookings and tracked calls to appointments, count each patient once, check attendance and collected revenue, and flag bookings with an unknown source.",
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Scenario A · Informational (“why do my gums bleed”)",
              items: [
                "Where the article discusses gum care, add a “Book a gum assessment” link to the periodontal care booking page.",
                "Track completed bookings.",
              ],
            },
            {
              title: "Scenario B · Transactional (“dentist near me”)",
              items: [
                "Check available slots and test a mobile form with at most three fields.",
                "Track confirmed bookings per 100 organic sessions.",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "03 · Does SEO pay for itself?",
      title: "The unit economics, step by step",
      blocks: [
        {
          t: "keyValue",
          title: "Illustrative month · assumes all 12 bookings are new patients who attend and pay",
          rows: [
            { k: "Bookings", v: "300 organic visits × 4% booking rate = 12 bookings" },
            { k: "Revenue", v: "12 patients × £250 per treatment = £3,000 a month" },
            { k: "Revenue per £ spent", v: "£3,000 ÷ £1,000 monthly SEO fee = 3×" },
            {
              k: "ROI after treatment costs",
              v: "(£3,000 − £1,200 − £1,000) ÷ £1,000 = 80%, if all £3,000 is additional revenue",
            },
            {
              k: "Paid search benchmark",
              v: "£4,000 attributed revenue ÷ £1,000 in Google Ads = 4× ROAS",
            },
          ],
        },
        {
          t: "p",
          text: "Estimate first how much revenue the clinic would have earned without SEO. While organic rankings improve, test local ads for “dentist near me” and “emergency dentist” when the clinic has open slots, and track paid bookings separately so the same patient is not counted twice.",
        },
      ],
    },
  ],
  closingTitle: "Traffic up, bookings flat?",
  closing:
    "I audit the whole path from search query to paid appointment, so SEO is judged on bookings and revenue, not on visits.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Audit PDF",
};

const audit001Bg: StudyPage = {
  eyebrow: "SEO одит 001 · Локално търсене · Симулиран казус",
  subtitle:
    "Органичният трафик на стоматологична клиника расте с 60% за три месеца, но записванията и приходите от търсене почти не се променят. Какво да се провери първо, как да се проследи пътят от търсенето до часа при зъболекаря и дали SEO се изплаща.",
  status:
    "Симулиран казус, адаптиран от Daily Puzzle на Real World App. Планът за одит и примерните изчисления са мои; реалният брой посещения не е даден, затова трафикът е показан като индекс, а сумите само илюстрират метода.",
  meta: [
    ["Ситуация", "Стоматологична клиника · органичен трафик +60%, записванията без промяна"],
    ["Фокус", "Намерение при търсене и пътят от търсене до приход"],
    ["Инструменти", "Google Search Console, GA4, данни от CRM и касата"],
    ["Поредица", "Business Mastery"],
  ],
  tags: ["SEO", "Локално търсене", "Намерение при търсене", "GSC", "GA4", "ROI"],
  headline: [
    { value: "+60%", label: "Органичен трафик по условие на казуса, 3 месеца (индекс 100 → 160)" },
  ],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Повече трафик, същите приходи",
      blocks: [
        {
          t: "p",
          text: "За три месеца органичният трафик на стоматологична клиника се увеличава с 60%, но записванията и приходите от търсене почти не помръдват. Запитванията за скъпи процедури като импланти остават същите. Какво проверяваш първо?",
        },
        {
          t: "callout",
          label: "Първа проверка · Намерение при търсене",
          text: "Дали новите посетители са търсили да се запишат? Намираш страниците, които са получили повече кликове, и проверяваш дали те са донесли повече местни запитвания и потвърдени часове.",
        },
      ],
    },
    {
      label: "02 · Планът за одит",
      title: "От търсенето до часа при зъболекаря",
      blocks: [
        {
          t: "p",
          text: "Започваш с два сравними периода. Използваш едно и също определение за органично посещение и оставяш еднакво време пациентите да се запишат и да платят.",
        },
        {
          t: "flow",
          items: [
            {
              title: "GSC · Страниците с повече кликове",
              body: "Подреждаш страниците по промяната в кликовете, преглеждаш заявките зад най-големите ръстове и отделяш общите въпроси от търсенията за местно лечение.",
            },
            {
              title: "GA4 · Какво правят посетителите след това",
              body: "Филтрираш органичните сесии и за всяка входна страница сравняваш посещения, започнати и завършени записвания. Тестваш формата на телефон и проверяваш, че всяко записване се брои веднъж.",
            },
            {
              title: "CRM и каса · Записванията срещу плащанията",
              body: "Свързваш онлайн записванията и проследените обаждания с реалните часове, броиш всеки пациент веднъж, проверяваш дали е дошъл и колко е платил и отбелязваш записвания с неизвестен източник.",
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Сценарий A · Информационно търсене („защо ми кървят венците“)",
              items: [
                "Там, където статията говори за грижа за венците, добавяш линк „Запиши преглед на венците“ към страницата за записване за пародонтология.",
                "Следиш завършените записвания.",
              ],
            },
            {
              title: "Сценарий B · Търсене с цел записване („зъболекар наблизо“)",
              items: [
                "Проверяваш свободните часове и тестваш форма за телефон с най-много три полета.",
                "Следиш потвърдените записвания на 100 органични сесии.",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "03 · Изплаща ли се SEO?",
      title: "Икономиката, стъпка по стъпка",
      blocks: [
        {
          t: "keyValue",
          title:
            "Примерен месец · приема се, че и 12-те записвания са нови пациенти, които идват и плащат",
          rows: [
            { k: "Записвания", v: "300 органични посещения × 4% записвания = 12 записвания" },
            { k: "Приходи", v: "12 пациенти × £250 на лечение = £3 000 на месец" },
            { k: "Приход на £ разход", v: "£3 000 ÷ £1 000 месечна такса за SEO = 3×" },
            {
              k: "ROI след разходите за лечение",
              v: "(£3 000 − £1 200 − £1 000) ÷ £1 000 = 80%, ако всичките £3 000 са допълнителен приход",
            },
            {
              k: "Сравнение с платено търсене",
              v: "£4 000 приписан приход ÷ £1 000 в Google Ads = 4× ROAS",
            },
          ],
        },
        {
          t: "p",
          text: "Първо прецени колко приход клиниката би имала и без SEO. Докато органичните позиции се подобряват, тествай местни реклами за „зъболекар наблизо“ и „спешен зъболекар“, когато има свободни часове, и следи платените записвания отделно, за да не броиш един пациент два пъти.",
        },
      ],
    },
  ],
  closingTitle: "Трафикът расте, а записванията не?",
  closing:
    "Одитирам целия път от заявката в търсачката до платения час, така че SEO се оценява по записвания и приходи, а не по посещения.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж одита (PDF)",
};

export const seoAudit001 = { en: audit001En, bg: audit001Bg };

// Source: "SEO Audits 002 — Customer Retention" (PDF). Simulated lifecycle case; the audit framework
// and the illustrative calculations are Presiyan's.

const audit002En: StudyPage = {
  eyebrow: "SEO Audit 002 · Customer Lifecycle · Simulated Case",
  subtitle:
    "A landscaping and garden maintenance business wins new customers, but few rebook after their first visit. More acquisition alone will not fix retention: what happens after that first visit, and how SEO, email, ads and sales turn it into the next booking.",
  status:
    "Simulated lifecycle case. The audit framework and the illustrative calculations are mine; the £120 visit value, three visits, margin and acquisition cost are assumptions, not client data.",
  meta: [
    ["Situation", "Landscaping & garden maintenance · first bookings, few repeat visits"],
    ["Focus", "Retention and the path from discovery to repeat revenue"],
    ["Channels", "SEO, email, Meta Ads retargeting, sales follow-up, CRM"],
    ["Series", "Business Mastery"],
  ],
  tags: ["Retention", "Customer lifecycle", "CLV", "Email", "Retargeting", "Local SEO"],
  headline: [],
  sections: [
    {
      label: "01 · The situation",
      title: "First booking. No second visit.",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Discovery", body: "Organic search and relevant ads" },
            { title: "First visit", body: "The customer books garden care" },
            { title: "Repeat", body: "A seasonal reminder and a repeat visit" },
          ],
        },
        {
          t: "callout",
          label: "First check · Retention",
          text: "Why are customers not returning? Segment past customers by service and last visit date, find the natural seasonal intervals, and test personalised follow-ups instead of sending the same promotion to everyone.",
        },
      ],
    },
    {
      label: "02 · Four decisions",
      title: "Each one covers a part of the customer's year",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Email · seasonal follow-up",
              body: "Follow up based on the last service: a spring lawn-care customer may need an autumn reminder, a garden design client ongoing maintenance. No daily generic promotions.",
              meta: "Past clients",
            },
            {
              title: "CLV · £360",
              body: "£120 a visit × three seasonal visits = £360 across the relationship. This is revenue-based CLV, not profit, acquisition cost or ad spend.",
              meta: "Customer value",
            },
            {
              title: "Meta Ads · retarget interest",
              body: "Retarget people who viewed a seasonal service page with that same service, exclude recently booked customers, and measure confirmed bookings rather than clicks.",
              meta: "Maintenance",
            },
            {
              title: "Sales · find the next need",
              body: "Follow up after each visit: satisfaction, timing, related work. Offer a relevant service instead of blanket discounts or only chasing new prospects.",
              meta: "Existing clients",
            },
          ],
        },
      ],
    },
    {
      label: "03 · The retention audit",
      title: "Measure the value after the click",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Data · seasonal searches to rebookings",
              body: "Map queries like “autumn lawn care” to dedicated service pages and compare organic customers' repeat rates in the CRM.",
            },
            {
              title: "Test · season-based sequences",
              body: "Link permitted reminders to those pages; track rebookings, unsubscribes and lift against a holdout group.",
            },
            {
              title: "Sales · a follow-up process",
              body: "Set follow-up dates, log garden needs, record repeat revenue, and deduplicate bookings across CRM and ad reports.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "Customer economics · illustrative assumptions",
          rows: [
            { k: "CLV (revenue)", v: "£120 × 3 visits = £360" },
            { k: "Contribution at a 40% margin", v: "£360 × 40% = £144" },
            { k: "After £60 acquisition cost", v: "£144 − £60 = £84 before overhead" },
            { k: "One visit only", v: "£48 contribution, £12 short of the acquisition cost" },
          ],
        },
        {
          t: "p",
          text: "CLV is not profit. One visit does not pay back what it cost to win the customer, which is why the second booking matters more than another new one.",
        },
      ],
    },
  ],
  closingTitle: "One visit is a start. Build the next booking.",
  closing:
    "I connect what SEO and ads bring in with what email, sales and the CRM do after the first visit, so retention is measured in repeat bookings.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Audit PDF",
};

const audit002Bg: StudyPage = {
  eyebrow: "SEO одит 002 · Жизнен цикъл на клиента · Симулиран казус",
  subtitle:
    "Фирма за озеленяване и поддръжка на градини привлича нови клиенти, но малко от тях се записват отново след първото посещение. Повече реклама сама по себе си няма да оправи задържането: какво се случва след първото посещение и как SEO, имейл, реклами и продажби го превръщат в следващо записване.",
  status:
    "Симулиран казус за жизнения цикъл на клиента. Рамката на одита и примерните изчисления са мои; стойността от £120 на посещение, трите посещения, маржът и цената за привличане са допускания, а не данни от клиент.",
  meta: [
    ["Ситуация", "Озеленяване и поддръжка на градини · първи записвания, малко повторни"],
    ["Фокус", "Задържане и пътят от откриването до повторния приход"],
    ["Канали", "SEO, имейл, ретаргетинг в Meta Ads, проследяване от продажби, CRM"],
    ["Поредица", "Business Mastery"],
  ],
  tags: ["Задържане", "Жизнен цикъл на клиента", "CLV", "Имейл", "Ретаргетинг", "Локално SEO"],
  headline: [],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Първо записване. Второ посещение няма.",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Откриване", body: "Органично търсене и релевантни реклами" },
            { title: "Първо посещение", body: "Клиентът записва поддръжка на градината" },
            { title: "Повторно", body: "Сезонно напомняне и ново посещение" },
          ],
        },
        {
          t: "callout",
          label: "Първа проверка · Задържане",
          text: "Защо клиентите не се връщат? Разделяш досегашните клиенти по услуга и дата на последното посещение, намираш естествените сезонни интервали и тестваш лични напомняния, вместо една и съща промоция за всички.",
        },
      ],
    },
    {
      label: "02 · Четири решения",
      title: "Всяко покрива част от годината на клиента",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Имейл · сезонно напомняне",
              body: "Напомняш според последната услуга: клиент с пролетна грижа за тревата може да има нужда от есенно напомняне, а клиент с проект за градина — от редовна поддръжка. Без ежедневни общи промоции.",
              meta: "Досегашни клиенти",
            },
            {
              title: "CLV · £360",
              body: "£120 на посещение × три сезонни посещения = £360 за цялата връзка с клиента. Това е стойност по приходи, а не печалба, цена за привличане или рекламен разход.",
              meta: "Стойност на клиента",
            },
            {
              title: "Meta Ads · ретаргетинг на интерес",
              body: "Показваш на хора, разгледали сезонна услуга, същата услуга, изключваш наскоро записаните и мериш потвърдени записвания, а не кликове.",
              meta: "Поддръжка",
            },
            {
              title: "Продажби · следващата нужда",
              body: "Свързваш се след всяко посещение: доволство, време, свързана работа. Предлагаш подходяща услуга вместо общи отстъпки или само търсене на нови клиенти.",
              meta: "Настоящи клиенти",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Одитът за задържане",
      title: "Мери стойността след клика",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Данни · от сезонни търсения до повторни записвания",
              body: "Свързваш заявки като „есенна грижа за тревата“ със специални страници за услугите и сравняваш колко често се връщат органичните клиенти в CRM.",
            },
            {
              title: "Тест · последователности по сезон",
              body: "Свързваш разрешените напомняния с тези страници и следиш повторните записвания, отписванията и ефекта спрямо контролна група.",
            },
            {
              title: "Продажби · процес за проследяване",
              body: "Задаваш дати за обаждане, записваш нуждите на градината, отчиташ повторния приход и махаш дублираните записвания между CRM и рекламните отчети.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "Икономика на клиента · примерни допускания",
          rows: [
            { k: "CLV (по приходи)", v: "£120 × 3 посещения = £360" },
            { k: "Принос при 40% марж", v: "£360 × 40% = £144" },
            { k: "След £60 за привличане", v: "£144 − £60 = £84 преди общите разходи" },
            { k: "Само едно посещение", v: "£48 принос, с £12 по-малко от цената за привличане" },
          ],
        },
        {
          t: "p",
          text: "CLV не е печалба. Едно посещение не връща парите, похарчени за спечелване на клиента, затова второто записване е по-важно от още едно ново.",
        },
      ],
    },
  ],
  closingTitle: "Едно посещение е начало. Изгради следващото записване.",
  closing:
    "Свързвам това, което носят SEO и рекламите, с това, което имейлът, продажбите и CRM правят след първото посещение, така че задържането се мери в повторни записвания.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж одита (PDF)",
};

export const seoAudit002 = { en: audit002En, bg: audit002Bg };

// Source: "SEO Audits 003 — Referral Growth" (PDF). Simulated case adapted from Real World App's
// Daily Puzzle; the audit plan and the illustrative calculations are Presiyan's.

const audit003En: StudyPage = {
  eyebrow: "SEO Audit 003 · Referrals & Branded Search · Simulated Case",
  subtitle:
    "An SEO agency does good work, but clients rarely introduce it to others. When they do, the prospect may Google its name before replying. How to earn the introduction and make sure search backs it up.",
  status:
    "Simulated case adapted from Real World App's Daily Puzzle. The audit plan and the illustrative calculations are mine; the introductions, close rate, fee, margin and rewards are assumptions, not client results.",
  meta: [
    ["Situation", "SEO agency · happy clients, few referrals"],
    ["Focus", "The path from introduction to branded search to signed client"],
    ["Tools", "Google Search Console, GA4, Business Profile, CRM"],
    ["Series", "Business Mastery"],
  ],
  tags: ["Branded search", "Referrals", "Partnerships", "Link building", "GSC", "CRM"],
  headline: [],
  sections: [
    {
      label: "01 · The situation",
      title: "Happy clients. No referrals.",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Trust", body: "The client is happy with the results" },
            { title: "Introduction", body: "The client introduces a company they know" },
            { title: "Search & book", body: "The prospect Googles the agency, then books" },
          ],
        },
        {
          t: "callout",
          label: "First check · Branded search",
          text: "What does a referred prospect see? Google the agency's name in a private window and look for a clear homepage, recent reviews and a relevant case study. Then list the happy clients nobody has asked for an introduction.",
        },
      ],
    },
    {
      label: "02 · Four decisions",
      title: "Earn the introduction, then back it up in search",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Ask after a proven result",
              body: "Launch a referral programme with a clear incentive and ask right after a strong 90-day report. Request a Google review separately, with no reward attached.",
              meta: "Referrals",
            },
            {
              title: "Follow up with one useful finding",
              body: "After an event, write personally about what you discussed and add one specific observation, such as a service page missing from Google. No instant proposal, no bulk mailing list.",
              meta: "Networking",
            },
            {
              title: "Send proof with the introduction",
              body: "Ask the client to introduce you and get permission to make contact. Give them one link to forward: a case study from the prospect's sector.",
              meta: "Introduction",
            },
            {
              title: "Build search assets with partners",
              body: "Team up with web designers and developers who serve the same clients. Co-write a niche guide that earns introductions, visits and relevant links.",
              meta: "Partners",
            },
          ],
        },
      ],
    },
    {
      label: "03 · The referral audit",
      title: "Audit the path to “yes”",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Brand SERP · own page one for your name",
              body: "Check the homepage, Business Profile, reviews and case studies, and track branded queries in Search Console.",
            },
            {
              title: "Partners · measure links and referral visits",
              body: "List partner pages that link to you, compare their visits and enquiries in GA4, and fix broken links.",
            },
            {
              title: "CRM · record who referred each enquiry",
              body: "Ask “Who recommended us?” and “Did you look us up?”, then log referrer, date and outcome.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "Referral economics · illustrative assumptions",
          rows: [
            { k: "New clients", v: "10 introductions × 20% = 2" },
            { k: "Revenue over three months", v: "2 × £500 × 3 = £3,000" },
            { k: "Contribution at a 40% margin", v: "£3,000 × 40% = £1,200" },
            { k: "After two £100 referral rewards", v: "£1,200 − £200 = £1,000" },
          ],
        },
        {
          t: "p",
          text: "The remaining £1,000 is before overhead and the time spent networking.",
        },
      ],
    },
  ],
  closingTitle: "Would your search results win the referral?",
  closing:
    "I check what a recommended prospect finds when they search for you, and connect introductions, partner links and branded queries to signed clients.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Audit PDF",
};

const audit003Bg: StudyPage = {
  eyebrow: "SEO одит 003 · Препоръки и търсене по име · Симулиран казус",
  subtitle:
    "SEO агенция работи добре, но клиентите ѝ рядко я препоръчват. А когато го направят, човекът отсреща може да потърси името ѝ в Google, преди да отговори. Как се печели препоръката и как търсенето да я потвърди.",
  status:
    "Симулиран казус, адаптиран от Daily Puzzle на Real World App. Планът за одит и примерните изчисления са мои; броят запознанства, успеваемостта, таксата, маржът и наградите са допускания, а не резултати на клиент.",
  meta: [
    ["Ситуация", "SEO агенция · доволни клиенти, малко препоръки"],
    ["Фокус", "Пътят от запознанството през търсенето по име до подписания клиент"],
    ["Инструменти", "Google Search Console, GA4, Business Profile, CRM"],
    ["Поредица", "Business Mastery"],
  ],
  tags: ["Търсене по име", "Препоръки", "Партньорства", "Линк билдинг", "GSC", "CRM"],
  headline: [],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Доволни клиенти. Никакви препоръки.",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Доверие", body: "Клиентът е доволен от резултатите" },
            { title: "Запознанство", body: "Клиентът те свързва с фирма, която познава" },
            {
              title: "Търсене и среща",
              body: "Човекът проверява агенцията в Google и записва среща",
            },
          ],
        },
        {
          t: "callout",
          label: "Първа проверка · Търсене по име",
          text: "Какво вижда човек, на когото са те препоръчали? Потърси името на агенцията в частен прозорец и провери за ясна начална страница, скорошни отзиви и подходящ казус. После направи списък на доволните клиенти, които никой не е молил за препоръка.",
        },
      ],
    },
    {
      label: "02 · Четири решения",
      title: "Спечели препоръката и я потвърди в търсачката",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Помоли след доказан резултат",
              body: "Пускаш програма за препоръки с ясен стимул и питаш веднага след силен 90-дневен отчет. Отзив в Google искаш отделно и без награда.",
              meta: "Препоръки",
            },
            {
              title: "Пиши с една полезна находка",
              body: "След събитие пишеш лично за това, което сте обсъдили, и добавяш едно конкретно наблюдение, например страница за услуга, която липсва в Google. Без моментална оферта и без масов списък.",
              meta: "Нетуъркинг",
            },
            {
              title: "Прати доказателство със запознанството",
              body: "Молиш клиента да ви запознае и взимаш разрешение за контакт. Даваш му един линк за препращане: казус от бранша на новия човек.",
              meta: "Запознанство",
            },
            {
              title: "Създай съдържание за търсачката с партньори",
              body: "Работиш с уеб дизайнери и разработчици, които обслужват същите клиенти. Пишете заедно нишово ръководство, което носи запознанства, посещения и подходящи линкове.",
              meta: "Партньори",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Одитът на препоръките",
      title: "Провери пътя до „да“",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Резултати по име · първата страница да е твоя",
              body: "Проверяваш началната страница, Business Profile, отзивите и казусите и следиш търсенията по име в Search Console.",
            },
            {
              title: "Партньори · линкове и посещения",
              body: "Описваш партньорските страници, които водят към теб, сравняваш посещенията и запитванията от тях в GA4 и поправяш счупените линкове.",
            },
            {
              title: "CRM · кой е препоръчал всяко запитване",
              body: "Питаш „Кой ни препоръча?“ и „Потърсихте ли ни?“ и записваш кой е препоръчал, датата и резултата.",
            },
          ],
        },
        {
          t: "keyValue",
          title: "Сметката на препоръките · примерни допускания",
          rows: [
            { k: "Нови клиенти", v: "10 запознанства × 20% = 2" },
            { k: "Приход за три месеца", v: "2 × £500 × 3 = £3,000" },
            { k: "Принос при марж 40%", v: "£3,000 × 40% = £1,200" },
            { k: "След две награди по £100", v: "£1,200 − £200 = £1,000" },
          ],
        },
        {
          t: "p",
          text: "Оставащите £1,000 са преди режийните разходи и времето за нетуъркинг.",
        },
      ],
    },
  ],
  closingTitle: "Биха ли резултатите в Google спечелили препоръката?",
  closing:
    "Проверявам какво намира препоръчаният човек, когато те потърси, и свързвам запознанствата, партньорските линкове и търсенията по име с подписани клиенти.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж одита (PDF)",
};

export const seoAudit003 = { en: audit003En, bg: audit003Bg };
