export const portfolioCategories = [
  "Digital Marketing",
  "Data Analytics",
  "Copywriting",
  "AI/Automation",
  "Video Editing",
] as const;
export type PortfolioCategory = (typeof portfolioCategories)[number];
import type { VideoCase } from "./videoCase";
import { capcutVideoCase } from "./videoCase";
import { file } from "./site";
import type { StudyPage } from "./studies/solBor";
import { solBorStudy } from "./studies/solBor";
import { aiAutomationStudy, aiPrivacyStudy, promptEngineeringStudy } from "./studies/aiProjects";
import { aiBrandMediaStudy, funnelAuditStudy } from "./studies/aiMediaResearch";
import { thePactStudy } from "./studies/thePact";

/** Text shown on the Projects page card. */
export type CardCopy = {
  title: string;
  summary: string;
  type: string;
  cta: string;
};
export type ProjectCopy = CardCopy & {
  challenge: string;
  strategy: string;
  contribution: string;
  deliverables: string[];
  evaluation: string;
  evidence: string;
};
type BaseProject = {
  slug: string;
  category: PortfolioCategory;
  pdf?: string;
  speculative: boolean;
  /** YYYY-MM, used only to order projects newest first (not displayed). */
  date: string;
  /** Small status badge on the card, e.g. work still waiting for a client's answer. */
  badge?: { en: string; bg: string };
  /** Card cover image per language (path relative to public/files/). */
  cover?: { en: string; bg: string };
  /** Overrides the card summary as the page's meta description. */
  metaDescription?: string;
  dataset?: { rows: number; salaryEntries?: number; missingSalaries?: number; cohort?: number };
};
export type PortfolioProject =
  | (BaseProject & { en: ProjectCopy; bg: ProjectCopy; video?: undefined; study?: undefined })
  | (BaseProject & {
      en: CardCopy;
      bg: CardCopy;
      video: { en: VideoCase; bg: VideoCase };
      study?: undefined;
    })
  | (BaseProject & {
      en: CardCopy;
      bg: CardCopy;
      video?: undefined;
      study: { en: StudyPage; bg: StudyPage };
    });

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "capcut-short-form-video",
    date: "2026-10",
    category: "Video Editing",
    speculative: false,
    pdf: file("projects/capcut-short-form-video-showcase.pdf"),
    metaDescription:
      "CapCut showcase: editing fundamentals with Custom Removal, a template-based weekend vlog with voice-over, and a structured AI text-to-video prompt.",
    en: {
      title: "Short-Form Video Production & AI Prompting",
      summary:
        "A hands-on CapCut project: core editing with Custom Removal, template-based storytelling from phone footage and a 5-layer Text-to-Video prompt architecture.",
      type: "CapCut Showcase · SoftUni Digital · October 2026",
      cta: "View Case Study",
    },
    bg: {
      title: "Short-form видео продукция и AI промптинг",
      summary:
        "Практически CapCut проект: основи на монтажа с Custom Removal, разказване с темплейт от кадри от телефона и Text-to-Video промпт, изграден в 5 слоя.",
      type: "CapCut шоукейс · SoftUni Digital · Октомври 2026",
      cta: "Виж кейс стъдито",
    },
    video: capcutVideoCase,
  },
  {
    slug: "thepact-short-form-scripts",
    date: "2026-12",
    category: "Copywriting",
    speculative: true,
    badge: { en: "Pending", bg: "Очаква отговор" },
    pdf: file("projects/thepact-short-form-case-study.pdf"),
    metaDescription:
      "14 shoot-ready Reels / TikTok scripts for 7 brands in 7 industries, written for the agency ThePact. Status: pending, awaiting the agency's answer; not yet approved or produced.",
    en: {
      title: "ThePact — 14 Short-Form Video Scripts for 7 Brands",
      summary:
        "Shoot-ready Reels / TikTok scripts for Fornetti, Cineland, GStroy, TEODOR, Aula, ECOPACK and RE/SHAPE: situational humor, problem → solution, edutainment and ethical communication for a regulated category.",
      type: "Short-form copywriting · ThePact · Pending: awaiting the agency's answer, not yet approved or produced.",
      cta: "View Case Study PDF",
    },
    bg: {
      title: "ThePact — 14 сценария за кратки видеа за 7 бранда",
      summary:
        "Готови за снимане Reels / TikTok сценарии за Fornetti, Cineland, GStroy, TEODOR, Aula, ECOPACK и RE/SHAPE: ситуационен хумор, проблем → решение, edutainment и етична комуникация в регулирана категория.",
      type: "Short-form копирайтинг · ThePact · Очаква отговор от агенцията; още не е одобрено или заснето.",
      cta: "Виж PDF кейса",
    },
    study: thePactStudy,
  },
  {
    slug: "sofia-film-fest",
    date: "2026-09",
    category: "Copywriting",
    speculative: true,
    pdf: "https://drive.google.com/file/d/1NJkfaZTN8SFQWRHoHICnpJF2J8UoVaus/view?usp=drivesdk",
    en: {
      title: "Sofia Film Fest — Your Sofa Will Get Over It",
      summary:
        "A humorous integrated copywriting concept built around a jealous sofa, designed to encourage moviegoers to exchange home viewing for a shared cinema experience.",
      type: "Speculative student campaign · Copywriting Secrets, SoftUni Digital · Independent course project; not commissioned or affiliated with Sofia Film Fest.",
      challenge: "Encourage moviegoers to exchange home viewing for the shared cinema experience.",
      strategy:
        "Personify the sofa as a jealous partner: humour makes the choice to leave home the centre of the campaign.",
      contribution:
        "Campaign concept, TV commercial script, Facebook copy and influencer activation proposal.",
      deliverables: [
        "30-second TV script: The Breakup",
        "Three Facebook posts with headlines and body copy",
        "Three-creator influencer activation proposal",
        "Audience hypothesis and evaluation plan",
      ],
      evaluation:
        "Proposed audience hypothesis and evaluation plan only. These deliverables were not executed; no actual campaign outcomes are claimed.",
      evidence:
        "12-page course portfolio. Scripts and activation mechanics are proposals, not produced campaign materials.",
      cta: "View Campaign PDF",
    },
    bg: {
      title: "Sofia Film Fest — Your Sofa Will Get Over It",
      summary:
        "Хумористична интегрирана копирайтинг концепция с ревнив диван, която насърчава зрителите да заменят домашното гледане със споделено кино преживяване.",
      type: "Концептуална студентска кампания · Copywriting Secrets, SoftUni Digital · Независим курсов проект; не е поръчан от и не е свързан със Sofia Film Fest.",
      challenge: "Да насърчи зрителите да заменят гледането у дома със споделено кино преживяване.",
      strategy:
        "Диванът е представен като ревнив партньор; хуморът поставя избора да излезеш от дома в центъра на кампанията.",
      contribution:
        "Концепция, сценарий за телевизионна реклама, Facebook текстове и предложение за инфлуенсър активация.",
      deliverables: [
        "30-секунден TV сценарий: The Breakup",
        "Три Facebook публикации със заглавия и текстове",
        "Предложение за активация с трима създатели",
        "Хипотеза за аудиторията и план за оценяване",
      ],
      evaluation:
        "Само предложени хипотеза и план за оценяване. Материалите не са изпълнени; не се твърдят реални резултати.",
      evidence:
        "Курсово портфолио от 12 страници. Сценариите и механиките са предложения, не произведени рекламни материали.",
      cta: "Виж PDF на концепцията",
    },
  },
  {
    slug: "kamenitza",
    date: "2026-09",
    category: "Copywriting",
    speculative: true,
    pdf: "https://drive.google.com/file/d/1Hnr6NxoHS_G_gRpn5Yk1N1PwPED8aAEZ/view?usp=drivesdk",
    en: {
      title: "Kamenitza — Men Know Why",
      summary:
        "A fresh interpretation of Men Know Why: the occasion is the excuse, while friendship is the real reason people get together.",
      type: "Speculative student campaign · SoftUni course project · Not commissioned, produced or implemented by Kamenitza.",
      challenge:
        "Develop a fresh interpretation of Men Know Why around friendship and getting together.",
      strategy:
        "The occasion is the excuse; friendship is the real reason. The concept puts the social connection ahead of the product.",
      contribution:
        "Concept, campaign copy, TV script, social posts and influencer activation proposal.",
      deliverables: [
        "40-second TV script: The Shelf",
        "Three Facebook posts",
        "Proposed influencer scripts and participation mechanic",
        "Proposed measurement plan",
      ],
      evaluation:
        "Measurement plan is a proposal. No campaign performance metrics exist; nothing is presented as implemented.",
      evidence:
        "5-page course portfolio. Intended only for adults of legal drinking age; no underage targeting or encouragement of excessive consumption. Relevant alcohol-advertising rules must be reviewed before any prominent brand-concept publication.",
      cta: "View Campaign PDF",
    },
    bg: {
      title: "Kamenitza — Men Know Why",
      summary:
        "Нов прочит на Men Know Why: поводът е оправданието, а приятелството е истинската причина хората да се събират.",
      type: "Концептуална студентска кампания · Курсов проект в SoftUni · Не е поръчана, произведена или реализирана от Kamenitza.",
      challenge: "Нов прочит на Men Know Why, фокусиран върху приятелството и събирането.",
      strategy:
        "Поводът е оправданието; приятелството е истинската причина. Социалната връзка е преди продукта.",
      contribution:
        "Концепция, рекламни текстове, TV сценарий, социални публикации и предложение за инфлуенсър активация.",
      deliverables: [
        "40-секунден TV сценарий: The Shelf",
        "Три Facebook публикации",
        "Предложени инфлуенсър сценарии и механика за участие",
        "Предложен план за измерване",
      ],
      evaluation:
        "Планът за измерване е предложение. Няма показатели за реална кампания и не се твърди изпълнение.",
      evidence:
        "Курсово портфолио от 5 страници. Само за пълнолетни лица на законна възраст за консумация; без таргетиране на непълнолетни или насърчаване на прекомерна консумация. Преди акцентирано представяне на бранд концепцията е необходим преглед на правилата за реклама на алкохол.",
      cta: "Виж PDF на концепцията",
    },
  },
  {
    slug: "ai-brand-identity-studio-visuals",
    date: "2026-11",
    category: "AI/Automation",
    speculative: false,
    cover: { en: "projects/pn-office-after.jpg", bg: "projects/pn-office-after.jpg" },
    metaDescription:
      "AI Design & Media project: PN Digital Services brand identity in Playground AI, an empty office turned into a studio concept in ArchiVinci, and AI short-form video with Revid.ai and OpusClip.",
    en: {
      title: "Brand Identity, Studio Interior Concept & AI Video Production",
      summary:
        "A complete brand look for a digital agency, a photorealistic architectural transformation of an office space and automated short-form video for social media.",
      type: "AI Design & Media · Playground AI · ArchiVinci · Revid.ai · OpusClip",
      cta: "View Project",
    },
    bg: {
      title: "Визуална идентичност, интериорна студио концепция и AI видео продукция",
      summary:
        "Създаване на цялостна бранд визия за дигитална агенция, фотореалистична архитектурна трансформация на офис пространство и автоматизирана видео продукция за социални мрежи.",
      type: "AI Design & Media · Playground AI · ArchiVinci · Revid.ai · OpusClip",
      cta: "Виж проекта",
    },
    study: aiBrandMediaStudy,
  },
  {
    slug: "booking-funnel-audit-ai-knowledge-assistant",
    date: "2026-11",
    category: "AI/Automation",
    speculative: false,
    cover: { en: "projects/booking-funnel-en.svg", bg: "projects/booking-funnel-bg.svg" },
    metaDescription:
      "UX Research & AI Systems project: a GA4 booking-funnel drop-off audit (form_start vs form_submit) with NN/g UX guidelines, and a grounded NotebookLM knowledge assistant that cites its sources.",
    en: {
      title: "Booking Funnel Audit & an AI Assistant That Cites Its Sources",
      summary:
        "A method for finding where customers drop off when booking a service online, and a closed AI knowledge base built on verified technical documentation.",
      type: "UX Research & AI Systems · OpenAI Deep Research · Google NotebookLM · GA4",
      cta: "View Project",
    },
    bg: {
      title:
        "Одит на онлайн резервационна фуния и AI асистент, който цитира източници без халюцинации",
      summary:
        "Методология за откриване на загуби на клиенти при онлайн записване за услуги и изграждане на затворени AI бази знания по проверена техническа документация.",
      type: "UX Research & AI Systems · OpenAI Deep Research · Google NotebookLM · GA4",
      cta: "Виж проекта",
    },
    study: funnelAuditStudy,
  },
  {
    slug: "ai-automation-workflows",
    date: "2026-06",
    category: "AI/Automation",
    speculative: false,
    metaDescription:
      "AI Automation course project: an email-to-Sheets workflow with ChatGPT/Claude connectors and Gmail drafts, Gemini in Gmail, a Zapier SEO chatbot, an n8n agent and a Bolt.new app, all with human review.",
    en: {
      title: "AI Automation — Agents, Connectors, Zapier, n8n & No-Code",
      summary:
        "Six hands-on automations: an email-to-Google-Sheets workflow with ChatGPT/Claude connectors that saves replies as Gmail drafts, Gemini in Gmail, a Zapier SEO chatbot, an n8n agent and a no-code LinkedIn post generator.",
      type: "AI Automation course project · SoftUni · June 2026 · Demo data, not a client engagement.",
      cta: "View Project",
    },
    bg: {
      title: "AI Automation — агенти, конектори, Zapier, n8n и софтуер без код",
      summary:
        "Шест практически автоматизации: от имейл до Google Sheets с ChatGPT/Claude конектори и отговори като Gmail чернови, Gemini в Gmail, SEO чатбот в Zapier, n8n агент и генератор на LinkedIn постове без код.",
      type: "Курсов проект AI Automation · SoftUni · юни 2026 · Демо данни, не е клиентски проект.",
      cta: "Виж проекта",
    },
    study: aiAutomationStudy,
  },
  {
    slug: "ai-privacy-regulations-talentmatch",
    date: "2026-06",
    category: "AI/Automation",
    speculative: true,
    pdf: file("projects/ai-privacy-regulations-project.pdf"),
    metaDescription:
      "EU AI Act, GDPR and ethics assessment of a hypothetical CV-screening AI (TalentMatch AI) plus a bias analysis of an image model: risk class, DPIA, legal risk register and human oversight.",
    en: {
      title: "AI Privacy & Regulations — TalentMatch AI Risk Assessment",
      summary:
        "An EU AI Act, GDPR and ethics assessment of a CV-screening system: high-risk classification, personal data and DPIA, a legal risk register, human oversight, plus a bias analysis of an image model.",
      type: "AI Privacy, Security and Regulations course project · SoftUni AI · June 2026 · Hypothetical system; not legal advice.",
      cta: "View Case Study",
    },
    bg: {
      title: "AI поверителност и регулации — оценка на риска за TalentMatch AI",
      summary:
        "Оценка по EU AI Act, GDPR и етика на система за подбор по CV: висок риск, лични данни и DPIA, регистър на правните рискове, човешки надзор и анализ на пристрастен модел за изображения.",
      type: "Курсов проект AI Privacy, Security and Regulations · SoftUni AI · юни 2026 · Хипотетична система; не е правен съвет.",
      cta: "Виж кейс стъдито",
    },
    study: aiPrivacyStudy,
  },
  {
    slug: "prompt-engineering-case-studies",
    date: "2026-04",
    category: "AI/Automation",
    speculative: false,
    pdf: file("projects/prompt-engineering-portfolio.pdf"),
    metaDescription:
      "Prompt Engineering portfolio: 11 case studies with the prompt, reasoning, critique and improvement plan, covering multimodal prompts, chaining, personas, ethical copywriting, data and AI-built websites.",
    en: {
      title: "Prompt Engineering — 11 Case Studies in Structured Prompting",
      summary:
        "Eleven prompts, each with an objective, the actual prompt, the reasoning, an honest critique and an improvement plan: multimodal, chaining, interview simulation, ethical copywriting, tokenisation and an AI-built website.",
      type: "Prompt Engineering course project · SoftUni · April 2026 · 35-page portfolio.",
      cta: "View Case Study",
    },
    bg: {
      title: "Prompt Engineering — 11 кейса за структурирани промптове",
      summary:
        "Единадесет промпта, всеки с цел, реалния промпт, логиката, честна критика и план за подобрение: мултимодални, вериги, симулация на интервю, етичен копирайтинг, токенизация и сайт, генериран с AI.",
      type: "Курсов проект Prompt Engineering · SoftUni · април 2026 · Портфолио от 35 страници.",
      cta: "Виж кейс стъдито",
    },
    study: promptEngineeringStudy,
  },
  {
    slug: "sol-bor-ai-data-analysis",
    date: "2026-10",
    category: "Data Analytics",
    speculative: true,
    pdf: file("projects/sol-bor-data-analysis-case-study.pdf"),
    metaDescription:
      "AI-assisted data analysis case: 11,871 messy booking rows for a fictional two-hotel group turned into hotel KPIs, a profit bridge, a Welch t-test, a 2027 staffing forecast and three owner decisions.",
    en: {
      title: "Sol & Bor — More Guests, Less Money: AI-Assisted Data Analysis",
      summary:
        "From 11,871 messy booking rows to three owner decisions for a two-hotel group: cleaning, hotel KPIs, a profit bridge, a Welch t-test on reviews, a 2027 staffing forecast and a NotebookLM policy assistant. AI ran the Python; I checked the numbers by hand.",
      type: "AI for Data Analysis course project · SoftUni AI · October 2026 · Fictional hotel group, synthetic data.",
      cta: "View Case Study",
    },
    bg: {
      title: "Sol & Bor — повече гости, по-малко пари: анализ на данни с AI",
      summary:
        "От 11 871 разхвърляни реда с резервации до три решения за собственика на два хотела: почистване, хотелски KPI, мост на печалбата, Welch t-тест на отзивите, прогноза за персонала за 2027 и асистент по правилата в NotebookLM. AI пусна Python кода; аз проверих числата на ръка.",
      type: "Курсов проект AI for Data Analysis · SoftUni AI · Октомври 2026 · Измислена хотелска група, синтетични данни.",
      cta: "Виж кейс стъдито",
    },
    study: solBorStudy,
  },
  {
    slug: "excel-data-analysis-part-1",
    date: "2026-08",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32000 },
    pdf: "https://drive.google.com/file/d/1V0zDXUOtVtD1PRed0cwg3Nse8_o3DG7G/view",
    en: {
      title: "Excel Data Analysis — Formulas, Statistics & Data Retrieval (Part 1)",
      summary:
        "Conditional logic, COUNTIFS/AVERAGEIFS, statistical summaries, VLOOKUP/XLOOKUP, text processing and date/time transformations applied to job-posting and salary data.",
      type: "Independent learning portfolio · Structured dataset of 32,000+ job postings · Not a client engagement.",
      challenge: "Analyze job-posting and salary data in a structured learning dataset.",
      strategy:
        "Combine conditional logic, multi-condition aggregations, lookup functions and text/date transformations with statistical summaries.",
      contribution:
        "Applied Excel formulas, statistical summaries and data retrieval to the supplied job-postings dataset.",
      deliverables: [
        "6-page report",
        "Conditional logic and COUNTIFS/AVERAGEIFS exercises",
        "VLOOKUP/XLOOKUP data retrieval",
        "Text processing and date/time transformations",
      ],
      evaluation:
        "The report documents the exercise outputs. Figures describe this dataset only, not the wider labour market; no client impact is claimed.",
      evidence:
        "Part 1 of a sequential two-part Excel learning series. Supporting PDF contains the documented exercises.",
      cta: "View Part 1 PDF",
    },
    bg: {
      title: "Excel анализ — формули, статистика и извличане на данни (Част 1)",
      summary:
        "Условна логика, COUNTIFS/AVERAGEIFS, статистически обобщения, VLOOKUP/XLOOKUP, обработка на текст и преобразувания на дата/час върху данни за обяви и заплати.",
      type: "Независимо учебно портфолио · Структуриран набор от 32 000+ обяви за работа · Не е клиентски проект.",
      challenge: "Анализ на обяви за работа и заплати в структуриран учебен набор от данни.",
      strategy:
        "Съчетаване на условна логика, агрегиране по множество условия, функции за търсене и текстови/времеви преобразувания със статистически обобщения.",
      contribution:
        "Приложих Excel формули, статистически обобщения и извличане на данни върху предоставения набор от обяви.",
      deliverables: [
        "Доклад от 6 страници",
        "Условна логика и упражнения с COUNTIFS/AVERAGEIFS",
        "Извличане с VLOOKUP/XLOOKUP",
        "Обработка на текст и преобразувания на дата/час",
      ],
      evaluation:
        "Докладът документира упражненията. Стойностите се отнасят само за този набор, а не за целия пазар на труда; не се твърди клиентски ефект.",
      evidence:
        "Част 1 от последователна Excel учебна серия в две части. PDF съдържа документираните упражнения.",
      cta: "Виж PDF — Част 1",
    },
  },
  {
    slug: "excel-data-analysis-part-2",
    date: "2026-11",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32672, salaryEntries: 22036, missingSalaries: 10636, cohort: 4126 },
    pdf: "https://drive.google.com/file/d/1tPANTZEUzpl7gMVsXGro_jzU4JNDumc0/view",
    en: {
      title: "Excel Data Analysis — Charts, Statistical Distributions & Sparklines (Part 2)",
      summary:
        "Chart comparisons, conditional salary medians, job-posting trends, histograms, quartiles, box plots, map data and sparklines on a 32,672-row dataset.",
      type: "Learning portfolio · Exercises in three supplied course workbooks · Not a client project.",
      challenge:
        "Compare visual and statistical ways of exploring job-posting trends and salary distributions.",
      strategy:
        "Use 22,036 annual salary entries, excluding 10,636 missing values from salary calculations. Focused comparisons use a filtered cohort of 4,126 US full-time Data Analyst records.",
      contribution:
        "Compared chart types and analyzed conditional medians, distributions, trends, map data and sparklines in supplied course workbooks.",
      deliverables: [
        "12-page report covering three supplied workbooks",
        "Chart comparisons and job-posting trends",
        "Histograms, quartiles and box plots",
        "Map data and sparklines",
      ],
      evaluation:
        "Dataset-bound learning analysis, not a labour-market-wide conclusion or client result.",
      evidence:
        "Chart objects and underlying workbook outputs are documented. Analytically reconstructed visuals remain distinct from captured Excel charts in the PDF; not every source chart was created from scratch.",
      cta: "View Part 2 PDF",
    },
    bg: {
      title: "Excel анализ — диаграми, статистически разпределения и спарклайни (Част 2)",
      summary:
        "Сравнения на диаграми, условни медиани на заплати, тенденции в обявите, хистограми, квартили, box plots, картографски данни и спарклайни върху 32 672 реда.",
      type: "Учебно портфолио · Упражнения в три предоставени учебни работни книги · Не е клиентски проект.",
      challenge:
        "Сравняване на визуални и статистически подходи към тенденции в обявите и разпределенията на заплатите.",
      strategy:
        "Използвани са 22 036 годишни заплати; 10 636 липсващи стойности са изключени от изчисленията. Фокусираните сравнения използват 4 126 US full-time Data Analyst записа.",
      contribution:
        "Сравних диаграми и анализирах условни медиани, разпределения, тенденции, картографски данни и спарклайни в предоставените работни книги.",
      deliverables: [
        "Доклад от 12 страници за три работни книги",
        "Сравнения на диаграми и тенденции в обявите",
        "Хистограми, квартили и box plots",
        "Картографски данни и спарклайни",
      ],
      evaluation:
        "Учебен анализ само за този набор — не заключение за целия пазар на труда или клиентски резултат.",
      evidence:
        "Документирани са обектите на диаграмите и данните в работните книги. PDF разграничава аналитично реконструираните визуализации от заснетите Excel диаграми; не се твърди, че всяка диаграма е създадена от нулата.",
      cta: "Виж PDF — Част 2",
    },
  },
];

export function filterPortfolio(category: PortfolioCategory | "All") {
  return category === "All"
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === category);
}
