/** Rich content for a video project page (rendered by VideoCaseStudy). */
export type VideoMedia = { kind: "drive"; id: string } | { kind: "prompt" };

export type VideoTask = {
  title: string;
  format: string;
  did: string[];
  quotes?: [string, string][];
  why: [string, string][];
  media: VideoMedia;
};

export type VideoCase = {
  subtitle: string;
  meta: [string, string][];
  briefTitle: string;
  brief: string;
  tasks: VideoTask[];
  promptTitle: string;
  prompt: string;
  promptWhyTitle: string;
  promptWhy: [string, string][];
  closingTitle: string;
  closing: string;
  ctaLabel: string;
  ctaSub: string;
  labels: {
    did: string;
    why: string;
    openDrive: string;
    promptNote: string;
    tags: string[];
  };
};

const SKIT = "1_2_HmwtHoiYi4pOXSr_M8n0D2hrGRR_0";
const VLOG = "1dPhya6m0W7ZP_cs67L_LEeq3CesrMj4c";

const prompt =
  "Create an 8-second cinematic, photorealistic video in vertical 9:16 format. A gigantic emperor penguin, approximately four metres tall, is chasing an adult man down a snow-covered street in a quiet European town. The man wears a bright red winter jacket, dark trousers and winter boots. He runs towards the camera and briefly looks over his shoulder with a surprised, comically frightened expression. Behind him, the enormous penguin waddles rapidly in pursuit, flapping its wings for balance and kicking up small clouds of snow. Its black-and-white feathers and orange neck markings are realistic and detailed. Keep the penguin visibly much taller than the man throughout the scene. Use one continuous tracking shot: the camera moves backwards at the man’s running speed, keeping both characters visible, with the man in the foreground and the penguin behind him. Snow-covered buildings, parked cars and street lamps establish the scale of the penguin. Use soft winter daylight, natural shadows, cool blue tones in the surroundings and a vivid red jacket. The mood is an exciting but humorous movie chase. Maintain consistent character appearances, believable running movements and stable anatomy. End with the chase still continuing. No injuries, blood, text, subtitles, logos or watermarks.";

const en: VideoCase = {
  subtitle:
    "Three ways to produce vertical content: hand-edited, template-built and AI-directed, each chosen for what the clip needs to do.",
  meta: [
    ["Role", "Video Editor & Short-Form Content Creator"],
    ["Tools", "CapCut: timeline editing, Custom Removal, templates, AI Text-to-Video"],
    ["Format", "Vertical 9:16 · 8–30 sec"],
    ["Date", "October 2026"],
  ],
  briefTitle: "The Brief & Why It Matters",
  brief:
    "Short-form content gets produced in three different ways. Some clips need full manual control over every cut. Some need to be turned around fast from phone footage. More and more, some start as a written prompt instead of a camera. This project covers all three in the same vertical format. The point is not the tool. It is knowing which way of working suits which clip, and carrying out each one cleanly.",
  tasks: [
    {
      title: "Short-Form Marketing Skit",
      format: "20–30 sec · Vertical 9:16 · Manual edit + Custom Removal",
      did: [
        "Wrote and edited a comedy skit aimed at people who work in marketing.",
        "Edited fully by hand on the timeline: trim, cut, split, rearrange and attach.",
        "Used CapCut's Custom Removal to cut myself out of the original footage and place me on a new background.",
      ],
      quotes: [
        ["Setup", "“Never believe what your friend that studies marketing tells you…”"],
        ["Claim", "“I have like 13 projects and also a 16-hour shift tomorrow…”"],
        ["Twist", "“…actually he's unemployed and does this all day.”"],
        ["CTA", "“Follow for more marketing.”"],
      ],
      why: [
        [
          "The hook is a warning.",
          "“Never believe…” tells the viewer a reveal is coming, which gives them a reason to stay past the first two seconds.",
        ],
        [
          "The joke is one the audience already knows.",
          "Inflated busyness is a familiar stereotype in marketing, so the punchline needs no setup.",
        ],
        [
          "Manual editing over a template.",
          "Comedy lives or dies on timing. Splitting and rearranging by hand let me control the pause before the twist down to the frame. A template would have forced its own rhythm onto the joke.",
        ],
        [
          "Background replacement serves the joke.",
          "The original setting was visually flat. A different background separates “what he claims” from “what's actually happening” and makes the subject stand out on a small screen.",
        ],
        [
          "The CTA matches the content.",
          "“Follow for more marketing” turns a laugh into a reason to follow, and it fits a niche account instead of a generic one.",
        ],
      ],
      media: { kind: "drive", id: SKIT },
    },
    {
      title: "Template-Based Day-in-the-Life Vlog",
      format: "Vertical 9:16 · Shot on smartphone · CapCut template",
      did: [
        "Filmed my weekend on my phone: reading, working, building course projects and filming content.",
        "Fitted the shots into a CapCut template so the cuts land on the music.",
      ],
      why: [
        [
          "Day-in-the-life content runs on rhythm, not plot.",
          "The moments are ordinary, so the editing has to carry the interest. A music-synced template gives every shot a set beat, and a quiet routine reads as momentum.",
        ],
        [
          "Speed is the real requirement.",
          "Lifestyle content is posted often. A template workflow turns raw phone footage into a finished vlog fast, without rebuilding the pacing each time.",
        ],
        [
          "Shot selection is the skill.",
          "The template sets the slot length. Choosing which moment fills each slot, and in what order, is what turns separate clips into a coherent day.",
        ],
        [
          "The subject is deliberately ordinary.",
          "No travel, no stunts. The aim was to show that editing and shot choice, not an exciting location, make the video worth watching.",
        ],
      ],
      media: { kind: "drive", id: VLOG },
    },
    {
      title: "AI Video Prompt Engineering (Text-to-Video)",
      format: "8 sec · Vertical 9:16 · Prompt for CapCut Text-to-Video",
      did: [
        "Wrote a production-ready prompt for an 8-second cinematic clip: a four-metre emperor penguin chasing a man down a snowy European street.",
        "Defined the subject, wardrobe, camera movement, lighting, colour palette, scale references, mood, ending and exclusions in one brief.",
      ],
      why: [
        [
          "An absurd premise needs a realistic execution.",
          "The comedy comes from treating a giant penguin chase like a real movie scene. That is why the prompt asks for photorealism and cinematic camera work, not a cartoon look.",
        ],
        [
          "The prompt is written like a shot list.",
          "Text-to-video models fill every gap with a guess. Specifying each production decision (camera, light, scale, ending) leaves the model as little as possible to improvise.",
        ],
        [
          "It works for any generator.",
          "The prompt is complete on its own, so it can be pasted into CapCut's Text-to-Video or another model with no rework.",
        ],
      ],
      media: { kind: "prompt" },
    },
  ],
  promptTitle: "Deep Dive — AI Prompt Breakdown",
  prompt,
  promptWhyTitle: "Why it's built this way",
  promptWhy: [
    [
      "Colour contrast holds identity.",
      "A vivid red jacket against cool blue snow and a black-and-white penguin gives each figure its own colour. Models are less likely to blend or swap features between subjects that look nothing alike, and the man stays readable on a phone screen.",
    ],
    [
      "One continuous tracking shot avoids cuts.",
      "Characters most often change appearance between shots. A single backward-moving camera at running speed fixes the framing (man in front, penguin behind), which also stops the model from drifting into random angles.",
    ],
    [
      "Scale anchors stop size drift.",
      "“Four metres tall” alone isn't enough, because models tend to shrink unusual subjects back to normal size. Buildings, parked cars and street lamps give the frame fixed references, and “visibly much taller… throughout” says the scale must hold for all 8 seconds.",
    ],
    [
      "Motion and anatomy are spelled out.",
      "Waddling, flapping for balance, snow kicked up, “believable running movements and stable anatomy”: these target the extra limbs, sliding feet and melting bodies common in fast AI motion.",
    ],
    [
      "The ending and the exclusions are fixed.",
      "“End with the chase still continuing” stops the model from inventing a resolution it can't fit into 8 seconds. Excluding text, subtitles, logos and watermarks removes garbled lettering. Excluding injuries and blood keeps the tone comic and the prompt clear of content filters.",
    ],
  ],
  closingTitle: "What This Shows",
  closing:
    "This project shows one creator covering the whole short-form workflow: frame-accurate editing when timing carries the idea, template speed when volume matters, and clear written direction when the footage doesn't exist yet. For a brand, that means vertical content that fits the platform and the brief, from phone footage or from a prompt.",
  ctaLabel: "Let's Talk About Your Content",
  ctaSub: "Need short-form video for your brand or social channels? Send me the brief.",
  labels: {
    did: "What I Did",
    why: "Why I Did It",
    openDrive: "Open in Google Drive",
    promptNote: "Prompt deliverable: the full prompt and its breakdown are below.",
    tags: ["Short-Form Video", "CapCut", "Video Editing", "AI Prompting"],
  },
};

const bg: VideoCase = {
  subtitle:
    "Три начина за вертикално съдържание: ръчен монтаж, темплейт и AI режисура, всеки избран според това какво трябва да постигне клипът.",
  meta: [
    ["Роля", "Видео монтажист и short-form създател на съдържание"],
    ["Инструменти", "CapCut: монтаж на таймлайн, Custom Removal, темплейти, AI Text-to-Video"],
    ["Формат", "Вертикално 9:16 · 8–30 сек"],
    ["Дата", "Октомври 2026"],
  ],
  briefTitle: "Заданието и защо е важно",
  brief:
    "Short-form съдържанието се прави по три различни начина. Някои клипове изискват пълен ръчен контрол върху всеки срез. Други трябва да се сглобят бързо от кадри от телефона. Все по-често някои започват от написан промпт, а не от камера. Проектът обхваща и трите в един и същ вертикален формат. Целта не е инструментът, а да знаеш кой начин на работа подхожда на кой клип и да го изпълниш чисто.",
  tasks: [
    {
      title: "Short-form маркетинг скеч",
      format: "20–30 сек · Вертикално 9:16 · Ръчен монтаж + Custom Removal",
      did: [
        "Написах и монтирах комедиен скеч за хора, които работят в маркетинга.",
        "Монтирах изцяло ръчно на таймлайна: trim, cut, split, rearrange и attach.",
        "С Custom Removal в CapCut изрязах себе си от оригиналния кадър и ме поставих на нов фон.",
      ],
      quotes: [
        ["Начало", "“Never believe what your friend that studies marketing tells you…”"],
        ["Твърдение", "“I have like 13 projects and also a 16-hour shift tomorrow…”"],
        ["Обрат", "“…actually he's unemployed and does this all day.”"],
        ["CTA", "“Follow for more marketing.”"],
      ],
      why: [
        [
          "Куката е предупреждение.",
          "„Never believe…“ подсказва, че идва разкритие, и дава на зрителя причина да остане след първите две секунди.",
        ],
        [
          "Шегата е позната на аудиторията.",
          "Преувеличената заетост е познат стереотип в маркетинга, затова поантата не иска обяснение.",
        ],
        [
          "Ръчен монтаж вместо темплейт.",
          "Комедията зависи от тайминга. Ръчното разделяне и пренареждане ми позволи да контролирам паузата преди обрата до кадър. Темплейт щеше да наложи собствен ритъм на шегата.",
        ],
        [
          "Смяната на фона работи за шегата.",
          "Оригиналната обстановка беше визуално плоска. Новият фон разделя „какво твърди“ от „какво всъщност става“ и откроява героя на малък екран.",
        ],
        [
          "CTA-то отговаря на съдържанието.",
          "„Follow for more marketing“ превръща смеха в причина за последване и пасва на нишов профил, а не на общ.",
        ],
      ],
      media: { kind: "drive", id: SKIT },
    },
    {
      title: "Влог „ден от живота ми“ по темплейт",
      format: "Вертикално 9:16 · Заснето с телефон · CapCut темплейт",
      did: [
        "Заснех уикенда си с телефона: четене, работа, курсови проекти и снимане на съдържание.",
        "Наредих кадрите в CapCut темплейт, така че срезовете да падат в ритъма на музиката.",
      ],
      why: [
        [
          "„Ден от живота ми“ държи на ритъм, не на сюжет.",
          "Моментите са обикновени, затова монтажът трябва да носи интереса. Темплейт, синхронизиран с музиката, дава на всеки кадър точен такт и спокойното ежедневие се усеща динамично.",
        ],
        [
          "Истинското изискване е скоростта.",
          "Лайфстайл съдържание се публикува често. С темплейт суровите кадри от телефона стават готов влог бързо, без ритъмът да се изгражда отначало всеки път.",
        ],
        [
          "Умението е в подбора на кадри.",
          "Темплейтът определя дължината на всеки слот. Изборът кой момент в кой слот влиза и в какъв ред превръща отделните клипове в един свързан ден.",
        ],
        [
          "Темата е нарочно обикновена.",
          "Без пътувания, без каскади. Целта беше да покажа, че монтажът и подборът на кадри, а не впечатляващата локация, правят видеото интересно.",
        ],
      ],
      media: { kind: "drive", id: VLOG },
    },
    {
      title: "Промпт за AI видео (Text-to-Video)",
      format: "8 сек · Вертикално 9:16 · Промпт за CapCut Text-to-Video",
      did: [
        "Написах готов за генериране промпт за 8-секунден кинематографичен клип: четириметров императорски пингвин гони мъж по заснежена европейска улица.",
        "Описах героите, облеклото, движението на камерата, светлината, цветовете, мащаба, настроението, финала и изключенията в едно задание.",
      ],
      why: [
        [
          "Абсурдната идея иска реалистично изпълнение.",
          "Хуморът идва от това, че гонитбата с гигантски пингвин е заснета като истинска филмова сцена. Затова промптът иска фотореализъм и кинематографична камера, а не анимационен стил.",
        ],
        [
          "Промптът е написан като шот лист.",
          "Text-to-video моделите запълват всяка празнина с догадка. Когато всяко продукционно решение е зададено (камера, светлина, мащаб, финал), моделът има минимално място за импровизация.",
        ],
        [
          "Работи с всеки генератор.",
          "Промптът е самостоятелен и може да се постави в Text-to-Video на CapCut или в друг модел без преработка.",
        ],
      ],
      media: { kind: "prompt" },
    },
  ],
  promptTitle: "В дълбочина — разбор на AI промпта",
  prompt,
  promptWhyTitle: "Защо е изграден така",
  promptWhy: [
    [
      "Цветовият контраст пази идентичността.",
      "Ярко червено яке на фона на студен син сняг и черно-бял пингвин дават на всяка фигура собствен цвят. Моделите по-рядко смесват или разменят черти между обекти, които изглеждат напълно различно, а мъжът остава ясно различим на телефон.",
    ],
    [
      "Един непрекъснат проследяващ кадър избягва срезовете.",
      "Героите най-често променят външния си вид между кадрите. Една камера, която се движи назад със скоростта на бягащия, фиксира композицията (мъжът отпред, пингвинът отзад) и не позволява на модела да скача към случайни ъгли.",
    ],
    [
      "Ориентирите за мащаб спират „свиването“.",
      "„Четири метра“ само по себе си не стига, защото моделите често връщат необичайни обекти към нормален размер. Сградите, паркираните коли и уличните лампи дават фиксирани ориентири, а „visibly much taller… throughout“ казва, че мащабът трябва да се запази през всичките 8 секунди.",
    ],
    [
      "Движението и анатомията са описани изрично.",
      "Клатушкане, махане с крила за баланс, вдигнат сняг, „believable running movements and stable anatomy“: това е насочено срещу излишни крайници, плъзгащи се крака и „разтичащи се“ тела, типични за бързо движение в AI видео.",
    ],
    [
      "Финалът и изключенията са зададени.",
      "„End with the chase still continuing“ не позволява на модела да измисли развръзка, която не се побира в 8 секунди. Забраната за текст, субтитри, лога и водни знаци премахва изкривените надписи. Забраната за наранявания и кръв пази комичния тон и държи промпта далеч от филтрите за съдържание.",
    ],
  ],
  closingTitle: "Какво показва проектът",
  closing:
    "Проектът показва целия short-form процес в ръцете на един създател: монтаж с точност до кадър, когато таймингът носи идеята, скорост с темплейт, когато е важен обемът, и ясна писмена режисура, когато кадрите още не съществуват. За един бранд това означава вертикално съдържание, което пасва на платформата и на заданието, независимо дали е от телефон или от промпт.",
  ctaLabel: "Да поговорим за съдържанието ви",
  ctaSub: "Търсите short-form видео за бранда или социалните си мрежи? Изпратете ми заданието.",
  labels: {
    did: "Какво направих",
    why: "Защо го направих така",
    openDrive: "Отвори в Google Drive",
    promptNote: "Резултатът е промпт: пълният текст и разборът му са по-долу.",
    tags: ["Short-form видео", "CapCut", "Видео монтаж", "AI промптинг"],
  },
};

export const capcutVideoCase = { en, bg };
