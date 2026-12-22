import type { StudyPage } from "./solBor";
import type { MediaItem } from "../types";

// Source: "Built on Focus" deck (12 slides, PDF), Canva with AI course task, SoftUni Digital 2026.
// Slides are shown as images; no campaign results are claimed (the metrics are what to track).

const slide = (n: number, alt: string, wide = false): MediaItem => ({
  kind: "image",
  src: `projects/canva-comic-shelf/slide-${String(n).padStart(2, "0")}.jpg`,
  alt,
  zoom: true,
  wide,
});

const en: StudyPage = {
  eyebrow: "Canva with AI · SoftUni Digital · Course Task",
  subtitle:
    "A brand and launch campaign for an online library that turns business books into short comics for students and first-time founders: strategy, visual identity, Instagram, LinkedIn and Story formats, and an A/B banner test.",
  status:
    "Course task for Canva with AI (SoftUni Digital, 2026). The brand is a concept; the campaign has not run, so the metrics on each format are what I would track, not results.",
  meta: [
    ["Role", "Brand strategy & art direction"],
    [
      "Tools",
      "Canva (Brand Kit, Magic Write, Magic Resize), Canva Image Generator, ImageGen, ChatGPT",
    ],
    ["Formats", "Instagram 4:5 · LinkedIn 1.91:1 · Story 9:16 · banners"],
    ["Live site", "comic-shelf-nbxd.netlify.app"],
  ],
  tags: [
    "Canva",
    "Brand identity",
    "Art direction",
    "Social media",
    "A/B test",
    "AI-assisted design",
  ],
  headline: [],
  links: [["Open the library site", "https://comic-shelf-nbxd.netlify.app"]],
  sections: [
    {
      label: "01 · Campaign strategy",
      title: "One comic. One idea. Take action today.",
      blocks: [
        {
          t: "media",
          items: [
            slide(1, "Cover: The Founder's Comic Shelf, Built on Focus Vol. 1"),
            slide(2, "Campaign strategy: reader, story and offer"),
          ],
        },
        {
          t: "cards",
          items: [
            {
              title: "The reader",
              body: "A student saves dozens of tips for a first project. When it's time to write, the page is still blank.",
            },
            {
              title: "The story",
              body: "In Built on Focus, the hero puts his phone down and writes one sentence. The reader leaves with a first step that feels possible today.",
            },
            {
              title: "The offer",
              body: "Volume 1 opens free, with 30 pages and no sign-up. Subscribers get Volume 2 and a four-panel business lesson every Monday.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Visual identity",
      title: "Four inks, four jobs, and two typefaces",
      blocks: [
        {
          t: "media",
          items: [
            slide(3, "Palette: Signal #FFD447, Ink #17141C, Paper #FFFCF5, Action #EF405C"),
            slide(4, "Typography: Montserrat Bold and Open Sans Regular"),
          ],
        },
        {
          t: "table",
          head: ["Colour", "Role", "Job"],
          rows: [
            ["#FFD447", "Signal", "Gives the opening question its own space"],
            ["#17141C", "Ink", "Separates panels and anchors the type"],
            ["#FFFCF5", "Paper", "Softens the space around dialogue"],
            ["#EF405C", "Action", "Draws the eye to a notification or a reading button"],
          ],
        },
        {
          t: "media",
          items: [
            slide(5, "Moodboard: paper grain and brushwork, halftone dots, concentration", true),
          ],
        },
      ],
    },
    {
      label: "03 · Social formats",
      title: "Each format has one job and one signal to track",
      blocks: [
        {
          t: "media",
          items: [
            slide(6, "Instagram 4:5 practical lesson: Ask about the last purchase"),
            slide(7, "Instagram 4:5 personal story: 47 tips saved, zero lines written"),
          ],
        },
        {
          t: "media",
          items: [
            slide(8, "LinkedIn 1.91:1: When is a compliment worth building on?"),
            slide(9, "Instagram Story 9:16: What breaks your focus? poll and link sticker"),
          ],
        },
        {
          t: "table",
          head: ["Format", "Idea", "What to track"],
          rows: [
            [
              "Instagram · practical lesson",
              "A Mom Test lesson in two questions: a polite guess vs. a real buying decision",
              "Saves per 1,000 people reached",
            ],
            [
              "Instagram · personal story",
              "“47 tips saved. Zero lines written.”",
              "Replies that include a first line",
            ],
            [
              "LinkedIn",
              "“Five people said, ‘I love it.’ Would you build?”",
              "Discussion from founders and product teams",
            ],
            [
              "Instagram Story",
              "Poll “What breaks your focus?” + a separate link sticker",
              "Poll votes vs. link taps, tracked separately",
            ],
          ],
        },
      ],
    },
    {
      label: "04 · Banner A/B test",
      title: "Your next chapter starts when the scrolling stops",
      blocks: [
        {
          t: "media",
          items: [
            slide(10, "Banner A, brand awareness: headline only"),
            slide(11, "Banner B, conversion: headline + Read Volume 1 free button"),
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "Test plan",
              items: [
                "Split the audience randomly 50/50",
                "Equal budgets, dates, placements and landing pages",
                "Only the button and the microcopy change",
              ],
            },
            {
              title: "Primary metric",
              items: [
                "Volume 1 starts per 1,000 impressions",
                "A separate tracking link for each banner",
                "The test measures both additions together",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "05 · Takeaway & AI workflow",
      title: "The first line is the finish line",
      blocks: [
        { t: "media", items: [slide(12, "Campaign takeaway and AI workflow", true)] },
        {
          t: "p",
          text: "Canva Image Generator added the halftone dots, ImageGen created the writing scene and the tablet mockup, and ChatGPT helped refine the hooks and CTAs. I applied the four colours, Montserrat and Open Sans, and aligned the 4:5, 1.91:1 and 9:16 layouts by hand.",
        },
      ],
    },
  ],
  closingTitle: "Need a campaign that looks like one brand on every format?",
  closing:
    "I build the strategy, the visual system and the formats together, and decide upfront what each post should be measured on.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View Full Deck (PDF)",
};

const bg: StudyPage = {
  eyebrow: "Canva with AI · SoftUni Digital · Курсова задача",
  subtitle:
    "Бранд и кампания за старт на онлайн библиотека, която превръща бизнес книги в кратки комикси за студенти и начинаещи предприемачи: стратегия, визуална идентичност, формати за Instagram, LinkedIn и Stories и A/B тест на банери.",
  status:
    "Курсова задача за Canva with AI (SoftUni Digital, 2026). Брандът е концепция; кампанията не е пускана, затова показателите при всеки формат са какво бих следил, а не резултати.",
  meta: [
    ["Роля", "Бранд стратегия и арт дирекция"],
    [
      "Инструменти",
      "Canva (Brand Kit, Magic Write, Magic Resize), Canva Image Generator, ImageGen, ChatGPT",
    ],
    ["Формати", "Instagram 4:5 · LinkedIn 1.91:1 · Story 9:16 · банери"],
    ["Сайт", "comic-shelf-nbxd.netlify.app"],
  ],
  tags: ["Canva", "Бранд идентичност", "Арт дирекция", "Социални мрежи", "A/B тест", "Дизайн с AI"],
  headline: [],
  links: [["Отвори сайта на библиотеката", "https://comic-shelf-nbxd.netlify.app"]],
  sections: [
    {
      label: "01 · Стратегия на кампанията",
      title: "Един комикс. Една идея. Действай още днес.",
      blocks: [
        {
          t: "media",
          items: [
            slide(1, "Корица: The Founder's Comic Shelf, Built on Focus том 1"),
            slide(2, "Стратегия: читател, история и оферта"),
          ],
        },
        {
          t: "cards",
          items: [
            {
              title: "Читателят",
              body: "Студент запазва десетки съвета за първия си проект. Когато дойде време да пише, страницата още е празна.",
            },
            {
              title: "Историята",
              body: "В Built on Focus героят оставя телефона и написва едно изречение. Читателят си тръгва с първа стъпка, която изглежда възможна още днес.",
            },
            {
              title: "Офертата",
              body: "Том 1 е безплатен, 30 страници, без регистрация. Абонатите получават том 2 и бизнес урок в четири кадъра всеки понеделник.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Визуална идентичност",
      title: "Четири цвята, четири задачи и два шрифта",
      blocks: [
        {
          t: "media",
          items: [
            slide(3, "Палитра: Signal #FFD447, Ink #17141C, Paper #FFFCF5, Action #EF405C"),
            slide(4, "Типография: Montserrat Bold и Open Sans Regular"),
          ],
        },
        {
          t: "table",
          head: ["Цвят", "Роля", "Задача"],
          rows: [
            ["#FFD447", "Signal", "Дава собствено място на въпроса в началото"],
            ["#17141C", "Ink", "Разделя кадрите и закотвя текста"],
            ["#FFFCF5", "Paper", "Омекотява пространството около диалога"],
            ["#EF405C", "Action", "Насочва погледа към известие или бутон за четене"],
          ],
        },
        {
          t: "media",
          items: [
            slide(5, "Moodboard: текстура на хартия и четка, растерни точки, концентрация", true),
          ],
        },
      ],
    },
    {
      label: "03 · Формати за социални мрежи",
      title: "Всеки формат има една задача и един показател",
      blocks: [
        {
          t: "media",
          items: [
            slide(6, "Instagram 4:5, практически урок: попитай за последната покупка"),
            slide(7, "Instagram 4:5, лична история: 47 запазени съвета, нито един написан ред"),
          ],
        },
        {
          t: "media",
          items: [
            slide(8, "LinkedIn 1.91:1: кога един комплимент си струва да се гради върху него?"),
            slide(9, "Instagram Story 9:16: анкета „Какво ти разсейва фокуса?“ и линк"),
          ],
        },
        {
          t: "table",
          head: ["Формат", "Идея", "Какво се следи"],
          rows: [
            [
              "Instagram · практически урок",
              "Урок от The Mom Test в два въпроса: учтиво предположение срещу реално решение за покупка",
              "Запазвания на 1 000 достигнати души",
            ],
            [
              "Instagram · лична история",
              "„47 запазени съвета. Нито един написан ред.“",
              "Отговори, в които има първи ред",
            ],
            [
              "LinkedIn",
              "„Петима казаха: ‚Харесва ми.‘ Би ли го направил?“",
              "Дискусия от основатели и продуктови екипи",
            ],
            [
              "Instagram Story",
              "Анкета „Какво ти разсейва фокуса?“ + отделен линк",
              "Гласове срещу кликове на линка, следени поотделно",
            ],
          ],
        },
      ],
    },
    {
      label: "04 · A/B тест на банери",
      title: "Следващата ти глава започва, когато спре скролването",
      blocks: [
        {
          t: "media",
          items: [
            slide(10, "Банер A, разпознаваемост: само заглавие"),
            slide(11, "Банер B, конверсия: заглавие + бутон „Прочети том 1 безплатно“"),
          ],
        },
        {
          t: "twoCol",
          cols: [
            {
              title: "План на теста",
              items: [
                "Аудиторията се разделя случайно 50/50",
                "Еднакви бюджети, дати, позиции и целеви страници",
                "Променят се само бутонът и краткият текст",
              ],
            },
            {
              title: "Основен показател",
              items: [
                "Започнати четения на том 1 на 1 000 показвания",
                "Отделен линк за проследяване за всеки банер",
                "Тестът измерва двете добавки заедно",
              ],
            },
          ],
        },
      ],
    },
    {
      label: "05 · Извод и работа с AI",
      title: "Първият ред е финалната линия",
      blocks: [
        { t: "media", items: [slide(12, "Извод от кампанията и работа с AI", true)] },
        {
          t: "p",
          text: "Canva Image Generator добави растерните точки, ImageGen създаде сцената с писането и макета на таблета, а ChatGPT помогна да изгладя куките и призивите. Аз приложих четирите цвята, Montserrat и Open Sans и подредих ръчно форматите 4:5, 1.91:1 и 9:16.",
        },
      ],
    },
  ],
  closingTitle: "Нужна ви е кампания, която изглежда като един бранд във всеки формат?",
  closing:
    "Изграждам заедно стратегията, визуалната система и форматите и предварително решавам по какво ще се оценява всяка публикация.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж цялата презентация (PDF)",
};

export const canvaComicShelfStudy = { en, bg };
