/** Rich content for a video project page (rendered by VideoCaseStudy).
 * Source: "CapCut Showcase — Short-Form Video Production & AI Prompting" (PDF on the page). */
export type VideoMedia =
  { kind: "drive"; id: string } | { kind: "image"; src: string; alt: string };

export type Still = { src: string; label: string; note?: string };

export type VideoTask = {
  label: string;
  title: string;
  badges: string[];
  /** [label, text] boxes, e.g. "Format & goal". */
  notes: [string, string][];
  flowTitle?: string;
  flow?: string[];
  flowText?: string;
  stills?: Still[];
  focus?: { label: string; text: string; useLabel: string; use: string };
  quotesTitle?: string;
  quotes?: [string, string][];
  quotesNote?: string;
  whyTitle?: string;
  why?: [string, string][];
  media: VideoMedia;
};

export type VideoCase = {
  subtitle: string;
  meta: [string, string][];
  overviewLabel: string;
  overviewTitle: string;
  overview: string;
  pillars: [string, string][];
  toolsLabel: string;
  tools: string[];
  tasks: VideoTask[];
  promptLabel: string;
  promptTitle: string;
  promptIntro: string;
  prompt: string;
  /** [title, chips, why] */
  layers: [string, string, string][];
  closingLabel: string;
  closingTitle: string;
  results: [string, string, string][];
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  labels: {
    openDrive: string;
    pdf: string;
    tags: string[];
    related: [string, string][];
  };
};

const SKIT = "1_2_HmwtHoiYi4pOXSr_M8n0D2hrGRR_0";
const VLOG = "1dPhya6m0W7ZP_cs67L_LEeq3CesrMj4c";

const img = {
  before: "projects/capcut-removal-before.jpg",
  after: "projects/capcut-removal-after.jpg",
  vlog1: "projects/capcut-vlog-01.jpg",
  vlog2: "projects/capcut-vlog-02.jpg",
  vlog3: "projects/capcut-vlog-03.jpg",
  screen: "projects/capcut-prompt-screen.jpg",
};

const related: [string, string][] = [
  ["content-management-pn-digital", "Content Management"],
  ["tiktok-marketing-pn-digital", "TikTok Marketing"],
];

const prompt =
  "Create an 8-second cinematic, photorealistic video in vertical 9:16 format. A gigantic emperor penguin, approximately four metres tall, is chasing an adult man down a snow-covered street in a quiet European town. The man wears a bright red winter jacket, dark trousers and winter boots. He runs towards the camera and briefly looks over his shoulder with a surprised, comically frightened expression. Behind him, the enormous penguin waddles rapidly in pursuit, flapping its wings for balance and kicking up small clouds of snow. Its black-and-white feathers and orange neck markings are realistic and detailed. Keep the penguin visibly much taller than the man throughout the scene. Use one continuous tracking shot: the camera moves backwards at the man’s running speed, keeping both characters visible, with the man in the foreground and the penguin behind him. Snow-covered buildings, parked cars and street lamps establish the scale of the penguin. Use soft winter daylight, natural shadows, cool blue tones in the surroundings and a vivid red jacket. The mood is an exciting but humorous movie chase. Maintain consistent character appearances, believable running movements and stable anatomy. End with the chase still continuing. No injuries, blood, text, subtitles, logos or watermarks.";

const en: VideoCase = {
  subtitle:
    "A hands-on project: core editing, template-based storytelling and Text-to-Video prompt architecture.",
  meta: [
    ["Role", "Editing · storytelling · prompt engineering"],
    ["Tools", "CapCut, Custom Removal, templates, voice-over & text, AI Text-to-Video"],
    ["Format", "Vertical 9:16 · 8–30 s"],
    ["Date", "October 2026"],
  ],
  overviewLabel: "01 · Overview",
  overviewTitle: "Marketers who can edit test more ideas",
  overview:
    "Short-form video is the default format on TikTok, Reels and Shorts. Being able to cut, pace and brief video myself means faster creative tests, without waiting on a production team.",
  pillars: [
    [
      "Editing fundamentals",
      "Trim, cut, attach, split, rearrange, and background removal with Custom Removal.",
    ],
    [
      "Rhythm & storytelling",
      "Template-based pacing, voice-over and on-screen text that turn phone footage into a story.",
    ],
    [
      "AI video prompting",
      "A structured Text-to-Video prompt with scale, camera, lighting and consistency controls.",
    ],
  ],
  toolsLabel: "Tools",
  tools: [
    "CapCut",
    "Custom Removal",
    "CapCut templates",
    "Voice-over & text",
    "AI video · Text to video",
    "Dreamina Seedance 2.5",
  ],
  tasks: [
    {
      label: "02 · Project 1 · Mini case",
      title: "Editing fundamentals & Custom Removal",
      badges: ["Built · Finished video", "20–30 s", "Own footage, photos & audio"],
      notes: [
        [
          "Format & goal",
          "A 20–30 second edit built from my own clips, photos and audio. The goal: practise the edit every short-form ad depends on: open strong, keep the pace, end clean.",
        ],
      ],
      flowTitle: "Pacing & flow",
      flow: ["trim", "cut", "split", "rearrange", "attach"],
      flowText:
        "Dead time trimmed and cut out, clips split into beats, shots rearranged into a clear order, then video, photos and audio attached into one continuous sequence.",
      stills: [
        { src: img.before, label: "Before" },
        { src: img.after, label: "After" },
      ],
      focus: {
        label: "Focus · Custom Removal",
        text: "Background removed to isolate the subject, no green screen needed.",
        useLabel: "Marketing use:",
        use: "clean product cut-outs, talking-head overlays on screen recordings, and branded backgrounds for ads.",
      },
      media: { kind: "drive", id: SKIT },
    },
    {
      label: "03 · Project 2 · Mini case",
      title: "Weekend vlog: everyday footage, real story",
      badges: ["Built · Finished video", "Template-based", "Shot on a phone · storyboard"],
      notes: [],
      stills: [
        { src: img.vlog1, label: "01 · Opening shot", note: "text accent sets the scene" },
        { src: img.vlog2, label: "02 · Beat-synced cuts", note: "template rhythm drives pace" },
        { src: img.vlog3, label: "03 · Voice-over close", note: "narration ties it together" },
      ],
      flowTitle: "Workflow",
      flow: ["capture", "template", "pace", "voice-over", "text accents"],
      whyTitle: "Why it matters for brands",
      why: [
        [
          "Organic TikTok / Reels:",
          "the same structure powers day-in-the-life and behind-the-scenes posts.",
        ],
        ["UGC-style ads:", "phone footage + voice-over feels native, not produced."],
        ["Brand storytelling:", "event recaps or “a day at the salon” without a film crew."],
      ],
      media: { kind: "drive", id: VLOG },
    },
    {
      label: "04 · Project 3 · AI Text-to-Video",
      title: "A giant penguin chase, directed in words",
      badges: [
        "Prompt architecture · Production brief",
        "Text to video",
        "Dreamina Seedance 2.5",
        "8 s · 9:16",
      ],
      notes: [
        [
          "Deliverable",
          "Production-ready direction engineered for consistency, scale and camera control before spending render credits.",
        ],
      ],
      quotesTitle: "Key lines",
      quotes: [
        [
          "01 Format & scale",
          "“Create an 8-second cinematic, photorealistic video in vertical 9:16 format. A gigantic emperor penguin, approximately four metres tall…”",
        ],
        [
          "02 Subjects & contrast",
          "“The man wears a bright red winter jacket… Its black-and-white feathers and orange neck markings are realistic and detailed.”",
        ],
        [
          "03 Camera",
          "“Use one continuous tracking shot: the camera moves backwards at the man’s running speed, keeping both characters visible.”",
        ],
        [
          "04 Lighting & tone · 05 Consistency",
          "“Use soft winter daylight, natural shadows, cool blue tones… Maintain consistent character appearances, believable running movements and stable anatomy… No injuries, blood, text, subtitles, logos or watermarks.”",
        ],
      ],
      quotesNote: "Key lines shown verbatim · the full ~200-word prompt is below.",
      media: {
        kind: "image",
        src: img.screen,
        alt: "CapCut AI video panel: Text to video with the penguin prompt and the Dreamina Seedance 2.5 model",
      },
    },
  ],
  promptLabel: "05 · Prompt anatomy",
  promptTitle: "5 layers of control and why each is there",
  promptIntro: "The full prompt:",
  prompt,
  layers: [
    [
      "Format & scale",
      "8 s · photorealistic · vertical 9:16 · “four metres tall” · buildings, cars, lamps",
      "Locks the frame for TikTok/Reels and gives the model real-world scale references, so the giant doesn't shrink mid-shot.",
    ],
    [
      "Subjects & contrast",
      "red jacket vs. cold snow · black-and-white penguin, orange markings",
      "One saturated colour keeps the hero readable on a small screen; detailed traits keep both characters recognisable.",
    ],
    [
      "Camera movement",
      "one continuous tracking shot · camera moves backwards at running speed",
      "A single defined move avoids random cuts and keeps man and penguin in frame together.",
    ],
    [
      "Lighting & tone",
      "soft winter daylight · natural shadows · cool blue tones · humorous chase",
      "Sets the genre (comedy, not horror) and keeps the colour grade consistent.",
    ],
    [
      "Consistency constraints",
      "stable anatomy · consistent looks · no text, logos, watermarks, injuries",
      "Prevents typical AI artefacts (anatomy drift, morphing, baked-in text) and keeps the clip brand-safe.",
    ],
  ],
  closingLabel: "06 · Why it matters",
  closingTitle: "From editing skills to marketing results",
  results: [
    [
      "1→3+",
      "Faster creative testing",
      "One shoot → 3+ hook variants for same-day A/B testing on TikTok and Reels.",
    ],
    [
      "9:16",
      "Native formats",
      "Vertical, paced and captioned for sound-off viewing, the way short-form platforms expect it.",
    ],
    [
      "AI",
      "Better AI briefs",
      "Structured prompts mean fewer wasted generations and more control over brand consistency.",
    ],
  ],
  ctaTitle: "Want to see more projects?",
  ctaText: "This showcase sits alongside my Content Management and TikTok Marketing case studies.",
  ctaLabel: "Let's Talk About Your Content",
  labels: {
    openDrive: "Open in Google Drive",
    pdf: "View Full Case Study (PDF)",
    tags: ["CapCut", "Short-Form Video", "Video Editing", "AI Prompting"],
    related,
  },
};

const bg: VideoCase = {
  subtitle:
    "Практически проект: основи на монтажа, разказване с темплейт и архитектура на Text-to-Video промпт.",
  meta: [
    ["Роля", "Монтаж · сторителинг · промпт инженерство"],
    ["Инструменти", "CapCut, Custom Removal, темплейти, глас и текст, AI Text-to-Video"],
    ["Формат", "Вертикално 9:16 · 8–30 сек"],
    ["Дата", "Октомври 2026"],
  ],
  overviewLabel: "01 · Преглед",
  overviewTitle: "Маркетолозите, които монтират, тестват повече идеи",
  overview:
    "Short-form видеото е основният формат в TikTok, Reels и Shorts. Когато мога сам да режа, да давам ритъм и да пиша задание за видео, креативните тестове стават по-бързо, без да чакам продукционен екип.",
  pillars: [
    [
      "Основи на монтажа",
      "Trim, cut, attach, split, rearrange и премахване на фона с Custom Removal.",
    ],
    [
      "Ритъм и сторителинг",
      "Темпо по темплейт, глас зад кадър и текст на екрана, които превръщат кадри от телефона в история.",
    ],
    [
      "Промптинг за AI видео",
      "Структуриран Text-to-Video промпт с контрол на мащаба, камерата, светлината и консистентността.",
    ],
  ],
  toolsLabel: "Инструменти",
  tools: [
    "CapCut",
    "Custom Removal",
    "CapCut темплейти",
    "Глас и текст",
    "AI видео · Text to video",
    "Dreamina Seedance 2.5",
  ],
  tasks: [
    {
      label: "02 · Проект 1 · Мини кейс",
      title: "Основи на монтажа и Custom Removal",
      badges: ["Изградено · Готово видео", "20–30 сек", "Мои кадри, снимки и аудио"],
      notes: [
        [
          "Формат и цел",
          "Монтаж от 20–30 секунди от мои клипове, снимки и аудио. Целта: да упражня монтажа, от който зависи всяка short-form реклама: силно начало, задържан ритъм, чист край.",
        ],
      ],
      flowTitle: "Темпо и поток",
      flow: ["trim", "cut", "split", "rearrange", "attach"],
      flowText:
        "Празното време е изрязано, клиповете са разделени на тактове, кадрите са пренаредени в ясен ред, а видеото, снимките и аудиото са съединени в една непрекъсната последователност.",
      stills: [
        { src: img.before, label: "Преди" },
        { src: img.after, label: "След" },
      ],
      focus: {
        label: "Фокус · Custom Removal",
        text: "Фонът е премахнат, за да се отдели героят, без зелен екран.",
        useLabel: "Приложение в маркетинга:",
        use: "чисто изрязани продукти, говорещ човек върху запис на екран и брандирани фонове за реклами.",
      },
      media: { kind: "drive", id: SKIT },
    },
    {
      label: "03 · Проект 2 · Мини кейс",
      title: "Уикенд влог: обикновени кадри, истинска история",
      badges: ["Изградено · Готово видео", "По темплейт", "Заснето с телефон · сториборд"],
      notes: [],
      stills: [
        { src: img.vlog1, label: "01 · Начален кадър", note: "текстов акцент задава сцената" },
        { src: img.vlog2, label: "02 · Срезове в ритъма", note: "темплейтът движи темпото" },
        { src: img.vlog3, label: "03 · Финал с глас", note: "разказът свързва всичко" },
      ],
      flowTitle: "Процес",
      flow: ["заснемане", "темплейт", "темпо", "глас зад кадър", "текстови акценти"],
      whyTitle: "Защо е важно за брандовете",
      why: [
        [
          "Органичен TikTok / Reels:",
          "същата структура работи за публикации „ден от живота“ и „зад кулисите“.",
        ],
        [
          "Реклами в UGC стил:",
          "кадри от телефон + глас зад кадър изглеждат естествено, а не продуцирано.",
        ],
        ["Брандов сторителинг:", "обобщения от събития или „един ден в салона“ без снимачен екип."],
      ],
      media: { kind: "drive", id: VLOG },
    },
    {
      label: "04 · Проект 3 · AI Text-to-Video",
      title: "Гонитба с гигантски пингвин, режисирана с думи",
      badges: [
        "Архитектура на промпт · Продукционно задание",
        "Text to video",
        "Dreamina Seedance 2.5",
        "8 сек · 9:16",
      ],
      notes: [
        [
          "Резултат",
          "Готова за продукция режисура, изградена за консистентност, мащаб и контрол на камерата, преди да се похарчат кредити за рендериране.",
        ],
      ],
      quotesTitle: "Ключови редове",
      quotes: [
        [
          "01 Формат и мащаб",
          "“Create an 8-second cinematic, photorealistic video in vertical 9:16 format. A gigantic emperor penguin, approximately four metres tall…”",
        ],
        [
          "02 Герои и контраст",
          "“The man wears a bright red winter jacket… Its black-and-white feathers and orange neck markings are realistic and detailed.”",
        ],
        [
          "03 Камера",
          "“Use one continuous tracking shot: the camera moves backwards at the man’s running speed, keeping both characters visible.”",
        ],
        [
          "04 Светлина и тон · 05 Консистентност",
          "“Use soft winter daylight, natural shadows, cool blue tones… Maintain consistent character appearances, believable running movements and stable anatomy… No injuries, blood, text, subtitles, logos or watermarks.”",
        ],
      ],
      quotesNote: "Ключовите редове са дословни · пълният промпт (~200 думи) е по-долу.",
      media: {
        kind: "image",
        src: img.screen,
        alt: "AI видео панелът на CapCut: Text to video с промпта за пингвина и модела Dreamina Seedance 2.5",
      },
    },
  ],
  promptLabel: "05 · Анатомия на промпта",
  promptTitle: "5 слоя контрол и защо е всеки от тях",
  promptIntro: "Пълният промпт (на английски, както е подаден на модела):",
  prompt,
  layers: [
    [
      "Формат и мащаб",
      "8 сек · фотореализъм · вертикално 9:16 · „четири метра“ · сгради, коли, лампи",
      "Фиксира кадъра за TikTok/Reels и дава на модела реални ориентири за мащаб, за да не се „свие“ гигантът по средата.",
    ],
    [
      "Герои и контраст",
      "червено яке срещу студен сняг · черно-бял пингвин, оранжеви шарки",
      "Един наситен цвят държи героя четим на малък екран; подробните черти пазат двата персонажа разпознаваеми.",
    ],
    [
      "Движение на камерата",
      "един непрекъснат проследяващ кадър · камерата се движи назад със скоростта на бягане",
      "Едно зададено движение избягва случайни срезове и държи мъжа и пингвина заедно в кадър.",
    ],
    [
      "Светлина и тон",
      "мека зимна дневна светлина · естествени сенки · студени сини тонове · комична гонитба",
      "Задава жанра (комедия, не хорър) и пази цветовата корекция последователна.",
    ],
    [
      "Ограничения за консистентност",
      "стабилна анатомия · постоянен външен вид · без текст, лога, водни знаци, наранявания",
      "Предотвратява типичните AI артефакти (изкривена анатомия, „преливане“, вграден текст) и държи клипа безопасен за бранда.",
    ],
  ],
  closingLabel: "06 · Защо е важно",
  closingTitle: "От монтажни умения до маркетингови резултати",
  results: [
    [
      "1→3+",
      "По-бързо тестване на креативи",
      "Едно снимане → 3+ варианта на кукичката за A/B тест в същия ден в TikTok и Reels.",
    ],
    [
      "9:16",
      "Естествени формати",
      "Вертикално, с ритъм и субтитри за гледане без звук, както го очакват short-form платформите.",
    ],
    [
      "AI",
      "По-добри AI задания",
      "Структурираните промптове означават по-малко пропилени генерации и повече контрол върху консистентността на бранда.",
    ],
  ],
  ctaTitle: "Искате да видите още проекти?",
  ctaText: "Този шоукейс стои до кейс стъдитата ми за Content Management и TikTok Marketing.",
  ctaLabel: "Да поговорим за съдържанието ви",
  labels: {
    openDrive: "Отвори в Google Drive",
    pdf: "Виж пълното кейс стъди (PDF)",
    tags: ["CapCut", "Short-form видео", "Видео монтаж", "AI промптинг"],
    related,
  },
};

export const capcutVideoCase = { en, bg };
