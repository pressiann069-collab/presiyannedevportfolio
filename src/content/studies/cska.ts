import type { StudyPage } from "./solBor";

// Source: "CSKA & Bulgarian Armwrestling • 90 Videos v2.1" working plan (PDF, 20.12.2026).
// It is a proposal: the pilot-results table in the PDF is still blank, so no results are claimed.

const en: StudyPage = {
  eyebrow: "Short-Form Content Strategy · Sent to CSKA",
  subtitle:
    "A 90-video short-form plan for CSKA Armwrestling and the Bulgarian Armwrestling profile: a four-week pilot, shoot-ready sheets, an inquiry process that turns comments into first practices, and a sponsor mini-offer.",
  status:
    "Status: proposal sent to CSKA, awaiting their reply (working plan v2.1). The four-week pilot has not been filmed yet and the pilot-results table in the PDF is still empty, so no views, members or sponsor results are claimed.",
  meta: [
    ["Role", "Content strategy, scriptwriting, production plan"],
    ["For", "CSKA Armwrestling × Bulgarian Armwrestling"],
    ["Scope", "90 video ideas · 4-week pilot · 8 shooting sheets · sponsor offer"],
    ["Format", "Reels / TikTok, 9:16, BG + EN subtitles"],
  ],
  tags: [
    "Short-form video",
    "Content strategy",
    "Scriptwriting",
    "Sports marketing",
    "Lead handling",
    "Sponsorship",
  ],
  headline: [
    { value: "90", label: "Video ideas in 11 rubrics" },
    { value: "8", label: "Operator-ready shooting sheets for the pilot" },
  ],
  sections: [
    {
      label: "01 · Overview",
      title: "Two short videos a week: one for reach, one for conversion",
      blocks: [
        {
          t: "lead",
          text: "A four-week test with two short videos per week. The club gives an operator, two or three athletes and 15–20 minutes of one regular training session; the official profile gets eight videos that present the team, invite new people into the gym and show sponsors how the club works with an audience.",
        },
        {
          t: "p",
          text: "Athletes speak Bulgarian. The same edit serves two profiles: CSKA Armwrestling in Bulgarian, and Bulgarian Armwrestling with English subtitles that present CSKA as a club from Sofia. Picture and sound are edited once; only the text layers differ.",
        },
      ],
    },
    {
      label: "02 · First-month pilot",
      title: "Tuesday builds the audience, Friday converts it",
      blocks: [
        {
          t: "table",
          head: ["Week", "Video 1 · Reach (Tue)", "Video 2 · Conversion (Fri)", "Who it serves"],
          rows: [
            [
              "1",
              "#14 VS-1: Powerlifter vs. CSKA puller",
              "#40 Strong in the gym. First armwrestling lesson.",
              "Broad strength audience → beginners",
            ],
            [
              "2",
              "#01 Strongest grip at CSKA? Guess the number.",
              "#44 Rank them by years of training.",
              "Local followers meet the team",
            ],
            [
              "3",
              "#31 You're the ref. Foul or clean?",
              "#17 VS-2: Coach's weak arm vs. 5 strangers",
              "International debate → open-table night",
            ],
            [
              "4",
              "#89 Guess coach's grip before the number.",
              "#52 Who got you through the door at CSKA?",
              "Sponsor-ready demo → bring-a-friend",
            ],
          ],
        },
        {
          t: "quote",
          text: "He deadlifts 250 kg. Our guy weighs 70. Who wins? (Opening of video #14, VS-1)",
        },
      ],
    },
    {
      label: "03 · All 90 ideas",
      title: "Eleven rubrics, each with the signal it is judged on",
      blocks: [
        {
          t: "table",
          head: ["Rubric", "Ideas", "What we track"],
          rows: [
            ["Challenges", "15", "Rewatches and predictions"],
            ["Gym Humor", "15", "Shares"],
            ["Learning", "10", "Saves"],
            ["Myths vs. Reality", "10", "Comments with arguments"],
            ["Athlete Stories", "8", "Average watch time"],
            ["Experiments", "8", "Rewatches"],
            ["Rookie vs. Veteran", "6", "Questions from beginners"],
            ["Behind the Scenes", "5", "Profile visits"],
            ["Guess Who", "5", "Answers"],
            ["Competitions", "4", "Shares and follows"],
            ["Partner Formats", "4", "Inquiries and meetings"],
          ],
        },
        {
          t: "callout",
          label: "VS · Club vs. the Outside World",
          text: "A five-episode micro-series inside the rubrics: athletes from other sports (powerlifters, strongmen) pull against CSKA. “Gym strength vs. armwrestling technique” is the most shared argument in the sport, so VS is the reach engine; one episode every second week, with a guest safety protocol (waiver, referee, maximum three full-effort pulls).",
        },
      ],
    },
    {
      label: "04 · Production standard",
      title: "Film once, publish twice",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Length per rubric",
              body: "From 7–15 s for loopable gym humor to 30–45 s for athlete stories; the number or winner is never revealed before 70% of the clip.",
            },
            {
              title: "Shooting sheets",
              body: "Each sheet gives the operator the task, preparation, first frame, 6–10 numbered shots with lines and phone position, the edit timeline and the publishing text.",
            },
            {
              title: "Master-once workflow",
              body: "One master edit with no burned-in text, then BG and EN text tracks in one project and two exports, plus a QA checklist before posting.",
            },
            {
              title: "Three alternative styles",
              body: "Raw, POV and a three-part tournament series, rotated after the first month so the feed does not repeat itself.",
            },
          ],
        },
      ],
    },
    {
      label: "05 · From comment to first practice",
      title: "Every keyword is a person ready to come",
      blocks: [
        {
          t: "p",
          text: "Every video ends with a keyword: “МАСА” for locals who want a free first practice, “VS” for athletes from other sports. One named person answers both profiles within two hours in the day, using a three-step script, and logs each inquiry.",
        },
        {
          t: "flow",
          items: [
            { title: "NEW", body: "Comment or DM with the keyword" },
            { title: "REPLIED", body: "Welcome + one question" },
            { title: "BOOKED", body: "Day, time, address, what to bring" },
            { title: "CAME", body: "Reminder 24 h before" },
            { title: "MEMBER", body: "Follow-up the day after" },
          ],
        },
      ],
    },
    {
      label: "06 · Sponsor mini-offer",
      title: "Three packages tied to the partner formats",
      blocks: [
        {
          t: "table",
          head: ["Package", "Built on", "Fits", "Indicative start"],
          rows: [
            [
              "A · In the Gym",
              "#87 + natural product presence",
              "Chalk, straps, drinks, supplements, apparel",
              "€300–600 / month",
            ],
            [
              "B · Branded Challenge",
              "#89 recurring challenge, #90 finale",
              "Sports retail, gyms, energy drinks, banks, telecoms",
              "€1,500–3,000 / series",
            ],
            [
              "C · Corporate Team-building",
              "#88 + #90 host format",
              "Companies with 15–150 employees",
              "€800–1,500 / event",
            ],
          ],
        },
        {
          t: "p",
          text: "The prices are a starting frame for first talks, confirmed after the pilot. Rules: every sponsored video carries the paid-partnership label, the brand never interrupts the first two seconds, no health or strength claims, and the club approves every integration.",
        },
      ],
    },
  ],
  closingTitle: "Need a short-form plan your team can actually film?",
  closing:
    "I build content plans with the scripts, shooting sheets and inquiry process already on the page, so a small team can start filming the next training session.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Full Plan (PDF)",
};

const bg: StudyPage = {
  eyebrow: "Стратегия за кратко видео съдържание · Изпратено на ЦСКА",
  subtitle:
    "План за 90 кратки видеа за ЦСКА Армрестлинг и профила Bulgarian Armwrestling: четириседмичен пилот, готови сценарии за снимане, процес, който превръща коментарите в първи тренировки, и мини оферта за спонсори.",
  status:
    "Статус: предложението е изпратено на ЦСКА и очаква отговор (работен план v2.1). Четириседмичният пилот още не е заснет, а таблицата с резултатите в PDF-а е празна, така че не се твърдят гледания, нови членове или спонсорски резултати.",
  meta: [
    ["Роля", "Контент стратегия, сценарии, продукционен план"],
    ["За", "ЦСКА Армрестлинг × Bulgarian Armwrestling"],
    ["Обхват", "90 идеи · 4-седмичен пилот · 8 сценария за снимане · спонсорска оферта"],
    ["Формат", "Reels / TikTok, 9:16, BG + EN субтитри"],
  ],
  tags: [
    "Кратко видео",
    "Контент стратегия",
    "Сценарии",
    "Спортен маркетинг",
    "Обработка на запитвания",
    "Спонсорство",
  ],
  headline: [
    { value: "90", label: "Идеи за видеа в 11 рубрики" },
    { value: "8", label: "Готови сценарии за снимане за пилота" },
  ],
  sections: [
    {
      label: "01 · Общ преглед",
      title: "Две кратки видеа седмично: едно за обхват, едно за конверсия",
      blocks: [
        {
          t: "lead",
          text: "Четириседмичен тест с две кратки видеа седмично. Клубът осигурява оператор, двама-трима състезатели и 15–20 минути от една редовна тренировка; официалният профил получава осем видеа, които представят отбора, канят нови хора в залата и показват на спонсорите как клубът работи с аудитория.",
        },
        {
          t: "p",
          text: "Състезателите говорят на български. Един и същ монтаж обслужва два профила: ЦСКА Армрестлинг на български и Bulgarian Armwrestling с английски субтитри, който представя ЦСКА като клуб от София. Картината и звукът се монтират веднъж; разликата е само в текстовете.",
        },
      ],
    },
    {
      label: "02 · Пилот за първия месец",
      title: "Вторник събира аудиторията, петък я превръща в действие",
      blocks: [
        {
          t: "table",
          head: ["Седмица", "Видео 1 · Обхват (вт)", "Видео 2 · Конверсия (пт)", "За кого е"],
          rows: [
            [
              "1",
              "#14 VS-1: Пауърлифтър срещу състезател на ЦСКА",
              "#40 Силен във фитнеса. Първи урок по армрестлинг.",
              "Широка аудитория → начинаещи",
            ],
            [
              "2",
              "#01 Най-силният захват в ЦСКА? Познай числото.",
              "#44 Подреди ги по години тренировки.",
              "Местните последователи опознават отбора",
            ],
            [
              "3",
              "#31 Ти си съдията. Фал или чисто?",
              "#17 VS-2: Слабата ръка на треньора срещу 5 непознати",
              "Международен спор → вечер на отворената маса",
            ],
            [
              "4",
              "#89 Познай захвата на треньора преди числото.",
              "#52 Кой те доведе в ЦСКА?",
              "Демо за спонсори → доведи приятел",
            ],
          ],
        },
        {
          t: "quote",
          text: "„Вдига 250 кг от земя. Нашият тежи 70. Кой печели?“ (начало на видео #14, VS-1)",
        },
      ],
    },
    {
      label: "03 · Всички 90 идеи",
      title: "Единадесет рубрики, всяка с показател, по който се оценява",
      blocks: [
        {
          t: "table",
          head: ["Рубрика", "Идеи", "Какво следим"],
          rows: [
            ["Предизвикателства", "15", "Повторни гледания и прогнози"],
            ["Хумор от залата", "15", "Споделяния"],
            ["Обучение", "10", "Запазвания"],
            ["Митове и реалност", "10", "Коментари с аргументи"],
            ["Истории на състезатели", "8", "Средно време на гледане"],
            ["Експерименти", "8", "Повторни гледания"],
            ["Новак срещу ветеран", "6", "Въпроси от начинаещи"],
            ["Зад кадър", "5", "Посещения на профила"],
            ["Познай кой", "5", "Отговори"],
            ["Състезания", "4", "Споделяния и последвания"],
            ["Формати с партньори", "4", "Запитвания и срещи"],
          ],
        },
        {
          t: "callout",
          label: "VS · Клубът срещу външния свят",
          text: "Мини поредица от пет епизода в рамките на рубриките: състезатели от други спортове (пауърлифтъри, стронгмени) дърпат срещу ЦСКА. „Сила от фитнеса срещу техника в армрестлинга“ е най-споделяният спор в спорта, затова VS е двигателят на обхвата; по един епизод на всеки две седмици, с протокол за безопасност на гостите (декларация, съдия, най-много три дърпания с пълна сила).",
        },
      ],
    },
    {
      label: "04 · Стандарт за продукция",
      title: "Снимаш веднъж, публикуваш два пъти",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Дължина по рубрика",
              body: "От 7–15 с за хумор, който се повтаря в цикъл, до 30–45 с за истории на състезатели; числото или победителят никога не се показват преди 70% от клипа.",
            },
            {
              title: "Сценарии за снимане",
              body: "Всеки сценарий дава на оператора задачата, подготовката, първия кадър, 6–10 номерирани кадъра с реплики и позиция на телефона, монтажа и текста за публикуване.",
            },
            {
              title: "Един основен монтаж",
              body: "Един монтаж без вграден текст, после BG и EN текстови слоеве в един проект и два експорта, плюс проверка по списък преди публикуване.",
            },
            {
              title: "Три алтернативни стила",
              body: "Raw, POV и турнирна поредица от три части, които се редуват след първия месец, за да не се повтаря профилът.",
            },
          ],
        },
      ],
    },
    {
      label: "05 · От коментар до първа тренировка",
      title: "Всяка ключова дума е човек, готов да дойде",
      blocks: [
        {
          t: "p",
          text: "Всяко видео завършва с ключова дума: „МАСА“ за местни, които искат безплатна първа тренировка, и „VS“ за състезатели от други спортове. Един определен човек отговаря и в двата профила до два часа през деня по сценарий от три стъпки и записва всяко запитване.",
        },
        {
          t: "flow",
          items: [
            { title: "NEW", body: "Коментар или съобщение с ключовата дума" },
            { title: "REPLIED", body: "Поздрав + един въпрос" },
            { title: "BOOKED", body: "Ден, час, адрес, какво да носи" },
            { title: "CAME", body: "Напомняне 24 ч преди" },
            { title: "MEMBER", body: "Обратна връзка на следващия ден" },
          ],
        },
      ],
    },
    {
      label: "06 · Мини оферта за спонсори",
      title: "Три пакета, свързани с форматите за партньори",
      blocks: [
        {
          t: "table",
          head: ["Пакет", "Основа", "Подходящ за", "Ориентировъчна цена"],
          rows: [
            [
              "A · В залата",
              "#87 + естествено присъствие на продукта",
              "Магнезий, ленти, напитки, добавки, облекло",
              "€300–600 / месец",
            ],
            [
              "B · Брандирано предизвикателство",
              "#89 повтарящо се предизвикателство, финал #90",
              "Спортни магазини, фитнеси, енергийни напитки, банки, телекоми",
              "€1 500–3 000 / поредица",
            ],
            [
              "C · Корпоративен тиймбилдинг",
              "#88 + формат с домакин #90",
              "Компании с 15–150 служители",
              "€800–1 500 / събитие",
            ],
          ],
        },
        {
          t: "p",
          text: "Цените са отправна точка за първите разговори и се потвърждават след пилота. Правила: всяко спонсорирано видео носи етикет за платено партньорство, брандът никога не прекъсва първите две секунди, без твърдения за здраве или сила, и клубът одобрява всяка интеграция.",
        },
      ],
    },
  ],
  closingTitle: "Нужен ви е план за кратко видео, който екипът ви може наистина да заснеме?",
  closing:
    "Изграждам контент планове, в които сценариите, кадрите и процесът за запитвания вече са на листа, така че малък екип може да снима още на следващата тренировка.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж целия план (PDF)",
};

export const cskaStudy = { en, bg };
