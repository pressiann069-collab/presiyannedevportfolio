import type { CaseStudy } from "../types";

// Source: TikTok Marketing course project, SoftUni Digital (Oct 2026), and the
// "PN Digital Services — TikTok Marketing Case Study" deck (PDF on the page).
// Built: profile, 3 videos, demo booking site, hooks/CTAs, plan, brief.
// Budget, targets and KPI thresholds are illustrative parameters, not results.

const shared = {
  slug: "tiktok-marketing-pn-digital",
  num: "08",
  theme: "digital",
  kind: "concept",
  pdf: "portfolio",
} as const;

const profile = "projects/tiktok-profile.jpg";
const adBefore = "projects/tiktok-ad-before.jpg";
const adAfter = "projects/tiktok-ad-after.jpg";
const videos = [
  "1ZG5tf8v4YXrqfLN1AR9c4BgXdfc4cLao",
  "1yPOgNcnqnN8kdpxU6X1ss0ss-Vh_EuAh",
  "1xC8FVbyotaJEHYuFY5IkPDFr9XURV41n",
] as const;

export const tiktokMarketingEn: CaseStudy = {
  ...shared,
  date: "Oct 2026",
  scope:
    "Live profile · 3 produced videos · demo booking site · 10 hooks + 10 CTAs · 4-week plan · €245 Lead Gen test plan · UGC brief",
  title: "TikTok Marketing — PN Digital Services",
  subtitle:
    "A complete TikTok system for small service businesses: organic content, paid ads and a UGC creator brief.",
  oneLiner: "From views to booked appointments.",
  tags: ["TikTok Strategy", "Short-Form Video", "Paid Social", "UGC Brief"],
  projectType: "Concept Case Study · SoftUni Digital",
  projectStatus:
    "Built: a live profile, three filmed and edited videos, a demo booking site, hooks, CTAs, the content plan and the creator brief. The 30-day goal, budget and KPI thresholds are illustrative parameters; no campaign results are reported.",
  role: "TikTok Strategist & Creator: strategy, scripting, production",
  tools: "TikTok, TikTok Ads Manager (Lead Generation), Spark Ads, TikTok Analytics",
  goal: "Qualified inquiries for a mini-audit from owners with a specific booking problem. Illustrative target: 5 organic inquiries in 30 days.",
  deliverables: [
    "Profile @presiyanmarketing",
    "3 produced videos",
    "Demo booking site",
    "10 hooks & 10 CTAs",
    "Pillars, OTM & posting plan",
    "Lead Gen test plan",
    "UGC / creator brief",
  ],
  sections: [
    {
      label: "01 · Overview & Positioning",
      title: "Views are easy. Booked slots are the goal.",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Brand",
              v: "PN Digital Services builds content, ads and inquiry pages for small businesses. On TikTok, the agency is positioned through the founder's personal brand, @presiyanmarketing.",
            },
            {
              k: "Niche",
              v: "Salons, barbershops and studios in Bulgaria with a team of 2–5. They already post, but get few inquiries and have empty slots.",
            },
            {
              k: "Why TikTok",
              v: "Short demos show a specific problem in seconds. Comments and DMs feed the topics for the next videos.",
            },
          ],
        },
        {
          t: "callout",
          label: "USP",
          text: "We connect TikTok content, the profile and the booking page, so a small business can see where it loses potential clients and what to test first.",
        },
        {
          t: "stats",
          items: [
            {
              value: "5",
              label:
                "Organic inquiries in 30 days for a mini-audit, from owners with a specific booking problem. Illustrative target.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Content Strategy & OTM",
      title: "3 pillars. One theme, three formats.",
      blocks: [
        {
          t: "cards",
          items: [
            {
              meta: "01 · builds authority · tracked by saves",
              title: "Quick diagnostics",
              body: "Checks of the profile, bio and path to booking. Each check gives the owner one concrete next step.",
            },
            {
              meta: "02 · shows how I work · tracked by inquiries",
              title: "Demos & mini-audits",
              body: "One “before / after” change, e.g. a “Book now” button that opens free slots directly.",
            },
            {
              meta: "03 · recognition drives shares · tracked by shares",
              title: "Everyday small-business moments",
              body: "POV on a familiar problem: a viral clip and an empty slot in the calendar. Ends with a concrete fix.",
            },
          ],
        },
        {
          t: "callout",
          label: "OTM · One theme, multiple formats",
          text: "Theme: from the offer to the booked appointment.",
        },
        {
          t: "flow",
          items: [
            { title: "Animated checklist", body: "Three checks, from the profile to the booking." },
            {
              title: "Screen recording",
              body: "Before / after with voice-over: a direct “Book now” button shortens the path.",
            },
            {
              title: "Talking head",
              body: "Why audience and problem define the offer before choosing a channel.",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Execution Plan & Trends",
      title: "A rhythm a solo creator can sustain",
      blocks: [
        {
          t: "stats",
          items: [
            {
              value: "2 / week",
              label:
                "8 videos in 4 weeks, filmed and edited in batches every two weeks. Tuesday: education. Friday: POV or demo, alternating.",
            },
            {
              value: "50 / 25 / 25",
              label: "Content mix for the first 4 weeks: 4 education · 2 POV · 2 demo.",
            },
          ],
        },
        {
          t: "table",
          head: ["Format", "Share · videos", "Judged by"],
          rows: [
            ["Education", "50% · 4", "Saves"],
            ["POV humour", "25% · 2", "Shares"],
            ["Demos", "25% · 2", "Inquiries"],
          ],
        },
        {
          t: "p",
          text: "After month 1: compare posts within the same pillar and repeat the topics that trigger the intended action.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "✓ Use a trend when",
              items: [
                "A salon owner recognises it instantly",
                "It can be filmed quickly",
                "It leads naturally to one tip",
                "The audio is cleared for commercial use",
              ],
            },
            {
              title: "× Skip it when",
              items: [
                "The joke needs a long explanation",
                "It attracts an audience outside the niche",
                "The sound has no suitable licence",
                "Fallback: a standard POV with original sound and subtitles",
              ],
            },
          ],
        },
        {
          t: "callout",
          label: "Example · POV “Expectation vs reality”",
          text: "“I'll reply after work” → “Already booked elsewhere.”",
        },
      ],
    },
    {
      label: "04 · Niche References",
      title: "5 references, one takeaway each",
      blocks: [
        {
          t: "table",
          head: ["Reference", "Takeaway"],
          rows: [
            [
              "Xplora BG · TikTok analysis",
              "Search-first hooks: start with a question a salon owner would actually search, then show how to check their profile.",
            ],
            [
              "Romanov Media · organic TikTok series",
              "Recurring characters: I play a salon owner who solves one booking problem per episode.",
            ],
            [
              "Reservation.Studio · online booking",
              "Client-POV demos: show on a phone where free slots appear and how many steps it takes.",
            ],
            [
              "Fashion Point · salon marketing",
              "Reminder scripts: a short video with a ready-made confirmation text and one clear way to confirm.",
            ],
            [
              "Alex Hormozi · offer framing",
              "One clear promise: every video ends with the mini-audit benefit (I'll point out which step to check first).",
            ],
          ],
        },
      ],
    },
    {
      label: "05 · Profile Optimisation · Built",
      title: "A profile that says who, what and next step",
      blocks: [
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
        {
          t: "quote",
          text: "Salons, barbershops, studios. Views → booked appointments. DM AUDIT.",
        },
        {
          t: "p",
          text: "Why it works: who in 3 words, the outcome as views → bookings, and one action with a single keyword to DM.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Pin 1",
              title: "Authority",
              body: "A mini-audit of the path from video to booking: which step I check first.",
            },
            {
              meta: "Pin 2",
              title: "Value",
              body: "An animated checklist with three checks the owner can apply today.",
            },
            {
              meta: "Pin 3",
              title: "Trust",
              body: "A before / after screen recording: changing one button makes booking easier.",
            },
          ],
        },
      ],
    },
    {
      label: "06 · Hooks System",
      title: "6 hooks · 6 mechanics",
      blocks: [
        {
          t: "table",
          head: ["#", "Mechanic · Format", "Hook"],
          rows: [
            ["01", "Question · Animated checklist", "“You've got views. Where are the inquiries?”"],
            ["02", "Twist · POV", "“The clip went viral. Tomorrow you still have an empty slot.”"],
            [
              "03",
              "Negative · Screen recording",
              "“Here's where you lose the client who already tapped ‘Book now’.”",
            ],
            [
              "04",
              "Before / after · Offer comparison",
              "“Which would you book: ‘We have slots’ or ‘Tomorrow at 15:30’?”",
            ],
            [
              "05",
              "Challenge · Phone test",
              "“Hand your phone to a friend. Can they find a free slot in 10 seconds?”",
            ],
            [
              "06",
              "Visual surprise · Animation",
              "“The views chart goes up. The calendar stays empty.”",
            ],
          ],
        },
        { t: "p", text: "Top 6 of the 10 hooks written for the project." },
      ],
    },
    {
      label: "07 · CTA System",
      title: "6 CTAs · one action each",
      blocks: [
        {
          t: "table",
          head: ["#", "Action", "CTA"],
          rows: [
            ["01", "Save", "“Save these three checks for your next video.”"],
            ["02", "Inquiry", "“DM AUDIT for a mini-audit of your bookings.”"],
            ["03", "Share", "“Send this to a colleague with empty slots.”"],
            ["04", "Comment", "“Comment which step loses you the most clients.”"],
            ["05", "Form", "“Request a mini-audit through the form.”"],
            ["06", "Website", "“Open the mini-audit page via the link in my profile.”"],
          ],
        },
        {
          t: "p",
          text: "Top 6 of the 10 CTAs written for the project. Each asks for exactly one action.",
        },
      ],
    },
    {
      label: "08 · 3 Produced Videos · Built",
      title: "One theme, three formats",
      blocks: [
        {
          t: "media",
          items: [
            {
              kind: "drive",
              id: videos[0],
              title: "Video 01 · Animated checklist",
              caption: "9:16 · 19 s · Pillar 01",
            },
            {
              kind: "drive",
              id: videos[1],
              title: "Video 02 · Screen recording + VO",
              caption: "9:16 · 19 s · demo site “Salon Liniya”",
            },
            {
              kind: "drive",
              id: videos[2],
              title: "Video 03 · Talking head",
              caption: "1:1 framed in 9:16 · 40 s · “Marketing in a nutshell”",
            },
          ],
        },
        {
          t: "table",
          head: ["Video", "Hook", "Core", "Close"],
          rows: [
            [
              "01 · Animated checklist",
              "“You've got views. Where are the inquiries?”",
              "Three animated cards: profile, bio, path to booking.",
              "“Save these 3 checks.”",
            ],
            [
              "02 · Screen recording + VO",
              "“Can a client book in one click?”",
              "Before: the button opens contacts. After: it opens free slots.",
              "“DM AUDIT.”",
            ],
            [
              "03 · Talking head",
              "“If you think marketing is just running ads…”",
              "Audience & problem → offer & message → channel.",
              "“DM AUDIT and we'll check your offer and client path.”",
            ],
          ],
        },
        {
          t: "p",
          text: "Videos were produced in Bulgarian for the Bulgarian market; frames and copy are shown in English.",
        },
      ],
    },
    {
      label: "09 · TikTok Ads Test Strategy",
      title: "Paid test: Video 02 → lead form",
      blocks: [
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: adBefore,
              phone: true,
              alt: "Demo site Salon Liniya: the Book now button opens a contacts page",
              caption: "Before: the button opens contacts. The client has to write.",
            },
            {
              kind: "image",
              src: adAfter,
              phone: true,
              alt: "Demo site Salon Liniya: the same button opens free slots",
              caption: "After: the same button now shows the free slots.",
            },
          ],
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Why Video 02",
              v: "It shows the service in action: the “Book now” button opening free slots. In the ad version, the close leads to the mini-audit form.",
            },
            {
              k: "Platform",
              v: "TikTok Ads Manager · objective Lead Generation · 1 ad group · 1 video version",
            },
            {
              k: "Targeting",
              v: "Broad, Bulgaria, ages 18–54 (core 22–50), no interest filters",
            },
            { k: "Form", v: "Business type · link · specific problem" },
          ],
        },
        {
          t: "stats",
          items: [
            { value: "€245", label: "€35 / day × 7 days" },
            { value: "≥ 1%", label: "CTR to the form" },
            { value: "≥ 8%", label: "Completed forms out of opened forms" },
            { value: "≤ €49", label: "Cost per qualified lead (CPL)" },
          ],
        },
        {
          t: "p",
          text: "Qualified lead = local business owner with a specific booking problem.",
        },
        {
          t: "table",
          head: ["Decision tree after the test", "Next step"],
          rows: [
            ["CTR < 1%", "Change the hook."],
            ["Form < 8%", "Review the form."],
            ["CPL > €49", "Check the offer and lead quality."],
          ],
        },
        {
          t: "callout",
          label: "Illustrative test plan",
          text: "Budget and thresholds were set before launch. The campaign has not been run and no results are reported.",
        },
      ],
    },
    {
      label: "10 · UGC / Creator Brief",
      title: "A brief a creator can shoot from",
      blocks: [
        {
          t: "callout",
          label: "Service & key message",
          text: "A mini-audit for salons, barbershops and studios: we trace the path to booking and point out one change to test. The one action: request a mini-audit.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "3 hooks",
              items: [
                "“How many taps to book at your salon?”",
                "“Your client wants a slot. Which button do they tap?”",
                "“Views, but an empty calendar? Check this.”",
              ],
            },
            {
              title: "3 CTAs · one per version",
              items: [
                "“Request a mini-audit.”",
                "“DM AUDIT.”",
                "“Request a booking check via the form.”",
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
                "Conversational Bulgarian + subtitles",
                "A realistic example on a phone",
              ],
            },
            {
              title: "Don't",
              items: ["Promise results", "Use third-party data", "Use unlicensed music"],
            },
          ],
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Deliverables",
              v: "3 MP4s, 18–25 s, one per hook · clean version without subtitles + SRT file · 2 cover images · raw footage · the ad version uses the form CTA",
            },
            {
              k: "Timeline",
              v: "First cut within 5 working days of brief approval. Final files within 2 working days of feedback.",
            },
            {
              k: "Usage rights",
              v: "30 days of paid use on TikTok in Bulgaria, agreed in writing. For Spark Ads: a 30-day authorisation code.",
            },
          ],
        },
      ],
    },
    {
      label: "11 · Scope",
      title: "Built assets and strategic parameters",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "✓ Built",
              items: [
                "TikTok profile @presiyanmarketing: photo, bio, pinned-video plan",
                "3 filmed and edited videos in 3 formats",
                "Demo booking site “Salon Liniya” used in Video 02",
                "10 hooks and 10 CTAs",
                "Content pillars, OTM, posting plan and trend filter",
                "UGC / creator brief",
              ],
            },
            {
              title: "~ Illustrative parameters",
              items: [
                "30-day organic goal: 5 qualified inquiries",
                "Test budget: €35 / day × 7 days = €245",
                "Thresholds: CTR ≥ 1%, form ≥ 8%, CPL ≤ €49",
                "Content mix and schedule for the first 4 weeks",
              ],
            },
          ],
        },
        {
          t: "flow",
          items: [
            { title: "1", body: "Publish the 8-video plan on the 2× / week rhythm" },
            { title: "2", body: "Track saves, shares and inquiries per pillar" },
            { title: "3", body: "Run the 7-day Lead Gen test with Video 02" },
            { title: "4", body: "Brief a micro-creator and test Spark Ads" },
          ],
        },
      ],
    },
    {
      label: "12 · Summary",
      title: "What this project demonstrates",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Business logic over vanity metrics",
              body: "Every format is tied to one action: saves for education, shares for POV, inquiries for demos. Success means booked appointments, not views.",
            },
            {
              title: "One connected system",
              body: "Organic content, profile, paid test and UGC brief all point to the same offer: the mini-audit.",
            },
            {
              title: "Hands-on execution",
              body: "A live profile, three produced videos and a demo booking site, not just a strategy document.",
            },
          ],
        },
      ],
    },
  ],
  takeaways: [
    "Niche first: “salons, barbershops, studios” makes every hook and CTA specific.",
    "OTM means one idea rebuilt for three formats, not one video posted three times.",
    "A paid test needs thresholds set before launch, and a decision for each failure point.",
  ],
  closing: "Get in touch if you need someone who connects short-form video to real bookings.",
};

export const tiktokMarketingBg: CaseStudy = {
  ...shared,
  date: "Oct 2026",
  scope:
    "Реален профил · 3 готови видеа · демо сайт за записване · 10 кукички + 10 CTA · план за 4 седмици · Lead Gen тест за €245 · UGC бриф",
  title: "TikTok Marketing — PN Digital Services",
  subtitle:
    "Цялостна TikTok система за малки бизнеси с услуги: органично съдържание, платени реклами и бриф за UGC създатели.",
  oneLiner: "От гледания до записани часове.",
  tags: ["TikTok стратегия", "Short-form видео", "Платени реклами", "UGC бриф"],
  projectType: "Концептуален кейс · SoftUni Digital",
  projectStatus:
    "Изградени: реален профил, три заснети и монтирани видеа, демо сайт за записване, кукички, призиви, план за съдържание и бриф за създатели. Целта за 30 дни, бюджетът и праговете са примерни параметри; не се отчитат резултати от кампания.",
  role: "TikTok стратег и създател: стратегия, сценарии, продукция",
  tools: "TikTok, TikTok Ads Manager (Lead Generation), Spark Ads, TikTok Analytics",
  goal: "Квалифицирани запитвания за миниодит от собственици с конкретен проблем със записванията. Примерна цел: 5 органични запитвания за 30 дни.",
  deliverables: [
    "Профил @presiyanmarketing",
    "3 готови видеа",
    "Демо сайт за записване",
    "10 кукички и 10 CTA",
    "Рубрики, OTM и график",
    "План за Lead Gen тест",
    "UGC бриф",
  ],
  sections: [
    {
      label: "01 · Преглед и позициониране",
      title: "Гледанията са лесни. Целта са записаните часове.",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Бранд",
              v: "PN Digital Services прави съдържание, реклами и страници за запитвания за малки бизнеси. В TikTok агенцията се позиционира чрез личния бранд на основателя, @presiyanmarketing.",
            },
            {
              k: "Ниша",
              v: "Салони, барбершопове и студиа в България с екип от 2–5 души. Вече публикуват, но получават малко запитвания и имат празни часове.",
            },
            {
              k: "Защо TikTok",
              v: "Кратките демонстрации показват конкретен проблем за секунди. Коментарите и съобщенията дават темите за следващите видеа.",
            },
          ],
        },
        {
          t: "callout",
          label: "Уникално предложение",
          text: "Свързваме TikTok съдържанието, профила и страницата за записване, за да види малкият бизнес къде губи потенциални клиенти и какво да тества първо.",
        },
        {
          t: "stats",
          items: [
            {
              value: "5",
              label:
                "Органични запитвания за миниодит за 30 дни от собственици с конкретен проблем със записванията. Примерна цел.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Стратегия за съдържание и OTM",
      title: "3 рубрики. Една тема, три формата.",
      blocks: [
        {
          t: "cards",
          items: [
            {
              meta: "01 · изгражда авторитет · мери се със запазвания",
              title: "Бърза диагностика",
              body: "Проверки на профила, биото и пътя до записване. Всяка проверка дава на собственика една конкретна следваща стъпка.",
            },
            {
              meta: "02 · показва как работя · мери се със запитвания",
              title: "Демонстрации и миниодити",
              body: "Една промяна „преди / след“, например бутон „Запази час“, който отваря директно свободните часове.",
            },
            {
              meta: "03 · разпознаването носи споделяния · мери се със споделяния",
              title: "Ежедневието на малкия бизнес",
              body: "POV за познат проблем: вирусен клип и празен час в календара. Завършва с конкретна поправка.",
            },
          ],
        },
        {
          t: "callout",
          label: "OTM · Една тема, много формати",
          text: "Тема: от офертата до записания час.",
        },
        {
          t: "flow",
          items: [
            { title: "Анимиран чеклист", body: "Три проверки, от профила до записването." },
            {
              title: "Запис на екран",
              body: "Преди / след с глас зад кадър: директен бутон „Запази час“ скъсява пътя.",
            },
            {
              title: "Говорещ пред камера",
              body: "Защо аудиторията и проблемът определят офертата, преди да изберем канал.",
            },
          ],
        },
      ],
    },
    {
      label: "03 · План за изпълнение и трендове",
      title: "Ритъм, който един създател може да поддържа",
      blocks: [
        {
          t: "stats",
          items: [
            {
              value: "2 / седмица",
              label:
                "8 видеа за 4 седмици, снимани и монтирани на серии веднъж на две седмици. Вторник: обучение. Петък: POV или демо, редувайки.",
            },
            {
              value: "50 / 25 / 25",
              label: "Микс за първите 4 седмици: 4 обучителни · 2 POV · 2 демо.",
            },
          ],
        },
        {
          t: "table",
          head: ["Формат", "Дял · видеа", "Оценява се по"],
          rows: [
            ["Обучение", "50% · 4", "Запазвания"],
            ["POV хумор", "25% · 2", "Споделяния"],
            ["Демонстрации", "25% · 2", "Запитвания"],
          ],
        },
        {
          t: "p",
          text: "След първия месец: сравнявам публикации от една и съща рубрика и повтарям темите, които предизвикват желаното действие.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "✓ Използвам тренд, когато",
              items: [
                "Собственик на салон го разпознава веднага",
                "Може да се заснеме бързо",
                "Води естествено до един съвет",
                "Аудиото е разрешено за търговска употреба",
              ],
            },
            {
              title: "× Пропускам го, когато",
              items: [
                "Шегата изисква дълго обяснение",
                "Привлича публика извън нишата",
                "Звукът няма подходящ лиценз",
                "Резервен вариант: стандартен POV с оригинален звук и субтитри",
              ],
            },
          ],
        },
        {
          t: "callout",
          label: "Пример · POV „Очакване срещу реалност“",
          text: "„Ще отговоря след работа“ → „Вече си запазих час другаде.“",
        },
      ],
    },
    {
      label: "04 · Примери от нишата",
      title: "5 примера, по един извод от всеки",
      blocks: [
        {
          t: "table",
          head: ["Пример", "Извод"],
          rows: [
            [
              "Xplora BG · анализ на TikTok",
              "Кукички, тръгващи от търсенето: започвам с въпрос, който собственик на салон наистина би потърсил, и показвам как да провери профила си.",
            ],
            [
              "Romanov Media · органични TikTok серии",
              "Повтарящи се персонажи: играя собственик на салон, който във всеки епизод решава един проблем със записванията.",
            ],
            [
              "Reservation.Studio · онлайн резервации",
              "Демо от гледната точка на клиента: на телефон показвам къде се виждат свободните часове и колко стъпки отнема.",
            ],
            [
              "Fashion Point · маркетинг за салони",
              "Сценарии за напомняне: кратко видео с готов текст за потвърждение и един ясен начин за потвърждаване.",
            ],
            [
              "Alex Hormozi · формулиране на офертата",
              "Едно ясно обещание: всяко видео завършва с ползата от миниодита (ще посоча коя стъпка да провериш първо).",
            ],
          ],
        },
      ],
    },
    {
      label: "05 · Оптимизация на профила · Изградено",
      title: "Профил, който казва за кого, какво и следващата стъпка",
      blocks: [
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
        {
          t: "quote",
          text: "Салони, барбершопове, студиа. Гледания → записани часове. Пиши ОДИТ на лично.",
        },
        {
          t: "p",
          text: "Защо работи: за кого в 3 думи, резултатът като гледания → записвания и едно действие с една ключова дума за лично съобщение.",
        },
        {
          t: "cards",
          items: [
            {
              meta: "Закачено 1",
              title: "Авторитет",
              body: "Миниодит на пътя от видеото до записването: коя стъпка проверявам първо.",
            },
            {
              meta: "Закачено 2",
              title: "Стойност",
              body: "Анимиран чеклист с три проверки, които собственикът може да приложи още днес.",
            },
            {
              meta: "Закачено 3",
              title: "Доверие",
              body: "Запис на екран преди / след: промяната на един бутон улеснява записването.",
            },
          ],
        },
      ],
    },
    {
      label: "06 · Система от кукички",
      title: "6 кукички · 6 механики",
      blocks: [
        {
          t: "table",
          head: ["#", "Механика · Формат", "Кукичка"],
          rows: [
            ["01", "Въпрос · Анимиран чеклист", "„Имаш гледания. Къде са запитванията?“"],
            ["02", "Обрат · POV", "„Клипът стана вирусен. Утре пак имаш празен час.“"],
            [
              "03",
              "Негатив · Запис на екран",
              "„Ето къде губиш клиента, който вече е натиснал „Запази час“.“",
            ],
            [
              "04",
              "Преди / след · Сравнение на оферти",
              "„Кое ще запазиш: „Имаме часове“ или „Утре в 15:30“?“",
            ],
            [
              "05",
              "Предизвикателство · Тест с телефон",
              "„Дай телефона си на приятел. Ще намери ли свободен час за 10 секунди?“",
            ],
            [
              "06",
              "Визуална изненада · Анимация",
              "„Графиката с гледанията расте. Календарът остава празен.“",
            ],
          ],
        },
        { t: "p", text: "Топ 6 от 10-те кукички, написани за проекта." },
      ],
    },
    {
      label: "07 · Система от призиви (CTA)",
      title: "6 призива · по едно действие",
      blocks: [
        {
          t: "table",
          head: ["#", "Действие", "CTA"],
          rows: [
            ["01", "Запазване", "„Запази тези три проверки за следващото си видео.“"],
            ["02", "Запитване", "„Пиши ОДИТ на лично за миниодит на записванията.“"],
            ["03", "Споделяне", "„Изпрати го на колега с празни часове.“"],
            ["04", "Коментар", "„Коментирай коя стъпка ти губи най-много клиенти.“"],
            ["05", "Форма", "„Заяви миниодит през формата.“"],
            ["06", "Уебсайт", "„Отвори страницата за миниодита през линка в профила.“"],
          ],
        },
        {
          t: "p",
          text: "Топ 6 от 10-те призива, написани за проекта. Всеки иска точно едно действие.",
        },
      ],
    },
    {
      label: "08 · 3 готови видеа · Изградено",
      title: "Една тема, три формата",
      blocks: [
        {
          t: "media",
          items: [
            {
              kind: "drive",
              id: videos[0],
              title: "Видео 01 · Анимиран чеклист",
              caption: "9:16 · 19 сек · Рубрика 01",
            },
            {
              kind: "drive",
              id: videos[1],
              title: "Видео 02 · Запис на екран + глас",
              caption: "9:16 · 19 сек · демо сайт „Салон Линия“",
            },
            {
              kind: "drive",
              id: videos[2],
              title: "Видео 03 · Говорещ пред камера",
              caption: "1:1 в рамка 9:16 · 40 сек · „Маркетингът накратко“",
            },
          ],
        },
        {
          t: "table",
          head: ["Видео", "Кукичка", "Развитие", "Финал"],
          rows: [
            [
              "01 · Анимиран чеклист",
              "„Имаш гледания. Къде са запитванията?“",
              "Три анимирани карти: профил, био, път до записване.",
              "„Запази тези 3 проверки.“",
            ],
            [
              "02 · Запис на екран + глас",
              "„Може ли клиент да запази час с един клик?“",
              "Преди: бутонът отваря контакти. След: отваря свободните часове.",
              "„Пиши ОДИТ на лично.“",
            ],
            [
              "03 · Говорещ пред камера",
              "„Ако мислиш, че маркетингът е само пускане на реклами…“",
              "Аудитория и проблем → оферта и послание → канал.",
              "„Пиши ОДИТ и ще проверим офертата и пътя на клиента ти.“",
            ],
          ],
        },
        {
          t: "p",
          text: "Видеата са на български, за българския пазар.",
        },
      ],
    },
    {
      label: "09 · Стратегия за тест с TikTok Ads",
      title: "Платен тест: Видео 02 → форма за заявка",
      blocks: [
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: adBefore,
              phone: true,
              alt: "Демо сайт Salon Liniya: бутонът „Запази час“ отваря страница с контакти",
              caption: "Преди: бутонът отваря контакти. Клиентът трябва да пише.",
            },
            {
              kind: "image",
              src: adAfter,
              phone: true,
              alt: "Демо сайт Salon Liniya: същият бутон отваря свободните часове",
              caption: "След: същият бутон вече показва свободните часове.",
            },
          ],
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Защо Видео 02",
              v: "Показва услугата в действие: бутонът „Запази час“ отваря свободните часове. В рекламната версия финалът води към формата за миниодит.",
            },
            {
              k: "Платформа",
              v: "TikTok Ads Manager · цел Lead Generation · 1 рекламна група · 1 версия на видеото",
            },
            {
              k: "Таргетиране",
              v: "Широко, България, 18–54 г. (ядро 22–50), без филтри по интереси",
            },
            { k: "Форма", v: "Вид бизнес · линк · конкретен проблем" },
          ],
        },
        {
          t: "stats",
          items: [
            { value: "€245", label: "€35 на ден × 7 дни" },
            { value: "≥ 1%", label: "CTR към формата" },
            { value: "≥ 8%", label: "Попълнени форми от отворените" },
            { value: "≤ €49", label: "Цена на квалифицирана заявка (CPL)" },
          ],
        },
        {
          t: "p",
          text: "Квалифицирана заявка = собственик на местен бизнес с конкретен проблем със записванията.",
        },
        {
          t: "table",
          head: ["Решение след теста", "Следваща стъпка"],
          rows: [
            ["CTR < 1%", "Сменям кукичката."],
            ["Форма < 8%", "Преглеждам формата."],
            ["CPL > €49", "Проверявам офертата и качеството на заявките."],
          ],
        },
        {
          t: "callout",
          label: "Примерен план за тест",
          text: "Бюджетът и праговете са определени преди старта. Кампанията не е пускана и не се отчитат резултати.",
        },
      ],
    },
    {
      label: "10 · UGC бриф за създатели",
      title: "Бриф, по който създателят може да снима",
      blocks: [
        {
          t: "callout",
          label: "Услуга и основно послание",
          text: "Миниодит за салони, барбершопове и студиа: проследяваме пътя до записването и посочваме една промяна за тест. Едното действие: да заяви миниодит.",
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "3 кукички",
              items: [
                "„С колко клика се запазва час в салона ти?“",
                "„Клиентът ти иска час. Кой бутон натиска?“",
                "„Гледания, но празен календар? Провери това.“",
              ],
            },
            {
              title: "3 CTA · по един във всяка версия",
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
              title: "Да",
              items: [
                "Вертикално 9:16, дневна светлина, чист звук",
                "Разговорен български + субтитри",
                "Реалистичен пример на телефон",
              ],
            },
            {
              title: "Не",
              items: ["Обещания за резултати", "Чужди данни", "Музика без лиценз"],
            },
          ],
        },
        {
          t: "keyValue",
          rows: [
            {
              k: "Крайни материали",
              v: "3 MP4 по 18–25 сек., по едно на кукичка · чиста версия без субтитри + SRT файл · 2 корици · сурови кадри · рекламната версия е с CTA към формата",
            },
            {
              k: "Срок",
              v: "Първа версия до 5 работни дни след одобрение на брифа. Финални файлове до 2 работни дни след обратната връзка.",
            },
            {
              k: "Права за ползване",
              v: "30 дни платено ползване в TikTok за България, договорено писмено. За Spark Ads: 30-дневен код за оторизация.",
            },
          ],
        },
      ],
    },
    {
      label: "11 · Обхват",
      title: "Изградени материали и стратегически параметри",
      blocks: [
        {
          t: "twoCol",
          cols: [
            {
              title: "✓ Изградено",
              items: [
                "TikTok профил @presiyanmarketing: снимка, био, план за закачени видеа",
                "3 заснети и монтирани видеа в 3 формата",
                "Демо сайт за записване „Салон Линия“, използван във Видео 02",
                "10 кукички и 10 призива",
                "Рубрики, OTM, график за публикуване и филтър за трендове",
                "UGC бриф за създатели",
              ],
            },
            {
              title: "~ Примерни параметри",
              items: [
                "Органична цел за 30 дни: 5 квалифицирани запитвания",
                "Бюджет за тест: €35 на ден × 7 дни = €245",
                "Прагове: CTR ≥ 1%, форма ≥ 8%, CPL ≤ €49",
                "Микс и график за първите 4 седмици",
              ],
            },
          ],
        },
        {
          t: "flow",
          items: [
            { title: "1", body: "Публикуване на плана от 8 видеа с ритъм 2× седмично" },
            { title: "2", body: "Проследяване на запазвания, споделяния и запитвания по рубрики" },
            { title: "3", body: "7-дневен Lead Gen тест с Видео 02" },
            { title: "4", body: "Бриф към микро създател и тест на Spark Ads" },
          ],
        },
      ],
    },
    {
      label: "12 · Обобщение",
      title: "Какво показва проектът",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Бизнес логика пред суетни метрики",
              body: "Всеки формат е свързан с едно действие: запазвания за обучението, споделяния за POV, запитвания за демонстрациите. Успехът е записан час, а не гледания.",
            },
            {
              title: "Една свързана система",
              body: "Органичното съдържание, профилът, платеният тест и UGC брифът водят към една и съща оферта: миниодита.",
            },
            {
              title: "Реално изпълнение",
              body: "Реален профил, три готови видеа и демо сайт за записване, а не само стратегически документ.",
            },
          ],
        },
      ],
    },
  ],
  takeaways: [
    "Първо нишата: „салони, барбершопове, студиа“ прави всяка кукичка и всеки призив конкретни.",
    "OTM е една идея, преработена за три формата, а не едно видео, публикувано три пъти.",
    "Платеният тест има нужда от прагове преди старта и от решение за всяка слаба точка.",
  ],
  closing:
    "Свържете се с мен, ако търсите човек, който свързва short-form видеото с реални записвания.",
};
