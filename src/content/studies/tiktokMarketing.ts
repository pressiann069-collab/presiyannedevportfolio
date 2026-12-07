import type { CaseStudy } from "../types";

// Source: TikTok Marketing course project, SoftUni Digital (Oct 2026).
// Strategy for my own brand; budget, targets and KPI thresholds are a test plan, not results.

const shared = {
  slug: "tiktok-marketing-pn-digital",
  num: "08",
  theme: "digital",
  kind: "concept",
  pdf: "portfolio",
} as const;

const profile = "projects/tiktok-profile.jpg";
const videos = [
  "1ZG5tf8v4YXrqfLN1AR9c4BgXdfc4cLao",
  "1yPOgNcnqnN8kdpxU6X1ss0ss-Vh_EuAh",
  "1xC8FVbyotaJEHYuFY5IkPDFr9XURV41n",
] as const;

export const tiktokMarketingEn: CaseStudy = {
  ...shared,
  date: "Oct 2026",
  scope:
    "3 pillars · 2 videos a week (50/25/25 mix) · 10 hooks + 10 CTAs · 3 produced videos · €245 Lead Gen test plan · UGC brief",
  title: "TikTok Marketing — PN Digital Services",
  subtitle:
    "A TikTok lead-generation strategy for salons, barbershops and studios: niche, content system, profile, hooks, three produced videos, a paid test and a creator brief.",
  oneLiner: "A TikTok system built to book mini-audits, not to chase views.",
  tags: ["TikTok", "Short-form video", "Lead generation", "UGC"],
  projectType: "Strategic Portfolio Project · SoftUni Digital",
  projectStatus:
    "Strategy, live profile and three sample videos for my own brand. Budget, targets and KPI thresholds are a test plan; no campaign results are reported.",
  role: "TikTok Strategist & Creator: strategy, scripting, filming, editing",
  tools: "TikTok, TikTok Ads Manager (Lead Generation), Spark Ads, UTM tracking, TikTok Analytics",
  goal: "Qualified mini-audit enquiries. Starting target for the first 30 days: 5 enquiries from business owners with a specific problem.",
  deliverables: [
    "Brand & niche",
    "Content strategy",
    "Profile + 3 pinned videos",
    "10 hooks & 10 CTAs",
    "3 sample videos",
    "Lead Gen ad plan",
    "UGC creative brief",
  ],
  sections: [
    {
      label: "Brand & Niche",
      title: "Salons, barbershops and studios with views but empty slots",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Brand & activity",
              v: "PN Digital Services creates content, ads and enquiry pages for small businesses. On TikTok it is positioned through the personal brand of its founder, Presiyan Nedev.",
            },
            {
              k: "Goal",
              v: "Qualified mini-audit enquiries. Starting target: 5 in 30 days from owners with a specific problem.",
            },
            {
              k: "USP",
              v: "We connect the TikTok content, the profile and the booking page, so a small business sees where it loses potential clients and what to test first.",
            },
            {
              k: "Audience",
              v: "Owners of salons, barbershops and studios in Bulgaria with 2–5 person teams, who already post but get few enquiries and still have empty slots.",
            },
            {
              k: "Why TikTok",
              v: "Short demos show a concrete problem in seconds, and comments and DMs supply the topics for the next videos.",
            },
            { k: "Profile", v: "@presiyanmarketing" },
          ],
        },
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: profile,
              alt: "TikTok profile @presiyanmarketing with the bio for salons, barbershops and studios",
              caption: "Live profile @presiyanmarketing (bio in Bulgarian).",
              wide: true,
            },
          ],
        },
      ],
    },
    {
      label: "Content Strategy",
      title: "Three pillars, one theme in three formats",
      blocks: [
        {
          t: "cards",
          items: [
            {
              meta: "Pillar 01",
              title: "Quick Diagnostics",
              body: "I check the profile, the bio and the path to booking. Video 03 starts at the foundation: who the offer is for and what problem it solves. Every check gives the owner one concrete next step.",
            },
            {
              meta: "Pillar 02",
              title: "Demos & Mini-Audits",
              body: "One before/after change, e.g. a “Book now” button that opens the free slots directly. Viewers see how I work and get a reason to ask for a mini-audit.",
            },
            {
              meta: "Pillar 03",
              title: "Small-Business Life",
              body: "POV on a familiar problem: a clip that went viral and an empty slot in the calendar. A recognisable situation drives shares; the ending suggests a concrete response.",
            },
          ],
        },
        {
          t: "callout",
          label: "OTM · One Theme, Multiple Formats",
          text: "Theme: from the offer to the booked appointment. Three parts of the customer path: a clear offer, a profile with a specific call to action and an easy way to pick a time. One idea, rebuilt for three formats, not one video posted three times.",
        },
        {
          t: "flow",
          items: [
            {
              title: "Animated checklist",
              body: "“Getting views. Where are the enquiries?” → three checks from profile to booking → “Save these 3 checks.”",
            },
            {
              title: "Screen recording · before/after",
              body: "Voice-over demo of how a direct “Book now” button shortens the path to open slots. Ends with a mini-audit invite.",
            },
            {
              title: "Talking head",
              body: "How the audience and their problem shape the offer and the message before choosing a channel. Ends with an invite to check the offer and the customer path.",
            },
          ],
        },
        {
          t: "stats",
          items: [
            {
              value: "2× / week",
              label:
                "Tuesday and Friday. 8 videos planned for 4 weeks, filmed and edited in batches every two weeks.",
            },
            {
              value: "50 / 25 / 25",
              label:
                "4 educational checks · 2 humorous POV situations · 2 demos with a mini-audit offer.",
            },
            {
              value: "1 metric",
              label: "Per format: saves for educational, shares for POV, enquiries for demos.",
            },
          ],
        },
        {
          t: "p",
          text: "Tuesday is for the educational video; Friday alternates POV and demo. After the first month I compare videos within the same pillar and repeat the topics that trigger the intended action.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Use a trend when",
              items: [
                "A salon or studio owner recognises the format instantly",
                "It can be filmed quickly",
                "It leads naturally to a concrete tip",
                "The audio is cleared for commercial use",
              ],
            },
            {
              title: "Skip it when",
              items: [
                "The joke needs a long explanation",
                "It attracts an audience outside the niche",
                "The sound has no suitable licence; use a standard POV with original audio and subtitles instead",
              ],
            },
          ],
        },
        {
          t: "callout",
          label: "Trend example · POV “Expectation vs reality”",
          text: "Expectation: “I'll reply after work.” Reality: “Already booked somewhere else.” I film my reaction on the phone and end with a ready reply offering two specific times.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Supporting tool",
              title: "Comments & TikTok Analytics",
              body: "Recurring questions become video replies. I track which pillars drive profile visits and which bring quality enquiries.",
            },
            {
              meta: "Supporting tool",
              title: "Micro-creator partnerships",
              body: "With a local salon or studio owner whose audience includes other owners. We show a real booking process with permission, with client data removed.",
            },
            {
              meta: "Supporting tool",
              title: "TikTok Ads Manager & measurement",
              body: "The demo video is tested as an ad that leads to a mini-audit form with UTM parameters. A sheet tracks which enquiries come from owners with a specific problem.",
            },
          ],
        },
        {
          t: "table",
          head: ["Benchmark", "What I take from it"],
          rows: [
            [
              "Xplora BG · TikTok analysis",
              "The search approach: start with a question a salon owner would search, then show how to check their profile.",
            ],
            [
              "Romanov Media · organic TikTok series",
              "Recurring characters: in my series I play a salon owner who solves one booking problem per episode.",
            ],
            [
              "Reservation.Studio · online booking",
              "The demo from the customer's side: on a phone, where the open slots are and how many steps it takes.",
            ],
            [
              "Fashion Point · salon marketing",
              "Reminders: a short video with a ready confirmation text and one clear way for the client to confirm.",
            ],
            [
              "Alex Hormozi · offer framing",
              "Concrete benefit wording: each video ends with one clear promise for the mini-audit (I'll point out which step to check first).",
            ],
          ],
        },
      ],
    },
    {
      label: "Profile Setup",
      title: "A bio that says who, what and the next step",
      blocks: [
        {
          t: "quote",
          text: "Salons, barbershops, studios. Views → booked appointments. DM AUDIT.",
        },
        {
          t: "p",
          text: "Original bio: „Салони, барбершопове, студиа. Гледания → записани часове. Пиши ОДИТ на лично.“ Who it's for, what changes and one action, in a single line.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Pinned 1 · Authority",
              title: "Mini-audit walkthrough",
              body: "A mini-audit of the path from video to booking, showing which step I check first.",
            },
            {
              meta: "Pinned 2 · Value",
              title: "Animated checklist",
              body: "Three checks the owner can apply today.",
            },
            {
              meta: "Pinned 3 · Trust",
              title: "Before/after screen recording",
              body: "How changing one button makes booking easier.",
            },
          ],
        },
      ],
    },
    {
      label: "Hooks & CTAs",
      title: "10 hooks, 10 single-action CTAs",
      blocks: [
        {
          t: "table",
          head: ["#", "Mechanic · Format", "Hook"],
          rows: [
            ["01", "Question · Animated checklist", "“Getting views. Where are the enquiries?”"],
            ["02", "Question · Screen demo", "“Can a client book in one tap?”"],
            [
              "03",
              "Unexpected twist · POV",
              "“Your clip blew up. Tomorrow you still have an empty slot.”",
            ],
            [
              "04",
              "Negative · Profile breakdown",
              "“This phrase in your bio leaves clients guessing what you offer.”",
            ],
            [
              "05",
              "Negative · Screen recording",
              "“Here's where you lose the client who already tapped ‘Book now’.”",
            ],
            [
              "06",
              "Before/after · Split screen",
              "“Left: three steps to book. Right: the open slots, instantly.”",
            ],
            [
              "07",
              "Before/after · Offer comparison",
              "“Which would you book: ‘We have openings’ or ‘Tomorrow at 3:30 pm’?”",
            ],
            [
              "08",
              "Challenge · Phone test",
              "“Hand your phone to a friend. Can they find an open slot in 10 seconds?”",
            ],
            [
              "09",
              "Visual surprise · Animation",
              "“The views chart keeps climbing. The calendar stays empty.”",
            ],
            [
              "10",
              "Question · Talking head",
              "“Own a salon? What does someone see the moment they open your profile?”",
            ],
          ],
        },
        {
          t: "table",
          head: ["#", "Action", "CTA"],
          rows: [
            ["01", "Save", "“Save these three checks for your next video.”"],
            ["02", "Enquiry", "“DM AUDIT for a mini-audit of your bookings.”"],
            ["03", "Share", "“Send this to a colleague with empty slots.”"],
            ["04", "Comment", "“Comment which step loses you the most clients.”"],
            ["05", "Follow", "“Follow for more checks for salons.”"],
            ["06", "Profile visit", "“Watch the pinned video with the booking example.”"],
            ["07", "Form", "“Request a mini-audit through the form.”"],
            ["08", "Reply", "“Tell me how many taps it takes to reach an open slot with you.”"],
            ["09", "Series", "“Leave a question for the next mini-audit.”"],
            ["10", "Website", "“Open the mini-audit page via the link in my profile.”"],
          ],
        },
        {
          t: "callout",
          label: "Rule",
          text: "One CTA, one action. No “like, share and follow” stacks: each video asks for exactly one thing.",
        },
      ],
    },
    {
      label: "Sample Videos",
      title: "Three formats, one strategy",
      blocks: [
        {
          t: "media",
          items: [
            { kind: "drive", id: videos[0], title: "01 · Animated checklist" },
            { kind: "drive", id: videos[1], title: "02 · Screen recording + voice-over" },
            { kind: "drive", id: videos[2], title: "03 · Talking head (40 sec)" },
          ],
        },
        {
          t: "table",
          head: ["Video", "Hook", "Core", "Close"],
          rows: [
            [
              "01 · Animated checklist: where enquiries get lost",
              "“Getting views. Where are the enquiries?”",
              "Three animated cards check the profile, the bio and the path to booking.",
              "“Save these 3 checks.”",
            ],
            [
              "02 · Screen recording + voice-over: the booking button",
              "“Can a client book in one tap?”",
              "A real walkthrough of a demo site. Before: the button leads to contacts. After: it opens the free slots.",
              "“DM AUDIT.”",
            ],
            [
              "03 · Talking head: marketing beyond ads",
              "“If you think marketing is just running ads…”",
              "Audience and problem → product, offer and message → channel (Instagram, TikTok or YouTube). The right offer, the right way, to the right person.",
              "“DM AUDIT so we can check your offer and your customer path.”",
            ],
          ],
        },
        {
          t: "p",
          text: "The videos are in Bulgarian, made for the Bulgarian market.",
        },
      ],
    },
    {
      label: "Paid Strategy",
      title: "TikTok Ads Lead Gen: a 7-day test",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Video & goal",
              v: "Video 02: the “Book now” button that opens the free slots. In the ad version, the close leads to a mini-audit form.",
            },
            {
              k: "Platform & setup",
              v: "TikTok Ads Manager, Lead Generation objective, one ad group, one version of the video. The form collects business type, a link and the specific problem.",
            },
            {
              k: "Targeting",
              v: "Broad, Bulgaria, no interest filters. The target is 22–50, so the 18–24, 25–34, 35–44 and 45–54 age groups are included. The hook “Own a salon? See where you lose bookings” and the calendar shot help owners recognise their problem.",
            },
            { k: "Budget & duration", v: "€35 a day for the ad group × 7 days = €245" },
          ],
        },
        {
          t: "stats",
          items: [
            { value: "≥ 1%", label: "Target CTR to the form" },
            { value: "≥ 8%", label: "Target form completion: completed leads ÷ form opens" },
            {
              value: "≤ €49",
              label: "Target cost per qualified lead (local owner with a specific booking problem)",
            },
          ],
        },
        {
          t: "table",
          head: ["If…", "Then…"],
          rows: [
            ["CTR is low", "Change the opening"],
            ["Form conversion is low", "Review the form"],
            [
              "Cost per qualified lead is above €49",
              "Check the offer and the quality of the leads",
            ],
          ],
        },
        {
          t: "callout",
          label: "Status",
          text: "Planned test thresholds, set before launch. The campaign has not been run and no results are reported.",
        },
      ],
    },
    {
      label: "Influencer / UGC Brief",
      title: "A brief a creator can actually shoot from",
      blocks: [
        {
          t: "callout",
          label: "Service & key message",
          text: "PN Digital Services offers a mini-audit for salons, barbershops and studios: we trace the path to booking and point out one change to test. The one thing the viewer should do: request a mini-audit.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "3 hook options",
              items: [
                "“How many taps does it take to book at your salon?”",
                "“Your client wants an appointment. Which button do they need to tap?”",
                "“Views on your clip, but an empty calendar? Check this.”",
              ],
            },
            {
              title: "3 CTA options · one per version",
              items: [
                "“Request a mini-audit.”",
                "“DM AUDIT.”",
                "“Request a booking check through the form.”",
              ],
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Do",
              items: [
                "Vertical 9:16, daylight, clean audio",
                "Conversational Bulgarian with subtitles",
                "Show a realistic example on a phone",
              ],
            },
            {
              title: "Don't",
              items: ["Promise results", "Use other people's data", "Use unlicensed music"],
            },
          ],
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Deliverables",
              v: "3 MP4 versions of 18–25 sec, one per hook. Two covers, a clean version without subtitles, a separate SRT file and the original footage. The ad version uses the form CTA.",
            },
            {
              k: "Timeline",
              v: "First version within 5 working days of brief approval. Final files within 2 working days of feedback.",
            },
            {
              k: "Usage rights",
              v: "30 days of paid usage on TikTok in Bulgaria, agreed in writing. For Spark Ads, the creator provides a 30-day authorisation code for the approved post.",
            },
          ],
        },
      ],
    },
  ],
  takeaways: [
    "Niche first: “salons, barbershops, studios” makes every hook and CTA specific.",
    "OTM means one idea rebuilt for three formats, not one video posted three times.",
    "A realistic cadence (twice a week, batch-filmed) beats a daily plan that collapses.",
    "A paid test needs thresholds set before launch, and a decision for each failure point.",
  ],
  closing:
    "TikTok works for a service business when every video points to one problem, one fix and one next step.",
};

export const tiktokMarketingBg: CaseStudy = {
  ...shared,
  date: "Oct 2026",
  scope:
    "3 рубрики · 2 видеа седмично (микс 50/25/25) · 10 кукички + 10 CTA · 3 готови видеа · Lead Gen тест за €245 · UGC бриф",
  title: "TikTok Marketing — PN Digital Services",
  subtitle:
    "TikTok стратегия за запитвания от салони, барбершопове и студиа: ниша, система за съдържание, профил, кукички, три готови видеа, платен тест и бриф за създатели.",
  oneLiner: "TikTok система за запитвания за миниодит, а не за гледания.",
  tags: ["TikTok", "Short-form видео", "Lead generation", "UGC"],
  projectType: "Стратегически портфолио проект · SoftUni Digital",
  projectStatus:
    "Стратегия, реален профил и три примерни видеа за собствената ми марка. Бюджетът, целите и праговете са план за тест; не се отчитат резултати от кампания.",
  role: "TikTok стратег и създател: стратегия, сценарии, снимане, монтаж",
  tools: "TikTok, TikTok Ads Manager (Lead Generation), Spark Ads, UTM параметри, TikTok Analytics",
  goal: "Квалифицирани запитвания за миниодит. Начална цел за първите 30 дни: 5 запитвания от собственици на бизнес с конкретен проблем.",
  deliverables: [
    "Бранд и ниша",
    "Стратегия за съдържание",
    "Профил + 3 закачени видеа",
    "10 кукички и 10 CTA",
    "3 примерни видеа",
    "План за Lead Gen реклама",
    "UGC бриф",
  ],
  sections: [
    {
      label: "Бранд и ниша",
      title: "Салони, барбершопове и студиа с гледания, но празни часове",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Бранд и дейност",
              v: "PN Digital Services разработва съдържание, реклами и страници за запитвания за малки бизнеси. В TikTok се позиционира чрез личния бранд на основателя Пресиян Недев.",
            },
            {
              k: "Цел",
              v: "Квалифицирани запитвания за миниодит. Начална цел: 5 за 30 дни от собственици с конкретен проблем.",
            },
            {
              k: "Уникално предложение",
              v: "Свързваме TikTok съдържанието, профила и страницата за записване, за да види малкият бизнес къде губи потенциални клиенти и какво да тества първо.",
            },
            {
              k: "Аудитория",
              v: "Собственици на салони, барбершопове и студиа в България с екип от 2–5 души, които вече публикуват, но получават малко запитвания и имат празни часове.",
            },
            {
              k: "Защо TikTok",
              v: "Кратките демонстрации показват конкретен проблем за секунди, а коментарите и съобщенията дават теми за следващите видеа.",
            },
            { k: "Профил", v: "@presiyanmarketing" },
          ],
        },
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: profile,
              alt: "TikTok профил @presiyanmarketing с био за салони, барбершопове и студиа",
              caption: "Реалният профил @presiyanmarketing.",
              wide: true,
            },
          ],
        },
      ],
    },
    {
      label: "Стратегия за съдържанието",
      title: "Три рубрики, една тема в три формата",
      blocks: [
        {
          t: "cards",
          items: [
            {
              meta: "Рубрика 01",
              title: "Бърза диагностика",
              body: "Проверявам профила, биото и пътя до записване. Видео 03 започва от основата: за кого е офертата и какъв проблем решава. Всяка проверка дава на собственика конкретна стъпка за действие.",
            },
            {
              meta: "Рубрика 02",
              title: "Демонстрации и миниодити",
              body: "Една промяна „преди и след“, например бутон „Запази час“, който води директно до свободните часове. Зрителят вижда как работя и има повод да поиска миниодит.",
            },
            {
              meta: "Рубрика 03",
              title: "Ежедневието на малкия бизнес",
              body: "POV за познат проблем: популярен клип и празен час в графика. Разпознаваемата ситуация носи споделяния, а финалът предлага конкретна реакция.",
            },
          ],
        },
        {
          t: "callout",
          label: "OTM · Една тема, много формати",
          text: "Тема: от офертата до записания час. Три елемента от пътя на клиента: ясна оферта, профил с конкретен призив и лесен избор на час. Една идея в три формата, а не едно видео, публикувано три пъти.",
        },
        {
          t: "flow",
          items: [
            {
              title: "Анимиран чеклист",
              body: "„Имаш гледания. Къде са запитванията?“ → три проверки от профила до записването → „Запази тези 3 проверки.“",
            },
            {
              title: "Запис на екран „преди и след“",
              body: "С глас зад кадър показвам как директният бутон „Запази час“ скъсява пътя до свободните часове. Финалът кани за миниодит.",
            },
            {
              title: "Говорещ пред камера",
              body: "Как аудиторията и проблемът ѝ определят офертата и посланието, преди да изберем канал. Финалът кани за проверка на офертата и пътя на клиента.",
            },
          ],
        },
        {
          t: "stats",
          items: [
            {
              value: "2× седмично",
              label:
                "Вторник и петък. 8 видеа за 4 седмици, снимани и монтирани на серии веднъж на две седмици.",
            },
            {
              value: "50 / 25 / 25",
              label:
                "4 образователни проверки · 2 хумористични POV ситуации · 2 демонстрации с оферта за миниодит.",
            },
            {
              value: "1 метрика",
              label:
                "За всеки формат: запазвания за обучителните, споделяния за POV, запитвания за демонстрациите.",
            },
          ],
        },
        {
          t: "p",
          text: "Вторник е за образователно видео; в петък редувам POV и демонстрация. След първия месец сравнявам публикации от една и съща рубрика и повтарям темите, които предизвикват желаното действие.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Използвам тренда, когато",
              items: [
                "Собственикът на салон или студио разпознава формата веднага",
                "Може да се заснеме бързо",
                "Води естествено до конкретен съвет",
                "Аудиото е подходящо за търговска употреба",
              ],
            },
            {
              title: "Пропускам го, когато",
              items: [
                "Шегата изисква дълго обяснение",
                "Привлича публика извън нишата",
                "Звукът няма подходящ лиценз; тогава използвам стандартен POV с оригинален звук и субтитри",
              ],
            },
          ],
        },
        {
          t: "callout",
          label: "Пример за тренд · POV „Очакване срещу реалност“",
          text: "Очакване: „Ще отговоря след работа.“ Реалност: „Вече запазих другаде.“ Заснемам реакцията си с телефон, а на финала показвам готов отговор с два конкретни часа.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Допълнителен инструмент",
              title: "Коментари и TikTok Analytics",
              body: "Превръщам повтарящите се въпроси в отговори с видео. Следя кои рубрики водят до посещения на профила и кои носят качествени запитвания.",
            },
            {
              meta: "Допълнителен инструмент",
              title: "Партньорства с микро създатели",
              body: "Със собственик на местен салон или студио, чиято аудитория включва други собственици. Показваме реален процес на записване с разрешение, като заличаваме клиентските данни.",
            },
            {
              meta: "Допълнителен инструмент",
              title: "TikTok Ads Manager и измерване",
              body: "Тествам демонстрацията като реклама, която води към форма за миниодит с UTM параметри. В таблица отбелязвам кои заявки са от собственици с конкретен проблем.",
            },
          ],
        },
        {
          t: "table",
          head: ["Пример", "Какво взимам"],
          rows: [
            [
              "Xplora BG · анализ на TikTok",
              "Подхода към търсенето: започвам с въпрос, който собственик на салон би потърсил, и показвам как да провери профила си.",
            ],
            [
              "Romanov Media · органични TikTok серии",
              "Повтарящите се персонажи: в моята серия играя собственик на салон, който във всеки епизод решава един проблем със записванията.",
            ],
            [
              "Reservation.Studio · онлайн резервации",
              "Демонстрацията от гледната точка на клиента: на телефон показвам къде вижда свободните часове и колко стъпки му трябват.",
            ],
            [
              "Fashion Point · маркетинг за салони",
              "Напомнянията: кратко видео с готов текст за потвърждение и един ясен начин клиентът да потвърди часа.",
            ],
            [
              "Alex Hormozi · формат на офертата",
              "Конкретната формулировка на ползата: видеото завършва с едно ясно обещание за миниодита (ще посоча коя стъпка да провериш първо).",
            ],
          ],
        },
      ],
    },
    {
      label: "Настройки на профила",
      title: "Био, което казва за кого, какво и следващата стъпка",
      blocks: [
        {
          t: "quote",
          text: "Салони, барбершопове, студиа. Гледания → записани часове. Пиши ОДИТ на лично.",
        },
        {
          t: "p",
          text: "За кого е, каква е промяната и едно действие, на един ред.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Закачено 1 · Авторитет",
              title: "Миниодит",
              body: "Миниодит на пътя от видео до резервация. Показвам коя стъпка проверявам първо.",
            },
            {
              meta: "Закачено 2 · Стойност",
              title: "Анимиран чеклист",
              body: "Три проверки, които собственикът може да приложи още днес.",
            },
            {
              meta: "Закачено 3 · Доверие",
              title: "Запис на екран „преди и след“",
              body: "Как промяната на един бутон улеснява записването.",
            },
          ],
        },
      ],
    },
    {
      label: "Кукички и CTA",
      title: "10 кукички, 10 призива с по едно действие",
      blocks: [
        {
          t: "table",
          head: ["#", "Механика · Формат", "Кукичка"],
          rows: [
            ["01", "Въпрос · Анимиран чеклист", "„Имаш гледания. Къде са запитванията?“"],
            ["02", "Въпрос · Демонстрация на екран", "„Може ли клиент да запази час с един клик?“"],
            ["03", "Неочакван обрат · POV", "„Клипът избухна. Утре пак имаш празен час.“"],
            [
              "04",
              "Негатив · Разбивка на профил",
              "„Тази фраза в биото оставя клиента да гадае какво предлагаш.“",
            ],
            [
              "05",
              "Негатив · Запис на екрана",
              "„Ето къде губиш клиента, който вече е натиснал „Запази час“.“",
            ],
            [
              "06",
              "Преди/след · Разделен екран",
              "„Вляво: три стъпки до записване. Вдясно: свободните часове веднага.“",
            ],
            [
              "07",
              "Преди/след · Сравнение на оферти",
              "„Кое ще запазиш: „Имаме часове“ или „Утре в 15:30“?“",
            ],
            [
              "08",
              "Предизвикателство · Тест на телефон",
              "„Дай телефона на приятел. Ще намери ли свободен час за 10 секунди?“",
            ],
            [
              "09",
              "Визуална изненада · Анимация",
              "„Графиката с гледанията расте. Календарът остава празен.“",
            ],
            [
              "10",
              "Въпрос · Говорещ пред камера",
              "„Имаш салон? Какво вижда човекът веднага след като отвори профила ти?“",
            ],
          ],
        },
        {
          t: "table",
          head: ["#", "Действие", "CTA"],
          rows: [
            ["01", "Запазване", "„Запази тези три проверки за следващото си видео.“"],
            ["02", "Запитване", "„Пиши ОДИТ на лично за миниодит на записванията.“"],
            ["03", "Споделяне", "„Изпрати го на колега с празни часове.“"],
            ["04", "Коментар", "„Коментирай коя стъпка ти губи най-много клиенти.“"],
            ["05", "Следване", "„Последвай профила за още проверки за салони.“"],
            ["06", "Посещение на профила", "„Виж закаченото видео с примера за записване.“"],
            ["07", "Форма", "„Заяви миниодит през формата.“"],
            ["08", "Отговор", "„Напиши с колко клика се стига до свободен час при теб.“"],
            ["09", "Участие в серия", "„Остави въпрос за следващия миниодит.“"],
            ["10", "Действие на сайта", "„Отвори страницата за миниодита през линка в профила.“"],
          ],
        },
        {
          t: "callout",
          label: "Правило",
          text: "Един призив, едно действие. Без „харесай, сподели и последвай“: всяко видео иска точно едно нещо.",
        },
      ],
    },
    {
      label: "Примерни видеа",
      title: "Три формата, една стратегия",
      blocks: [
        {
          t: "media",
          items: [
            { kind: "drive", id: videos[0], title: "01 · Анимиран чеклист" },
            { kind: "drive", id: videos[1], title: "02 · Запис на екран + глас" },
            { kind: "drive", id: videos[2], title: "03 · Говорещ пред камера (40 сек.)" },
          ],
        },
        {
          t: "table",
          head: ["Видео", "Начало", "Развитие", "Финал"],
          rows: [
            [
              "01 · Анимиран чеклист: къде се губят запитванията",
              "„Имаш гледания. Къде са запитванията?“",
              "В три анимирани карти проверявам профила, биото и пътя до записване.",
              "„Запази тези 3 проверки.“",
            ],
            [
              "02 · Запис на екран + глас: бутонът за записване",
              "„Може ли клиент да запази час с един клик?“",
              "Реална навигация в демо сайт. „Преди“: бутонът води до контакти. „След“: отваря свободните часове.",
              "„Пиши ОДИТ на лично.“",
            ],
            [
              "03 · Говорещ пред камера: маркетингът отвъд рекламата",
              "„Ако мислиш, че маркетингът е само пускане на реклами…“",
              "Аудитория и проблем → продукт, оферта и послание → канал (Instagram, TikTok или YouTube). Правилната оферта, по правилния начин, към правилния човек.",
              "„Пиши ОДИТ на лично, за да проверим офертата и пътя на клиента ти.“",
            ],
          ],
        },
      ],
    },
    {
      label: "Рекламна стратегия",
      title: "TikTok Ads Lead Gen: 7-дневен тест",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Видео и цел",
              v: "Видео 02: бутонът „Запази час“, който отваря свободните часове. В рекламната версия финалът води към форма за миниодит.",
            },
            {
              k: "Платформа и настройка",
              v: "TikTok Ads Manager с цел Lead Generation, една рекламна група и една версия на видеото. Формата събира вид бизнес, линк и конкретен проблем.",
            },
            {
              k: "Таргетиране",
              v: "Широко в България, без филтри по интереси. Целта е 22–50 г., затова включвам групите 18–24, 25–34, 35–44 и 45–54 г. Кукичката „Имаш салон? Виж къде губиш записвания“ и кадърът с график помагат на собствениците да разпознаят своя проблем.",
            },
            { k: "Бюджет и срок", v: "€35 на ден за рекламната група × 7 дни = €245" },
          ],
        },
        {
          t: "stats",
          items: [
            { value: "≥ 1%", label: "Целеви CTR към формата" },
            { value: "≥ 8%", label: "Целеви дял завършени заявки от отворилите формата" },
            {
              value: "≤ €49",
              label:
                "Целева цена на квалифицирана заявка (собственик на местен бизнес с конкретен проблем по записването)",
            },
          ],
        },
        {
          t: "table",
          head: ["Ако…", "Тогава…"],
          rows: [
            ["CTR е нисък", "Сменям началото"],
            ["Конверсията на формата е ниска", "Преглеждам формата"],
            [
              "Цената на квалифицирана заявка е над €49",
              "Проверявам офертата и качеството на заявките",
            ],
          ],
        },
        {
          t: "callout",
          label: "Статус",
          text: "Прагове за успех, определени преди старта. Кампанията не е пускана и не се отчитат резултати.",
        },
      ],
    },
    {
      label: "Бриф за инфлуенсъри и UGC",
      title: "Бриф, по който създателят може да снима",
      blocks: [
        {
          t: "callout",
          label: "Услуга и послание",
          text: "PN Digital Services предлага миниодит за салони, барбершопове и студиа: проследяваме пътя до записването и посочваме една промяна за тест. Едното нещо, което зрителят трябва да направи: да заяви миниодит.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "3 варианта за кукичка",
              items: [
                "„Колко клика трябват, за да запазя час в салона ти?“",
                "„Клиентът ти иска час. Кой бутон трябва да натисне?“",
                "„Клипът има гледания, но графикът е празен? Провери това.“",
              ],
            },
            {
              title: "3 CTA варианта · по един във всяка версия",
              items: [
                "„Заяви миниодит.“",
                "„Пиши ОДИТ на лично.“",
                "„Поискай проверка на записването през формата.“",
              ],
            },
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Да се прави",
              items: [
                "Вертикално 9:16, дневна светлина, чист звук",
                "Разговорен български и субтитри",
                "Реалистичен пример на телефон",
              ],
            },
            {
              title: "Да не се прави",
              items: ["Обещания за резултати", "Чужди данни", "Музика без лиценз"],
            },
          ],
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Крайни материали",
              v: "3 MP4 версии по 18–25 сек., по една на кукичка. Две корици, чист вариант без субтитри, отделен SRT и оригинални кадри. За рекламната версия: CTA към формата.",
            },
            {
              k: "Срок",
              v: "Първа версия до 5 работни дни от одобрението на брифа. Финални файлове до 2 работни дни след обратната връзка.",
            },
            {
              k: "Права за ползване",
              v: "Писмено договорени 30 дни платено ползване в TikTok за България. При Spark Ads създателят предоставя 30-дневен код за одобрената публикация.",
            },
          ],
        },
      ],
    },
  ],
  takeaways: [
    "Първо нишата: „салони, барбершопове, студиа“ прави всяка кукичка и всеки призив конкретни.",
    "OTM е една идея, преработена за три формата, а не едно видео, публикувано три пъти.",
    "Реалистичният ритъм (два пъти седмично, снимане на серии) е по-добър от ежедневен план, който се разпада.",
    "Платеният тест има нужда от прагове преди старта и от решение за всяка слаба точка.",
  ],
  closing:
    "TikTok работи за бизнес с услуги, когато всяко видео сочи към един проблем, една поправка и една следваща стъпка.",
};
