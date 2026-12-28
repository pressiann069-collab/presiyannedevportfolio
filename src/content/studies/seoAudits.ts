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

// Source: "Business Mastery 004 — From Enquiry to Paying Customer" (PDF). Practice case; the four problems
// come from a Business Mastery daily exercise, the company, figures and rules are Presiyan's examples.

const mastery004En: StudyPage = {
  eyebrow: "Business Mastery 004 · Sales Pipeline · Practice Case",
  subtitle:
    "A service company gets 100 enquiries a week from Google Ads and has no clear way to handle them. Conversations are forgotten, proposals go unanswered, and nobody knows which ads bring in paying customers.",
  status:
    "Practice case. The four problems come from a Business Mastery daily exercise; the company, the figures and the proposed rules are my own examples. Nothing here has been implemented for a client.",
  meta: [
    ["Situation", "Service company · 100 enquiries a week, no clear process"],
    ["Focus", "The path from enquiry to paying customer"],
    ["Tools", "CRM, Google Ads conversion import"],
    ["Series", "Business Mastery"],
  ],
  tags: ["Sales pipeline", "CRM", "Lead scoring", "Follow-up", "Google Ads", "Conversion tracking"],
  headline: [],
  sections: [
    {
      label: "01 · The recommendation",
      title: "Fix the process before buying more traffic",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Enquiry", body: "Saved with its source" },
            { title: "Qualify", body: "Intent and suitability" },
            { title: "Proposal", body: "Sent and recorded" },
            { title: "Follow-up", body: "Always has a date" },
            { title: "Won or lost", body: "Reason recorded" },
          ],
        },
        {
          t: "table",
          head: ["Problem", "Decision", "Why not the alternative"],
          rows: [
            [
              "Conversations and follow-ups are forgotten",
              "CRM with interactions and next actions",
              "More marketing adds leads to a process that already loses them",
            ],
            [
              "A prospect does not answer a proposal",
              "Relevant follow-up, scheduled and recorded",
              "An instant discount assumes price is the problem before asking",
            ],
            [
              "Too many enquiries to call at once",
              "Prioritise by buying intent and suitability",
              "Alphabetical order or channel says little about who will buy",
            ],
            [
              "Unknown which campaigns bring customers",
              "Conversion tracking tied to sales outcomes",
              "A bigger budget also pays for campaigns that do not work",
            ],
          ],
        },
      ],
    },
    {
      label: "02 · Record and prioritise",
      title: "Call the right people first",
      blocks: [
        {
          t: "callout",
          label: "The one rule",
          text: "No open deal without a next action, a date and an owner.",
        },
        {
          t: "p",
          text: "If the team can call only 40 of 100 new enquiries on the same day, which 40? Intent is high when the person asks for a price, a date or a visit. Suitability is high when the company offers the service, covers the area and fits the budget.",
        },
        {
          t: "table",
          head: ["Group", "Intent and suitability", "Response", "Example week"],
          rows: [
            ["A", "Both high", "Call the same day", "30"],
            ["B", "Only one is high", "Call within two working days", "45"],
            ["C", "Both low", "Helpful email, no call yet", "25"],
          ],
        },
      ],
    },
    {
      label: "03 · Follow up",
      title: "Follow up with a reason",
      blocks: [
        {
          t: "keyValue",
          title: "When a proposal gets no answer",
          rows: [
            { k: "Day 2", v: "Call: check that it arrived and ask what is unclear" },
            { k: "Day 5", v: "Email that answers a concern from the earlier conversation" },
            { k: "Day 10", v: "Ask directly: is it price, timing or another supplier?" },
            {
              k: "Day 20",
              v: "Last message, then close as lost with a reason or set a later date",
            },
          ],
        },
      ],
    },
    {
      label: "04 · Judge the ads",
      title: "By customers, not enquiries",
      blocks: [
        {
          t: "table",
          head: [
            "Example campaign (€1,000 each)",
            "Enquiries",
            "Customers",
            "Cost per enquiry",
            "Cost per customer",
          ],
          rows: [
            ["General search", "50", "2", "€20", "€500"],
            ["Service + city", "25", "5", "€40", "€200"],
          ],
        },
        {
          t: "p",
          text: "General search looks twice as good on cost per enquiry, but costs 2.5 times more per customer. With so few customers this is an early signal, so collect more data before moving the whole budget.",
        },
        {
          t: "keyValue",
          title: "Proposed targets",
          rows: [
            { k: "Open deals with a dated next action", v: "100%" },
            { k: "Group A leads called the same day", v: "At least 90%" },
            { k: "Won deals with a known source", v: "At least 90%" },
            {
              k: "Proposal-to-customer rate, cost per customer",
              v: "Record four weeks first, then set a target",
            },
          ],
        },
      ],
    },
  ],
  closingTitle: "Plenty of enquiries, few customers?",
  closing:
    "I map the path from enquiry to won deal, give every step a date and an owner, and connect sales results back to the ads that produced them.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Case PDF",
};

const mastery004Bg: StudyPage = {
  eyebrow: "Business Mastery 004 · Процес на продажба · Учебен казус",
  subtitle:
    "Фирма за услуги получава 100 запитвания седмично от Google Ads, но няма ясен начин да ги обработва. Разговори се забравят, оферти остават без отговор и никой не знае кои реклами водят плащащи клиенти.",
  status:
    "Учебен казус. Четирите проблема са от ежедневно упражнение на Business Mastery; фирмата, числата и предложените правила са мои примери. Нищо от това не е внедрявано при клиент.",
  meta: [
    ["Ситуация", "Фирма за услуги · 100 запитвания седмично без ясен процес"],
    ["Фокус", "Пътят от запитване до плащащ клиент"],
    ["Инструменти", "CRM, импорт на конверсии в Google Ads"],
    ["Поредица", "Business Mastery"],
  ],
  tags: [
    "Процес на продажба",
    "CRM",
    "Приоритизиране",
    "Последващ контакт",
    "Google Ads",
    "Проследяване на конверсии",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Препоръката",
      title: "Оправи процеса, преди да купуваш още трафик",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Запитване", body: "Записано с източника си" },
            { title: "Квалифициране", body: "Намерение и съвместимост" },
            { title: "Оферта", body: "Изпратена и записана" },
            { title: "Последващ контакт", body: "Винаги с дата" },
            { title: "Спечелена или загубена", body: "Със записана причина" },
          ],
        },
        {
          t: "table",
          head: ["Проблем", "Решение", "Защо не другото"],
          rows: [
            [
              "Разговори и последващи контакти се забравят",
              "CRM с история на разговорите и следващи действия",
              "Повече маркетинг добавя хора към процес, който вече ги губи",
            ],
            [
              "Клиентът не отговаря на оферта",
              "Последващ контакт по същество, с дата и запис",
              "Веднага дадената отстъпка приема, че проблемът е цената, без да си питал",
            ],
            [
              "Твърде много запитвания за едновременно обаждане",
              "Подреждане по намерение за покупка и съвместимост",
              "Азбучният ред или каналът не показват кой ще купи",
            ],
            [
              "Не е ясно кои кампании водят клиенти",
              "Проследяване на конверсии до реалната продажба",
              "По-големият бюджет плаща и за кампаниите, които не работят",
            ],
          ],
        },
      ],
    },
    {
      label: "02 · Запис и приоритет",
      title: "Първо се обади на правилните хора",
      blocks: [
        {
          t: "callout",
          label: "Единственото правило",
          text: "Няма отворена сделка без следващо действие, дата и отговорник.",
        },
        {
          t: "p",
          text: "Ако екипът може да се обади в същия ден само на 40 от 100 нови запитвания, кои 40? Намерението е високо, когато човекът пита за цена, дата или посещение. Съвместимостта е висока, когато фирмата предлага услугата, покрива района и се вписва в бюджета.",
        },
        {
          t: "table",
          head: ["Група", "Намерение и съвместимост", "Действие", "Примерна седмица"],
          rows: [
            ["A", "И двете са високи", "Обаждане в същия ден", "30"],
            ["B", "Само едното е високо", "Обаждане до два работни дни", "45"],
            ["C", "И двете са ниски", "Полезен имейл, засега без обаждане", "25"],
          ],
        },
      ],
    },
    {
      label: "03 · Последващ контакт",
      title: "Пиши отново, когато имаш причина",
      blocks: [
        {
          t: "keyValue",
          title: "Когато офертата остане без отговор",
          rows: [
            { k: "Ден 2", v: "Обаждане: пристигнала ли е офертата и какво не е ясно" },
            { k: "Ден 5", v: "Имейл, който отговаря на притеснение от предишния разговор" },
            { k: "Ден 10", v: "Директен въпрос: цената, моментът или друг доставчик?" },
            {
              k: "Ден 20",
              v: "Последно съобщение, после сделката се затваря с причина или получава по-късна дата",
            },
          ],
        },
      ],
    },
    {
      label: "04 · Оценка на рекламите",
      title: "По клиенти, а не по запитвания",
      blocks: [
        {
          t: "table",
          head: [
            "Примерна кампания (по €1 000)",
            "Запитвания",
            "Клиенти",
            "Цена на запитване",
            "Цена на клиент",
          ],
          rows: [
            ["Общо търсене", "50", "2", "€20", "€500"],
            ["Услуга + град", "25", "5", "€40", "€200"],
          ],
        },
        {
          t: "p",
          text: "Общото търсене изглежда два пъти по-добре по цена на запитване, но клиентът от него струва 2,5 пъти повече. При толкова малко клиенти това е ранен сигнал, затова първо се събират още данни и чак тогава се мести целият бюджет.",
        },
        {
          t: "keyValue",
          title: "Предложени цели",
          rows: [
            { k: "Отворени сделки със следващо действие и дата", v: "100%" },
            { k: "Обаждане до група A в същия ден", v: "Поне 90%" },
            { k: "Спечелени сделки с известен източник", v: "Поне 90%" },
            {
              k: "Дял оферти, станали клиенти, и цена на клиент",
              v: "Първо четири седмици данни, после цел",
            },
          ],
        },
      ],
    },
  ],
  closingTitle: "Много запитвания, малко клиенти?",
  closing:
    "Описвам пътя от запитването до спечелената сделка, давам на всяка стъпка дата и отговорник и свързвам продажбите с рекламите, които са ги довели.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж казуса (PDF)",
};

export const businessMastery004 = { en: mastery004En, bg: mastery004Bg };

// Source: "Business Mastery 005 — Lead Conversion" (PDF). Simulated case built on four quiz scenarios;
// the audit framework and the illustrative calculations are Presiyan's.

const mastery005En: StudyPage = {
  eyebrow: "Business Mastery 005 · Lead Conversion · Simulated Case",
  subtitle:
    "An agency attracts interest but needs more qualified enquiries and stronger sales conversations. How to find where the funnel leaks before buying more traffic, and how to prove that the fix worked.",
  status:
    "Simulated case based on four quiz scenarios. The audit framework and the calculations are illustrative: conversion rates, fees, margin and costs are assumptions, not client results.",
  meta: [
    ["Situation", "Agency · enough interest, too few qualified enquiries"],
    ["Focus", "Search intent, website message and the sales process"],
    ["Tools", "Google Search Console, GA4, CRM"],
    ["Series", "Business Mastery"],
  ],
  tags: ["Lead generation", "CRO", "Search intent", "Sales discovery", "GA4", "CRM", "A/B testing"],
  headline: [],
  sections: [
    {
      label: "01 · The situation",
      title: "More traffic. Not enough enquiries.",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Relevant search", body: "Match landing pages to the buyer's intent" },
            { title: "Clear value", body: "Show the audience, outcome and service" },
            { title: "Sales discovery", body: "Explore needs, fit and objections" },
          ],
        },
        {
          t: "callout",
          label: "The takeaway",
          text: "Find the leak before buying more traffic. “Not enough qualified enquiries” can be a search problem, a page problem or a sales problem, and each has a different owner and a different fix.",
        },
      ],
    },
    {
      label: "02 · Four decisions",
      title: "Start with the prospect's problem",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Ask about current challenges",
              body: "When a prospect is unsure they need an agency, start with goals, channels, bottlenecks and what they have already tried. Offer a solution afterwards.",
              meta: "Discovery",
            },
            {
              title: "Explore what the price is compared against",
              body: "A price objection may mean a budget limit, unclear value or a competing offer. Clarify which before discussing scope or a discount.",
              meta: "Objections",
            },
            {
              title: "“Help ecommerce brands increase sales through better advertising”",
              body: "Names an audience, an outcome and a method. It belongs on pages with commercial intent; an informational article should answer the question first.",
              meta: "Headline",
            },
            {
              title: "Lead with a verified observation",
              body: "Point to an opportunity to improve enquiry conversion instead of sending a generic pitch. Never claim a problem without evidence.",
              meta: "Outreach",
            },
          ],
        },
      ],
    },
    {
      label: "03 · The diagnosis",
      title: "Where is the funnel losing qualified prospects?",
      blocks: [
        {
          t: "table",
          head: ["Leak", "Signals", "First fix", "Owner"],
          rows: [
            [
              "Tracking",
              "CRM enquiries and GA4 leads do not match",
              "Repair the data before judging any channel",
              "Analytics",
            ],
            [
              "Search intent",
              "Low engagement, off-topic queries, poor-fit leads",
              "Re-map queries to pages; improve commercial pages",
              "SEO",
            ],
            [
              "Message or UX",
              "Commercial queries, good engagement, few form starts",
              "Test headline, proof and CTA",
              "CRO",
            ],
            [
              "Form",
              "Many form starts, few submissions",
              "Shorten and test the form on mobile",
              "CRO / Dev",
            ],
            [
              "Follow-up",
              "Good-fit enquiries, but slow replies or no-shows",
              "Set a reply SLA, booking link and reminders",
              "Sales / CRM",
            ],
            [
              "Offer or price",
              "Calls happen, deals stall at the proposal",
              "Log loss reasons; improve discovery and scope",
              "Sales / Owner",
            ],
          ],
        },
        {
          t: "p",
          text: "If two stages leak, fix tracking first, then the stage closest to the sale: it improves the value of every lead the agency already has.",
        },
      ],
    },
    {
      label: "04 · Pipeline economics",
      title: "What are 10 more enquiries worth?",
      blocks: [
        {
          t: "p",
          text: "Illustrative model: with 2,000 organic sessions, moving the valid enquiry rate from 1.5% to 2.0% takes enquiries from 30 to 40.",
        },
        {
          t: "table",
          head: ["Scenario", "Enquiries", "Clients", "CAC", "Payback"],
          rows: [
            ["Baseline", "30", "3.0", "€1,000", "—"],
            ["A · More, same quality", "40", "4.0", "€750", "4 months"],
            ["B · More, lower quality", "40", "3.2", "€938", "Not recovered"],
            ["C · Better sales process only", "30", "4.0", "€750", "4 months"],
            ["D · A and C together", "40", "5.3", "€563", "3.4 months"],
          ],
        },
        {
          t: "p",
          text: "Assumptions: €1,000 monthly retainer for 6 months, 50% gross margin, €3,000 acquisition cost per period and €2,000 per one-off fix. CAC excludes the one-off fixes. Volume is not the win; qualified volume is.",
        },
      ],
    },
    {
      label: "05 · Proof",
      title: "Test the headline before you trust it",
      blocks: [
        {
          t: "keyValue",
          title: "Experiment plan",
          rows: [
            {
              k: "Change",
              v: "Only the headline; same page, same primary CTA, 50/50 split by user",
            },
            { k: "Primary metric", v: "Valid enquiries ÷ organic sessions" },
            { k: "Guardrails", v: "SQL rate, form errors, page speed and organic clicks" },
            { k: "Sample", v: "About 10,800 sessions per variant to detect 1.5% → 2.0%" },
            { k: "Decision", v: "Roll out only if the primary metric wins and the SQL rate holds" },
          ],
        },
        {
          t: "callout",
          label: "Reality check",
          text: "At 2,000 sessions a month, that test takes about 11 months. With low traffic, pool similar pages, test bigger changes and treat a before-and-after result as directional, not proof.",
        },
      ],
    },
  ],
  closingTitle: "Understand the problem. Then sell the solution.",
  closing:
    "I trace the path from search query to signed client, find the stage that leaks and give the fix a clear owner. The PDF adds the discovery questions, objection scripts and tracking plan.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Audit PDF",
};

const mastery005Bg: StudyPage = {
  eyebrow: "Business Mastery 005 · От интерес към запитване · Симулиран казус",
  subtitle:
    "Агенция привлича интерес, но ѝ трябват повече качествени запитвания и по-силни разговори за продажба. Как да се открие къде се губят клиентите, преди да се купува още трафик, и как да се докаже, че промяната работи.",
  status:
    "Симулиран казус по четири сценария от куиз. Рамката за одит и изчисленията са примерни: процентите, таксите, маржът и разходите са допускания, а не резултати на клиент.",
  meta: [
    ["Ситуация", "Агенция · има интерес, но малко качествени запитвания"],
    ["Фокус", "Намерение при търсене, послание на сайта и процес на продажба"],
    ["Инструменти", "Google Search Console, GA4, CRM"],
    ["Поредица", "Business Mastery"],
  ],
  tags: [
    "Генериране на запитвания",
    "CRO",
    "Намерение при търсене",
    "Продажби",
    "GA4",
    "CRM",
    "A/B тест",
  ],
  headline: [],
  sections: [
    {
      label: "01 · Ситуацията",
      title: "Повече трафик. Малко запитвания.",
      blocks: [
        {
          t: "flow",
          items: [
            { title: "Подходящо търсене", body: "Страницата отговаря на намерението на купувача" },
            { title: "Ясна стойност", body: "Личи за кого е услугата и какъв резултат носи" },
            {
              title: "Разговор за продажба",
              body: "Изясняват се нуждите, съвместимостта и възраженията",
            },
          ],
        },
        {
          t: "callout",
          label: "Изводът",
          text: "Открий къде губиш клиенти, преди да купуваш още трафик. „Нямаме достатъчно качествени запитвания“ може да е проблем в търсенето, в страницата или в продажбите, а всеки от тях има различен отговорник и различно решение.",
        },
      ],
    },
    {
      label: "02 · Четири решения",
      title: "Започни от проблема на клиента",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Питай за текущите трудности",
              body: "Когато човек не е сигурен, че му трябва агенция, започваш с целите, каналите, пречките и какво вече е опитал. Решение предлагаш след това.",
              meta: "Първи разговор",
            },
            {
              title: "Разбери с какво сравняват цената",
              body: "Възражението за цената може да значи ограничен бюджет, неясна стойност или друга оферта. Изясняваш кое е, преди да говориш за обхват или отстъпка.",
              meta: "Възражения",
            },
            {
              title: "„Помагаме на онлайн магазини да продават повече с по-добра реклама“",
              body: "Назовава аудитория, резултат и метод. Мястото му е на страници с търговско намерение; информационната статия първо отговаря на въпроса.",
              meta: "Заглавие",
            },
            {
              title: "Започни с проверено наблюдение",
              body: "Посочваш възможност за повече запитвания, вместо да пращаш обща оферта. Не твърдиш, че има проблем, без доказателство.",
              meta: "Първи контакт",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Диагнозата",
      title: "Къде фунията губи качествени клиенти?",
      blocks: [
        {
          t: "table",
          head: ["Къде се губят", "Сигнали", "Първа стъпка", "Отговорник"],
          rows: [
            [
              "Проследяване",
              "Запитванията в CRM и GA4 не съвпадат",
              "Поправи данните, преди да оценяваш канал",
              "Анализи",
            ],
            [
              "Намерение при търсене",
              "Слаб интерес, странични заявки, неподходящи запитвания",
              "Преразпредели заявките по страници; подобри търговските страници",
              "SEO",
            ],
            [
              "Послание или UX",
              "Търговски заявки и добър интерес, но малко започнати форми",
              "Тествай заглавие, доказателства и CTA",
              "CRO",
            ],
            [
              "Форма",
              "Много започнати, малко изпратени форми",
              "Съкрати формата и я тествай на телефон",
              "CRO / разработчик",
            ],
            [
              "Последващ контакт",
              "Подходящи запитвания, но бавен отговор или пропуснати срещи",
              "Срок за отговор, линк за записване и напомняния",
              "Продажби / CRM",
            ],
            [
              "Оферта или цена",
              "Има разговори, но сделките спират при офертата",
              "Записвай причините за отказ; подобри първия разговор и обхвата",
              "Продажби / собственик",
            ],
          ],
        },
        {
          t: "p",
          text: "Ако проблемът е на две места, първо се оправя проследяването, а после етапът, който е най-близо до продажбата: така расте стойността на всяко запитване, което агенцията вече има.",
        },
      ],
    },
    {
      label: "04 · Сметката",
      title: "Колко струват 10 запитвания повече?",
      blocks: [
        {
          t: "p",
          text: "Примерен модел: при 2 000 органични сесии ръст от 1,5% на 2,0% валидни запитвания означава 40 вместо 30.",
        },
        {
          t: "table",
          head: ["Сценарий", "Запитвания", "Клиенти", "CAC", "Възвръщане"],
          rows: [
            ["Начална точка", "30", "3,0", "€1 000", "—"],
            ["A · Повече, със същото качество", "40", "4,0", "€750", "4 месеца"],
            ["B · Повече, с по-ниско качество", "40", "3,2", "€938", "Няма"],
            ["C · Само по-добър процес на продажба", "30", "4,0", "€750", "4 месеца"],
            ["D · A и C заедно", "40", "5,3", "€563", "3,4 месеца"],
          ],
        },
        {
          t: "p",
          text: "Допускания: месечна такса €1 000 за 6 месеца, 50% брутен марж, €3 000 разход за привличане за периода и €2 000 за всяка еднократна промяна. CAC не включва еднократните промени. Печели не обемът, а качественият обем.",
        },
      ],
    },
    {
      label: "05 · Доказателството",
      title: "Тествай заглавието, преди да му се довериш",
      blocks: [
        {
          t: "keyValue",
          title: "План на експеримента",
          rows: [
            {
              k: "Промяна",
              v: "Само заглавието; същата страница и основен CTA, разделение 50/50 по потребител",
            },
            { k: "Основна метрика", v: "Валидни запитвания ÷ органични сесии" },
            {
              k: "Предпазни метрики",
              v: "Дял SQL, грешки във формата, скорост и органични кликове",
            },
            { k: "Извадка", v: "Около 10 800 сесии на вариант, за да се засече 1,5% → 2,0%" },
            {
              k: "Решение",
              v: "Пускаш промяната само ако основната метрика печели и делът SQL се запазва",
            },
          ],
        },
        {
          t: "callout",
          label: "Реалистична проверка",
          text: "При 2 000 сесии на месец такъв тест отнема около 11 месеца. При малък трафик обединяваш сходни страници, тестваш по-големи промени и приемаш сравнението „преди и след“ като ориентир, а не като доказателство.",
        },
      ],
    },
  ],
  closingTitle: "Първо разбери проблема. После продавай решението.",
  closing:
    "Проследявам пътя от търсенето до подписания клиент, намирам етапа, който губи хора, и давам на решението ясен отговорник. В PDF-а са и въпросите за първия разговор, отговорите на възражения и планът за проследяване.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж одита (PDF)",
};

export const businessMastery005 = { en: mastery005En, bg: mastery005Bg };
