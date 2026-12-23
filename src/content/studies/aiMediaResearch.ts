import type { StudyPage } from "./solBor";

// Sources: the user's own project brief (Dec 2026) and the four supplied images.
// No metrics or business results are claimed: these are practical AI projects.

const links = {
  playground: "https://playgroundai.com/design/cmue0qc7f23ees6017ba8qzld",
  revid: "https://www.revid.ai/view/cqwwy14RzXvXgy6t2WgM",
  opus: "https://clip.opus.pro/clip/P30923128vjW",
  notebook: "https://notebooklm.google.com/notebook/e7403a89-d5b9-4795-8086-0385e30e7986",
};

/* ─────────────── AI Brand Identity, Studio Visuals & AI Media ─────────────── */

const brandEn: StudyPage = {
  eyebrow: "AI for Images, Video and Audio · SoftUni AI · Course Project",
  subtitle:
    "A complete brand look for a digital agency, a photorealistic transformation of an empty office into a working studio, and automated short-form video for social media.",
  status:
    "Course project for AI for Images, Video and Audio (SoftUni AI, September 2026), built around my own brand concept, PN Digital Services. The office render is an AI concept visualisation of an empty room, not a finished fit-out; no client or business results are claimed.",
  meta: [
    ["Role", "Concept, prompting, art direction, selection"],
    ["Tools", "Playground AI, ArchiVinci, Revid.ai, OpusClip"],
    ["Scope", "Brand identity · interior concept · retouching · AI video"],
    ["Category", "AI Design & Media"],
  ],
  tags: ["Playground AI", "ArchiVinci", "Revid.ai", "OpusClip", "Brand identity", "AI video"],
  headline: [],
  links: [
    ["Brand Concept (Playground AI)", links.playground],
    ["AI Scripted Vertical Video (Revid.ai)", links.revid],
    ["AI Repurposed Short (OpusClip)", links.opus],
  ],
  sections: [
    {
      label: "01 · Architectural & Studio Concept · ArchiVinci",
      title: "From an empty concrete room to a working office and video studio",
      blocks: [
        {
          t: "compare",
          before: {
            src: "projects/pn-office-before.jpg",
            alt: "Empty office room with concrete floor, white walls and large windows",
            label: "Before",
          },
          after: {
            src: "projects/pn-office-after.jpg",
            alt: "AI render of the same room as a Scandinavian office with desks, a meeting table and a video corner with camera and softbox",
            label: "After",
          },
          hint: "Drag the slider to compare · click an image for full size",
          caption: "Same room, same windows and daylight",
        },
        {
          t: "flow",
          items: [
            {
              title: "Problem",
              body: "An empty concrete room: hard to imagine as a team office and a place to film content.",
            },
            {
              title: "Process",
              body: "ArchiVinci render of a modern Scandinavian office: 4 workstations, a meeting area and a dedicated filming corner with a camera and softbox.",
            },
            {
              title: "Result",
              body: "A photorealistic concept that keeps the original geometry, windows and daylight, ready to show the idea before any money is spent.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Brand Identity System · Playground AI",
      title: "A geometric “PN” monogram with a built-in growth symbol",
      blocks: [
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: "projects/pn-logo-blue.png",
              alt: "PN Digital Services logo in navy and electric blue",
              caption: "Corporate version · Navy & Electric Blue",
              logo: true,
            },
            {
              kind: "image",
              src: "projects/pn-logo-orange.png",
              alt: "PN Digital Services logo in black and orange",
              caption: "High-contrast version · Black & Orange",
              logo: true,
            },
          ],
        },
        {
          t: "flow",
          items: [
            {
              title: "Problem",
              body: "PN Digital Services (digital marketing and AI automation) needed a recognisable mark.",
            },
            {
              title: "Process",
              body: "A hexagonal “PN” monogram where the N turns into an upward arrow, the symbol for growth, generated and refined in Playground AI.",
            },
            {
              title: "Result",
              body: "Two colour versions of one system: corporate (Navy & Electric Blue) and high-contrast (Black & Orange).",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Commercial Retouching & AI Video · Revid.ai · OpusClip",
      title: "Product shots and short-form video without a production team",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Background swap with relighting",
              body: "The subject is placed in a new setting and its light and shadows are re-matched, so the result does not look pasted in.",
            },
            {
              title: "Object removal",
              body: "Distracting objects are removed from the frame for a clean commercial shot.",
            },
            {
              title: "Scripted vertical video · Revid.ai",
              body: "Short 9:16 videos generated from a second-by-second script.",
              meta: "Revid.ai",
            },
            {
              title: "Repurposed shorts · OpusClip",
              body: "Dynamic shorts with subtitles extracted automatically from one long video.",
              meta: "OpusClip",
            },
          ],
        },
      ],
    },
  ],
  closingTitle: "Need a brand look, visuals or short-form video, made faster with AI?",
  closing:
    "I use AI tools for concepts, visuals and video, and I review and choose every result myself before it is used.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View PDF",
};

const brandBg: StudyPage = {
  eyebrow: "AI for Images, Video and Audio · SoftUni AI · Курсов проект",
  subtitle:
    "Цялостна бранд визия за дигитална агенция, фотореалистична трансформация на празен офис в работно студио и автоматизирана видео продукция за социални мрежи.",
  status:
    "Курсов проект за AI for Images, Video and Audio (SoftUni AI, септември 2026 г.), изграден около моя бранд концепция PN Digital Services. Рендерът на офиса е AI визуализация на концепция за празно помещение, а не реално обзавеждане; не се твърдят клиентски или бизнес резултати.",
  meta: [
    ["Роля", "Концепция, промптове, арт дирекция, подбор"],
    ["Инструменти", "Playground AI, ArchiVinci, Revid.ai, OpusClip"],
    ["Обхват", "Бранд идентичност · интериорна концепция · ретуш · AI видео"],
    ["Категория", "AI Design & Media"],
  ],
  tags: ["Playground AI", "ArchiVinci", "Revid.ai", "OpusClip", "Бранд идентичност", "AI видео"],
  headline: [],
  links: [
    ["Бранд концепция (Playground AI)", links.playground],
    ["AI вертикално видео по сценарий (Revid.ai)", links.revid],
    ["AI шорт от дълго видео (OpusClip)", links.opus],
  ],
  sections: [
    {
      label: "01 · Архитектурна и студио концепция · ArchiVinci",
      title: "От празно бетонно помещение до работещ офис и видео студио",
      blocks: [
        {
          t: "compare",
          before: {
            src: "projects/pn-office-before.jpg",
            alt: "Празно офис помещение с бетонен под, бели стени и големи прозорци",
            label: "Преди",
          },
          after: {
            src: "projects/pn-office-after.jpg",
            alt: "AI рендер на същото помещение като скандинавски офис с бюра, маса за срещи и кът за видео с камера и софтбокс",
            label: "След",
          },
          hint: "Плъзнете за сравнение · кликнете снимка за пълен размер",
          caption: "Същото помещение, същите прозорци и дневна светлина",
        },
        {
          t: "flow",
          items: [
            {
              title: "Проблем",
              body: "Празно бетонно помещение, което трудно се представя като офис за екип и място за снимане на съдържание.",
            },
            {
              title: "Процес",
              body: "Рендер в ArchiVinci на модерен скандинавски офис: 4 работни места, зона за срещи и специален кът за видеозаснемане с камера и софтбокс.",
            },
            {
              title: "Резултат",
              body: "Фотореалистична концепция, която запазва оригиналната геометрия, прозорците и дневната светлина. Показва идеята, преди да се похарчат пари.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Бранд идентичност · Playground AI",
      title: "Геометричен монограм „PN“ с вграден символ за растеж",
      blocks: [
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: "projects/pn-logo-blue.png",
              alt: "Лого на PN Digital Services в тъмносиньо и електриково синьо",
              caption: "Корпоративен вариант · Navy & Electric Blue",
              logo: true,
            },
            {
              kind: "image",
              src: "projects/pn-logo-orange.png",
              alt: "Лого на PN Digital Services в черно и оранжево",
              caption: "Контрастен вариант · Black & Orange",
              logo: true,
            },
          ],
        },
        {
          t: "flow",
          items: [
            {
              title: "Проблем",
              body: "PN Digital Services (дигитален маркетинг и AI автоматизация) имаше нужда от разпознаваем знак.",
            },
            {
              title: "Процес",
              body: "Шестоъгълен монограм „PN“, в който N преминава в стрелка нагоре, символ за растеж. Генериран и доработен в Playground AI.",
            },
            {
              title: "Резултат",
              body: "Два цветови варианта на една система: корпоративен (Navy & Electric Blue) и контрастен (Black & Orange).",
            },
          ],
        },
      ],
    },
    {
      label: "03 · Комерсиален ретуш и AI видео · Revid.ai · OpusClip",
      title: "Продуктови кадри и кратко видео без продукционен екип",
      blocks: [
        {
          t: "cards",
          items: [
            {
              title: "Смяна на среда с пренастройване на светлината",
              body: "Обектът се поставя в нова среда, а светлосянката му се пренастройва, за да не изглежда „залепен“.",
            },
            {
              title: "Премахване на обекти",
              body: "Излишните обекти се премахват от кадъра за чиста комерсиална снимка.",
            },
            {
              title: "Вертикално видео по сценарий · Revid.ai",
              body: "Кратки видеа 9:16, генерирани по сценарий, разписан секунда по секунда.",
              meta: "Revid.ai",
            },
            {
              title: "Шортове от дълго видео · OpusClip",
              body: "Динамични шортове със субтитри, извлечени автоматично от едно дълго видео.",
              meta: "OpusClip",
            },
          ],
        },
      ],
    },
  ],
  closingTitle: "Нужна ви е бранд визия, визуализации или кратко видео, направени по-бързо с AI?",
  closing:
    "Използвам AI инструменти за концепции, визуализации и видео, като преглеждам и избирам всеки резултат лично, преди да бъде използван.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж PDF",
};

/* ───────── Conversion Funnel Audit & Grounded AI Knowledge Assistant ───────── */

const funnelEn: StudyPage = {
  eyebrow: "AI for Education and Self-Education · SoftUni AI · Course Project",
  subtitle:
    "A method for finding where customers drop off when they book a service online, and a closed AI knowledge base built only on verified documentation.",
  status:
    "Course project for AI for Education and Self-Education (SoftUni AI, October 2026). It describes a methodology; no real client data, conversion rates or results are shown. The funnel diagram is illustrative.",
  meta: [
    ["Role", "Research, audit method, knowledge-base design"],
    ["Tools", "OpenAI Deep Research, Google NotebookLM, GA4 Funnel Exploration"],
    ["Scope", "Booking funnel audit · grounded AI assistant"],
    ["Category", "UX Research & AI Systems"],
  ],
  tags: [
    "OpenAI Deep Research",
    "Google NotebookLM",
    "GA4 Funnel Methodology",
    "UX audit",
    "Nielsen Norman Group",
  ],
  headline: [],
  links: [["Open AI Knowledge Assistant (NotebookLM)", links.notebook]],
  sections: [
    {
      label: "01 · Funnel Drop-off Audit · Deep Research",
      title: "From first visit to a confirmed booking: where do people leave?",
      blocks: [
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: "projects/booking-funnel-en.svg",
              alt: "Four-step booking funnel: Awareness, Consideration, Intent, Booking, with drop-off points and the form_start to form_submit measurement",
              caption: "Illustrative diagram · no real data",
              wide: true,
              zoom: true,
            },
          ],
        },
        {
          t: "flow",
          items: [
            {
              title: "Problem",
              body: "People visit and start booking, but not all of them finish. Without measurement it is a guess where they are lost.",
            },
            {
              title: "Process",
              body: "Map the path from visit to confirmed slot in GA4 Funnel Exploration and compare form_start with form_submit, keeping real data apart from hypotheses.",
            },
            {
              title: "Result",
              body: "A UX audit against Nielsen Norman Group guidelines, with fixes prioritised by impact and effort.",
            },
          ],
        },
        {
          t: "cards",
          items: [
            {
              title: "Field validation",
              body: "Clear, inline error messages instead of failing on submit.",
            },
            {
              title: "Mobile UX",
              body: "The form checked on a phone, where most bookings start.",
            },
            {
              title: "Impact × effort",
              body: "Each finding ranked so the cheapest, highest-impact fixes go first.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Grounded Knowledge Base · NotebookLM",
      title: "An AI assistant that cites its sources instead of making things up",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Problem",
              body: "General AI chats can “hallucinate” answers about analytics and UX rules.",
            },
            {
              title: "Process",
              body: "Official documentation (Google Analytics Help and NN/g UX guidelines) combined in a closed NotebookLM notebook.",
            },
            {
              title: "Result",
              body: "Answers with direct citations to the original paragraphs, plus generated quizzes and flashcards for team training and consistency.",
            },
          ],
        },
      ],
    },
  ],
  closingTitle: "Want to know where your online bookings are lost?",
  closing:
    "I can map your funnel, separate data from guesses and prioritise the fixes, with AI tools that stay grounded in real sources.",
  ctaLabel: "Get in Touch",
  pdfLabel: "View PDF",
};

const funnelBg: StudyPage = {
  eyebrow: "AI for Education and Self-Education · SoftUni AI · Курсов проект",
  subtitle:
    "Методология за откриване на загуби на клиенти при онлайн записване за услуги и изграждане на затворена AI база знания само по проверена документация.",
  status:
    "Курсов проект за AI for Education and Self-Education (SoftUni AI, октомври 2026 г.). Описва методология; не се показват реални клиентски данни, конверсии или резултати. Диаграмата на фунията е илюстративна.",
  meta: [
    ["Роля", "Проучване, метод за одит, дизайн на базата знания"],
    ["Инструменти", "OpenAI Deep Research, Google NotebookLM, GA4 Funnel Exploration"],
    ["Обхват", "Одит на резервационна фуния · AI асистент с източници"],
    ["Категория", "UX Research & AI Systems"],
  ],
  tags: [
    "OpenAI Deep Research",
    "Google NotebookLM",
    "GA4 Funnel Methodology",
    "UX одит",
    "Nielsen Norman Group",
  ],
  headline: [],
  links: [["Отвори AI асистента (NotebookLM)", links.notebook]],
  sections: [
    {
      label: "01 · Одит на отпадането във фунията · Deep Research",
      title: "От първото посещение до потвърден час: къде се губят хората?",
      blocks: [
        {
          t: "media",
          items: [
            {
              kind: "image",
              src: "projects/booking-funnel-bg.svg",
              alt: "Резервационна фуния в 4 стъпки: Awareness, Consideration, Intent, Booking, с точки на отпадане и измерване form_start към form_submit",
              caption: "Илюстративна диаграма · без реални данни",
              wide: true,
              zoom: true,
            },
          ],
        },
        {
          t: "flow",
          items: [
            {
              title: "Проблем",
              body: "Хората влизат и започват да се записват, но не всички завършват. Без измерване е догадка къде се губят.",
            },
            {
              title: "Процес",
              body: "Пътят от посещение до потвърден час се проследява в GA4 Funnel Exploration, като form_start се сравнява с form_submit, а реалните данни се разграничават от хипотезите.",
            },
            {
              title: "Резултат",
              body: "UX одит по стандартите на Nielsen Norman Group, с подобрения, приоритизирани по въздействие и усилие.",
            },
          ],
        },
        {
          t: "cards",
          items: [
            {
              title: "Валидация на полетата",
              body: "Ясни съобщения за грешка още при попълване, а не чак при изпращане.",
            },
            {
              title: "Мобилен UX",
              body: "Формата се проверява на телефон, откъдето започват повечето записвания.",
            },
            {
              title: "Въздействие × усилие",
              body: "Всяка находка се подрежда така, че най-евтините и най-полезни подобрения да са първи.",
            },
          ],
        },
      ],
    },
    {
      label: "02 · Затворена база знания · NotebookLM",
      title: "AI асистент, който цитира източници, вместо да си измисля",
      blocks: [
        {
          t: "flow",
          items: [
            {
              title: "Проблем",
              body: "Общите AI чатове могат да „халюцинират“ отговори за анализи и UX правила.",
            },
            {
              title: "Процес",
              body: "Официална документация (Google Analytics Help и NN/g UX Guidelines), обединена в затворен бележник в NotebookLM.",
            },
            {
              title: "Резултат",
              body: "Отговори с директни цитати към оригиналните параграфи, плюс генерирани тестове и флаш карти за обучение и уеднаквяване на екипа.",
            },
          ],
        },
      ],
    },
  ],
  closingTitle: "Искате да разберете къде се губят онлайн резервациите ви?",
  closing:
    "Мога да начертая фунията ви, да отделя данните от догадките и да подредя подобренията по приоритет, с AI инструменти, които стъпват на реални източници.",
  ctaLabel: "Свържете се с мен",
  pdfLabel: "Виж PDF",
};

export const aiBrandMediaStudy = { en: brandEn, bg: brandBg };
export const funnelAuditStudy = { en: funnelEn, bg: funnelBg };
