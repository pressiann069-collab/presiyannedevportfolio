import type { StudyPage } from "./solBor";

// Source: "ThePact — Short-Form Case Study" PDF (Dec 2026), the user's own work.
// The user is still waiting for ThePact's answer, so the work is shown as PENDING:
// not approved, not produced, no results claimed.

const scriptsEn = [
  {
    title: "01 · Fornetti — Sweet Tooth, Fast Hands",
    body: "Hook: two pairs of hands over eight labelled pastries. “I call a flavor. First to grab it, eats it.” The rules, stakes and rivalry land in one line, so viewers start playing before they decide to keep watching.",
    meta: "Game challenge · reflex game + reversal",
  },
  {
    title: "02 · Fornetti — My Eyes Are Up Here",
    body: "Hook: a guy does an obvious double take at a girl's bag. Viewers expect something awkward; the script turns it into a snack joke: he was looking at the Fornetti.",
    meta: "Comic micro-sketch · misdirected flirt line",
  },
  {
    title: "03 · Cineland — I Won't Spoil a Thing",
    body: "Hook: “I won't spoil a thing. Promise.” Dramatic irony: everyone knows the promise will break, and they stay to see how. Three silent looks build to a bleeped whisper.",
    meta: "Comic micro-sketch · silent beats → bleeped payoff",
  },
  {
    title: "04 · Cineland — Is There a Problem?",
    body: "Hook: a woman's seatback jolts during the film. A near-universal pet peeve that ends in a power reversal and a deadpan last shot.",
    meta: "Comic micro-sketch · power reversal",
  },
  {
    title: "05 · GStroy — Dad, Just Tell Him Yourself",
    body: "Hook: “Where's that long thing for shelves? Do you have a shorter one?” A riddle in one line: viewers guess it's a spirit level before Dad names it on speakerphone.",
    meta: "Comic micro-sketch · “name that tool”",
  },
  {
    title: "06 · GStroy — Just One Brush",
    body: "Hook: “We're in here for one brush.” Everyone has said it and everyone knows how it ends; viewers stay to watch the basket fill up.",
    meta: "Couple sketch · basket creep, rule of three",
  },
  {
    title: "07 · TEODOR — Pick Your Suit: Eye Color Edition",
    body: "Hook: “Blue eyes? You'll probably reach for blue first. See how this one works.” A pattern interrupt: the obvious answer is overturned in one line.",
    meta: "Styling demo · counter-intuitive colour pick",
  },
  {
    title: "08 · TEODOR — The Jacket Stays",
    body: "Hook: a purple jacket and a green shirt. Viewers spot the Joker reference before anyone speaks; the consultant keeps the jacket and fixes the look with one shirt.",
    meta: "Styling story · pop-culture roast → confident fix",
  },
  {
    title: "09 · Aula — Wait, Didn't I Hide Those Rows?",
    body: "Hook: pasted rows show two hidden “Pending” orders. Every Excel user has made this mistake; the one-minute fix is Go To Special → Visible cells only.",
    meta: "Excel mini-lesson · visible mistake → fix",
  },
  {
    title: "10 · Aula — Never Tell Your Boss You're Good at Excel",
    body: "Hook: contrarian career advice plus a “Meeting in five” message from the boss. Claude in Excel turns per-Reel data into a short answer. The numbers are labelled on screen as sample data.",
    meta: "AI-in-Excel demo · office irony + data story",
  },
  {
    title: "11 · ECOPACK — Read My Lips: Which Bin?",
    body: "Hook: headphones on, the host mouths a word, and the cards read “JAR” vs “SHARK”. Five rounds of lip-reading, then the right bin in ECOPACK's colour system. Viewers play along.",
    meta: "Party game · lip-reading + sorting quiz",
  },
  {
    title: "12 · ECOPACK — I'll Take It Out Tomorrow",
    body: "Hook: “MONDAY.” An empty jar takes the mug's spot. A white lie everyone tells; by Wednesday the map shows a green bin on the way to the store.",
    meta: "Before / after · procrastination timelapse",
  },
  {
    title: "13 · RE/SHAPE — “Natural,” Two Ways",
    body: "Hook: “Two people tell me, ‘I want it to look natural.’ Are they talking about the same thing?” A question the viewer can't answer yet, about a word they have used.",
    meta: "#AskTheSculptor Q&A · one word, two meanings",
  },
  {
    title: "14 · RE/SHAPE — The Question You Think of in the Elevator",
    body: "Hook: an elevator ding, then “Wait… when will I be able to pick up my kid again?” It turns the forgotten question into a consultation checklist.",
    meta: "#AskTheSculptor Q&A · afterthought → checklist",
  },
];

const scriptsBg = [
  {
    title: "01 · Fornetti — Сладкоусти, бързоръки",
    body: "Кука: два чифта ръце над осем надписани закуски. „Казвам вкус. Който го грабне пръв, го изяжда.“ Правилата, залогът и съперничеството са в едно изречение и зрителят започва да играе, преди да реши дали да гледа.",
    meta: "Игра · рефлекси + обрат",
  },
  {
    title: "02 · Fornetti — Очите ми са тук горе",
    body: "Кука: момче поглежда втори път към чантата на момиче. Зрителят очаква неловък момент, а сценарият го обръща в шега със закуска: той е гледал Fornetti-тата.",
    meta: "Комичен скеч · подвеждащ флирт",
  },
  {
    title: "03 · Cineland — Нищо няма да ти издам",
    body: "Кука: „Нищо няма да ти издам. Обещавам.“ Драматична ирония: всички знаят, че обещанието ще бъде нарушено, и остават да видят как. Три мълчаливи погледа водят до „изпиукан“ шепот.",
    meta: "Комичен скеч · мълчаливи паузи → изпиукан финал",
  },
  {
    title: "04 · Cineland — Има ли проблем?",
    body: "Кука: облегалката на жена в киното се разтриса по време на филма. Почти всеобщо дразнене, което завършва с обрат във властта и безизразен финален кадър.",
    meta: "Комичен скеч · обрат във властта",
  },
  {
    title: "05 · GStroy — Тате, кажи му ти",
    body: "Кука: „Къде е онова дългото за рафтове? Имате ли по-късо?“ Гатанка в едно изречение: зрителят се досеща, че е нивелир, преди таткото да го каже по високоговорителя.",
    meta: "Комичен скеч · „познай инструмента“",
  },
  {
    title: "06 · GStroy — Само една четка",
    body: "Кука: „Влизаме само за една четка.“ Всеки го е казвал и всеки знае как свършва; зрителят остава, за да гледа как кошницата се пълни.",
    meta: "Скеч за двойка · пълнеща се кошница, правило на трите",
  },
  {
    title: "07 · TEODOR — Избери костюм според цвета на очите",
    body: "Кука: „Сини очи? Вероятно първо посягаш към синьо. Виж как стои това.“ Прекъсване на шаблона: очевидният отговор се обръща с едно изречение.",
    meta: "Стайлинг демо · неочакван избор на цвят",
  },
  {
    title: "08 · TEODOR — Сакото остава",
    body: "Кука: лилаво сако и зелена риза. Зрителят разпознава Жокера, преди някой да проговори; консултантът запазва сакото и оправя визията с една риза.",
    meta: "Стайлинг история · поп-култура → уверено решение",
  },
  {
    title: "09 · Aula — Чакай, не бях ли скрил тези редове?",
    body: "Кука: в копирания списък се появяват две скрити поръчки „Pending“. Всеки в Excel е правил тази грешка; решението за минута е Go To Special → Visible cells only.",
    meta: "Excel урок · видима грешка → решение",
  },
  {
    title: "10 · Aula — Никога не казвай на шефа, че знаеш Excel",
    body: "Кука: противоречив кариерен съвет плюс съобщение от шефа „Среща след пет минути“. Claude в Excel превръща данните по Reels в кратък отговор. Числата са обозначени на екрана като примерни.",
    meta: "AI в Excel · офис ирония + история с данни",
  },
  {
    title: "11 · ECOPACK — Чети по устните: кой контейнер?",
    body: "Кука: със слушалки, водещият беззвучно казва дума, а на картите пише „JAR“ срещу „SHARK“. Пет рунда четене по устни и после правилният контейнер по цветовата система на ECOPACK. Зрителят играе с тях.",
    meta: "Парти игра · четене по устни + сортиране",
  },
  {
    title: "12 · ECOPACK — Утре ще го изхвърля",
    body: "Кука: „ПОНЕДЕЛНИК.“ Празен буркан заема мястото на чашата. Лъжа, която всеки си казва; в сряда картата показва зелен контейнер по пътя към магазина.",
    meta: "Преди / след · отлагане в таймлапс",
  },
  {
    title: "13 · RE/SHAPE — „Естествено“ по два начина",
    body: "Кука: „Двама души ми казват ‚Искам да изглежда естествено‘. За едно и също ли говорят?“ Въпрос, на който зрителят още не може да отговори, за дума, която е използвал.",
    meta: "#AskTheSculptor въпроси · една дума, две значения",
  },
  {
    title: "14 · RE/SHAPE — Въпросът, който се сещаш в асансьора",
    body: "Кука: звън на асансьор, после „Чакай… кога ще мога пак да вдигам детето си?“ Забравеният въпрос става списък за подготовка за консултацията.",
    meta: "#AskTheSculptor въпроси · късна мисъл → списък",
  },
];

const en: StudyPage = {
  eyebrow: "Short-Form Copywriting · Pending",
  subtitle:
    "14 shoot-ready vertical video scripts (Reels / TikTok) for 7 brands in 7 industries, from a pastry brand to an aesthetic surgery clinic, written for the agency ThePact.",
  status:
    "Status: pending. The scripts were submitted to ThePact and I am waiting for their answer. They are not approved or produced yet, and no views or results are claimed. The scripts were written in Bulgarian; the English versions are my own adaptation.",
  meta: [
    ["Role", "Copywriter / Short-Form Scriptwriter"],
    ["Agency", "ThePact"],
    ["Scope", "14 scripts · 7 brands · 7 industries"],
    ["Status", "Pending agency response"],
  ],
  tags: [
    "Reels / TikTok",
    "Scriptwriting",
    "Situational humor",
    "Edutainment",
    "Ethical communication",
    "Localization",
  ],
  headline: [
    { value: "14", label: "Shoot-ready vertical scripts" },
    { value: "7", label: "Brands in 7 industries" },
  ],
  sections: [
    {
      label: "01 · Overview",
      title: "Earn the scroll first, sell second",
      blocks: [
        {
          t: "lead",
          text: "Seven clients with almost nothing in common: pastries by the bag, a hardware chain, an e-learning platform, a cinema, a recycling scheme, a menswear store and an aesthetic surgery clinic. Two vertical concepts per brand, each written to be shot as-is.",
        },
        {
          t: "p",
          text: "Every concept starts from something the viewer already does, feels or argues about. The brand is where it happens, or what fixes it. Dialogue, blocking, props, framing and pre-shoot checks are all on the page.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Seven voices, one deadline",
              body: "From a flirty snack brand to a surgeon who can't promise anything, and every script still has to win the first three seconds.",
            },
            {
              title: "Entertainment vs. regulation",
              body: "Humor that works for a bakery would be a liability in aesthetic surgery: no patient stories, no recovery timelines, no before-and-afters.",
            },
            {
              title: "Teach without lecturing",
              body: "Aula and ECOPACK exist to change habits, so viewers leave with one usable skill that doesn't feel like a lesson.",
            },
            {
              title: "Write for a real shoot",
              body: "Small crews, real stores, real stock. Every joke works in one location with a phone on a tripod.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · The 4 Copywriting Pillars",
      title: "One approach, four registers",
      blocks: [
        {
          t: "table",
          head: ["Pillar", "Brands", "Why"],
          rows: [
            [
              "Situational humor & relatable micro-moments",
              "Fornetti, Cineland",
              "For impulse and leisure brands, a moment viewers recognise from their own lives, with the product at the centre of the joke.",
            ],
            [
              "Product storytelling: problem → solution",
              "GStroy, TEODOR",
              "A small, very human problem (a nameless tool, a clashing shirt) lets the product be the payoff, not the pitch.",
            ],
            [
              "Edutainment: simplifying routines",
              "Aula, ECOPACK",
              "When the job is to change a habit, the viewer leaves with one concrete skill, wrapped in a game or mini-drama.",
            ],
            [
              "Expert authority & ethical communication",
              "RE/SHAPE",
              "In a regulated, high-trust category the doctor is a conversation partner: no promises, no patient stories, no timelines.",
            ],
          ],
        },
      ],
    },
    {
      label: "03 · The 14 Scripts",
      title: "Every opening gives the viewer a reason to stay",
      blocks: [{ t: "cards", items: scriptsEn }],
    },
    {
      label: "04 · Sample Script · Cineland",
      title: "“I Won't Spoil a Thing”, beat by beat",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Opening",
              v: "ELLIE: You've seen it. I'm only asking one thing… MAYA: I won't spoil a thing. Promise.",
            },
            {
              k: "First look",
              v: "Right before a big moment, Maya turns to Ellie for a second. Ellie keeps her eyes on the screen. Not a word.",
            },
            {
              k: "Second look",
              v: "Jump cut. Maya holds her gaze; Ellie slowly slides her eyes toward her. Maya snaps back to the screen.",
            },
            {
              k: "Third look",
              v: "Ellie meets her with a raised eyebrow. Maya leans in: “I can't hold it in. At the end…” SFX: BEEEP.",
            },
            {
              k: "Payoff",
              v: "ELLIE: Seriously, Maya?! I haven't even finished my popcorn and I already know the ending!",
            },
            {
              k: "On-screen CTA",
              v: "Tag the friend who also promises: “I won't spoil a thing.” 🤫",
            },
            {
              k: "Production",
              v: "Vertical, shot from the front with the screen behind the camera. One bleep covers the whole whisper; subtitles show only [BEEP].",
            },
          ],
        },
      ],
    },
    {
      label: "05 · Ethical Communication · RE/SHAPE",
      title: "Knowing when not to be funny",
      blocks: [
        {
          t: "p",
          text: "In the #AskTheSculptor series the surgeon answers questions from Instagram. The scripts give adult viewers the words they need for a first consultation instead of selling a procedure.",
        },
        {
          t: "list",
          items: [
            "All lines are written for the video; there are no real patient stories.",
            "No recovery timelines are stated.",
            "The call to action is about preparing for a consultation, not booking a procedure.",
            "The doctor approves the wording before filming.",
          ],
        },
      ],
    },
    {
      label: "06 · Process & Takeaways",
      title: "How the 14 scripts were built",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Insight before idea",
              body: "One sentence about the viewer, not the product.",
            },
            {
              title: "Win the first 3 seconds",
              body: "Would this stop me mid-scroll with the sound off?",
            },
            {
              title: "Write to the frame",
              body: "Blocking, props and camera position next to the joke they support.",
            },
            {
              title: "Build in the safeguards",
              body: "Stock checks, readable labels, sample-data labels and medical sign-off are part of the script.",
            },
          ],
        },
        {
          t: "list",
          items: [
            "Speed without sameness: one repeatable system (insight → hook → beat → button), yet no two brands sound alike.",
            "Range from punchline to protocol: a bleeped spoiler joke for a cinema and a compliance-first Q&A for a surgeon.",
            "Production-first writing: every concept works with a small crew, a real store and a phone on a tripod.",
            "Localization as a creative skill: jokes, rhymes and references rebuilt in English, not just translated (the lip-reading game was rebuilt from scratch).",
          ],
        },
      ],
    },
  ],
  closingTitle: "Need short-form scripts your crew can shoot tomorrow?",
  closing:
    "I write vertical video that switches from cheeky to clinical, with every hook, prop and pre-shoot check on the page.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Full Case Study (PDF)",
};

const bg: StudyPage = {
  eyebrow: "Short-form копирайтинг · Очаква отговор",
  subtitle:
    "14 готови за снимане вертикални видео сценария (Reels / TikTok) за 7 бранда от 7 индустрии, от закуски до клиника за естетична хирургия, написани за агенция ThePact.",
  status:
    "Статус: очаква отговор. Сценариите са изпратени на ThePact и чакам тяхната обратна връзка. Все още не са одобрени или заснети и не се твърдят гледания или резултати.",
  meta: [
    ["Роля", "Копирайтър / сценарист на кратки видеа"],
    ["Агенция", "ThePact"],
    ["Обхват", "14 сценария · 7 бранда · 7 индустрии"],
    ["Статус", "Очаква отговор от агенцията"],
  ],
  tags: [
    "Reels / TikTok",
    "Сценарии",
    "Ситуационен хумор",
    "Edutainment",
    "Етична комуникация",
    "Локализация",
  ],
  headline: [
    { value: "14", label: "Готови за снимане вертикални сценария" },
    { value: "7", label: "Бранда от 7 индустрии" },
  ],
  sections: [
    {
      label: "01 · Общ преглед",
      title: "Първо спри скрола, после продавай",
      blocks: [
        {
          t: "lead",
          text: "Седем клиента почти без нищо общо: закуски на торбичка, верига за строителни стоки, платформа за онлайн обучение, кино, система за рециклиране, магазин за мъжка мода и клиника за естетична хирургия. По два вертикални концепта на бранд, всеки написан така, че да се снима директно.",
        },
        {
          t: "p",
          text: "Всеки концепт започва от нещо, което зрителят вече прави, чувства или за което спори. Брандът е мястото, където се случва, или това, което го решава. Диалогът, мизансценът, реквизитът, кадрирането и проверките преди снимки са на листа.",
        },
        {
          t: "cards",
          items: [
            {
              title: "Седем гласа, един срок",
              body: "От закачлив бранд за закуски до хирург, който не може да обещава нищо, а всеки сценарий пак трябва да спечели първите три секунди.",
            },
            {
              title: "Забавление срещу регулация",
              body: "Хуморът, който работи за пекарна, е риск в естетичната хирургия: без истории на пациенти, без срокове за възстановяване, без „преди и след“.",
            },
            {
              title: "Да учиш, без да поучаваш",
              body: "Aula и ECOPACK съществуват, за да променят навици, затова зрителят си тръгва с едно полезно умение, което не изглежда като урок.",
            },
            {
              title: "Писане за реални снимки",
              body: "Малки екипи, реални магазини, реални стоки. Всяка шега работи на една локация с телефон на статив.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · 4-те стълба на копирайтинга",
      title: "Един подход, четири регистъра",
      blocks: [
        {
          t: "table",
          head: ["Стълб", "Брандове", "Защо"],
          rows: [
            [
              "Ситуационен хумор и разпознаваеми моменти",
              "Fornetti, Cineland",
              "За импулсни и развлекателни брандове: момент, който зрителят познава от живота си, с продукта в центъра на шегата.",
            ],
            [
              "Продуктова история: проблем → решение",
              "GStroy, TEODOR",
              "Малък, много човешки проблем (инструмент без име, неподходяща риза) прави продукта развръзка, а не реклама.",
            ],
            [
              "Edutainment: опростяване на рутини",
              "Aula, ECOPACK",
              "Когато задачата е да се промени навик, зрителят си тръгва с едно конкретно умение, опаковано в игра или мини драма.",
            ],
            [
              "Експертен авторитет и етична комуникация",
              "RE/SHAPE",
              "В регулирана категория, изискваща доверие, лекарят е събеседник: без обещания, без истории на пациенти, без срокове.",
            ],
          ],
        },
      ],
    },
    {
      label: "03 · 14-те сценария",
      title: "Всяко начало дава на зрителя причина да остане",
      blocks: [{ t: "cards", items: scriptsBg }],
    },
    {
      label: "04 · Примерен сценарий · Cineland",
      title: "„Нищо няма да ти издам“, стъпка по стъпка",
      blocks: [
        {
          t: "keyValue",
          rows: [
            {
              k: "Начало",
              v: "ЕЛИ: Ти си го гледала. Само едно те моля… МАЯ: Нищо няма да ти издам. Обещавам.",
            },
            {
              k: "Първи поглед",
              v: "Точно преди важен момент Мая се обръща към Ели за секунда. Ели гледа екрана. Нито дума.",
            },
            {
              k: "Втори поглед",
              v: "Джъмп кът. Мая задържа погледа си; Ели бавно плъзва очи към нея. Мая рязко се връща към екрана.",
            },
            {
              k: "Трети поглед",
              v: "Ели я посреща с вдигната вежда. Мая се навежда: „Не издържам. Накрая…“ Звук: БИИИП.",
            },
            {
              k: "Развръзка",
              v: "ЕЛИ: Сериозно ли, Мая?! Още не съм си изяла пуканките, а вече знам края!",
            },
            {
              k: "Текст на екрана",
              v: "Тагни приятеля, който също обещава: „Нищо няма да ти издам.“ 🤫",
            },
            {
              k: "Продукция",
              v: "Вертикално, отпред, екранът е зад камерата. Един „бийп“ покрива целия шепот; субтитрите показват само [BEEP].",
            },
          ],
        },
      ],
    },
    {
      label: "05 · Етична комуникация · RE/SHAPE",
      title: "Да знаеш кога да не си смешен",
      blocks: [
        {
          t: "p",
          text: "В поредицата #AskTheSculptor хирургът отговаря на въпроси от Instagram. Сценариите дават на зрителите думите, които им трябват за първа консултация, вместо да продават процедура.",
        },
        {
          t: "list",
          items: [
            "Всички реплики са написани за видеото; няма истински истории на пациенти.",
            "Не се посочват срокове за възстановяване.",
            "Призивът е за подготовка за консултация, а не за записване за процедура.",
            "Лекарят одобрява текста преди снимките.",
          ],
        },
      ],
    },
    {
      label: "06 · Процес и изводи",
      title: "Как бяха изградени 14-те сценария",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Първо инсайт, после идея",
              body: "Едно изречение за зрителя, не за продукта.",
            },
            {
              title: "Спечели първите 3 секунди",
              body: "Би ли ме спряло това по средата на скрола без звук?",
            },
            {
              title: "Пиши за кадъра",
              body: "Мизансцен, реквизит и позиция на камерата до шегата, която поддържат.",
            },
            {
              title: "Вгради предпазителите",
              body: "Проверка на наличности, четливи етикети, обозначени примерни данни и одобрение от лекаря са част от сценария.",
            },
          ],
        },
        {
          t: "list",
          items: [
            "Бързина без еднаквост: една повторяема система (инсайт → кука → развитие → финал), но никои два бранда не звучат еднакво.",
            "От шега до протокол: „изпиукан“ спойлер за кино и строго съобразени въпроси и отговори за хирург.",
            "Писане с мисъл за продукцията: всеки концепт работи с малък екип, реален магазин и телефон на статив.",
            "Локализацията като творческо умение: шегите, римите и препратките са пресъздадени на английски, а не просто преведени (играта с четене по устни е изградена наново).",
          ],
        },
      ],
    },
  ],
  closingTitle: "Нужни са ви сценарии за кратки видеа, които екипът ви може да снима утре?",
  closing:
    "Пиша вертикални видеа, които минават от закачливо към клинично, с всяка кука, реквизит и проверка преди снимки на листа.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж целия кейс (PDF)",
};

export const thePactStudy = { en, bg };
