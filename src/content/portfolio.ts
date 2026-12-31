export const portfolioCategories = [
  "Digital Marketing",
  "Data Analytics",
  "Copywriting",
  "AI/Automation",
  "Video Editing",
  "Strategic Marketing",
  "Business Mastery",
  "Profit Systems",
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
import { cskaStudy } from "./studies/cska";
import {
  businessDecision001,
  businessDecision002,
  businessDecision003,
  businessDecision004,
  businessDecision005,
  businessDecision006,
  businessDecision007,
  businessDecision008,
  businessDecision009,
  businessDecision010,
  businessDecision011,
} from "./studies/businessDecisions";
import {
  businessMastery004,
  businessMastery005,
  seoAudit001,
  seoAudit002,
  seoAudit003,
} from "./studies/seoAudits";
import {
  profitSystem001,
  profitSystem002,
  profitSystem003,
  profitSystem004,
  profitSystem005,
  profitSystem006,
} from "./studies/profitSystems";
import { canvaComicShelfStudy } from "./studies/canvaComicShelf";
import { implementingAiStudy } from "./studies/implementingAi";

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
    slug: "canva-founders-comic-shelf",
    date: "2026-12",
    category: "Digital Marketing",
    speculative: true,
    cover: {
      en: "projects/canva-comic-shelf/slide-01.jpg",
      bg: "projects/canva-comic-shelf/slide-01.jpg",
    },
    pdf: file("projects/canva-founders-comic-shelf.pdf"),
    metaDescription:
      "Canva with AI course task: brand and launch campaign for The Founder's Comic Shelf, a library of business-book comics. Strategy, palette and type, Instagram, LinkedIn and Story formats, and an A/B banner test.",
    en: {
      title: "The Founder's Comic Shelf — Brand & Launch Campaign in Canva",
      summary:
        "A brand and launch campaign for an online library of business-book comics: one-idea strategy, a four-colour visual identity, Instagram, LinkedIn and Story formats each with its own metric, and an A/B banner test.",
      type: "Canva with AI course task · SoftUni Digital · 2026 · Concept brand; the campaign has not run.",
      cta: "View Deck PDF",
    },
    bg: {
      title: "The Founder's Comic Shelf — бранд и кампания за старт в Canva",
      summary:
        "Бранд и кампания за старт на онлайн библиотека с комикси по бизнес книги: стратегия с една идея, визуална идентичност в четири цвята, формати за Instagram, LinkedIn и Stories със свой показател и A/B тест на банери.",
      type: "Курсова задача Canva with AI · SoftUni Digital · 2026 · Концептуален бранд; кампанията не е пускана.",
      cta: "Виж презентацията (PDF)",
    },
    study: canvaComicShelfStudy,
  },
  {
    slug: "profit-systems-006-evidence-based-profit",
    date: "2026-12",
    category: "Profit Systems",
    speculative: true,
    badge: { en: "Framework", bg: "Рамка" },
    pdf: file("projects/profit-systems-006-evidence-based-profit.pdf"),
    metaDescription:
      "Profit Systems 006, The Evidence-Based Profit Engine: controlled tests, contribution and capacity checks for deciding each week what to stop, hold or scale. Illustrative figures.",
    en: {
      title: "Profit Systems 006 — The Evidence-Based Profit Engine",
      summary:
        "A better metric is not proof of a better business: six cases where the headline number misleads, five rules for a fair test, the real break-even of a discount and a weekly board for deciding what to stop, hold or scale.",
      type: "Testing and decision framework · Illustrative figures, not client results.",
      cta: "View System PDF",
    },
    bg: {
      title: "Profit Systems 006 — система за печалба, основана на доказателства",
      summary:
        "По-добър показател не доказва по-добър бизнес: шест случая, в които числото подвежда, пет правила за честен тест, реалната цена на една отстъпка и седмично табло за решения какво да спреш, задържиш или увеличиш.",
      type: "Рамка за тестове и решения · Примерни числа, а не резултати на клиент.",
      cta: "Виж системата (PDF)",
    },
    study: profitSystem006,
  },
  {
    slug: "profit-systems-005-profitable-growth",
    date: "2026-12",
    category: "Profit Systems",
    speculative: true,
    badge: { en: "Framework", bg: "Рамка" },
    pdf: file("projects/profit-systems-005-profitable-growth.pdf"),
    metaDescription:
      "Profit Systems 005, The Profitable Growth Engine: weekly pause rules, a growth model where more revenue earns less profit, CAC checks and a client exit protocol. Illustrative figures.",
    en: {
      title: "Profit Systems 005 — The Profitable Growth Engine",
      summary:
        "Grow only when it strengthens the business: six profit myths, a weekly decision board with pause rules, a model where more revenue earns less profit, checks for a misleading CAC and a fair way to reset or exit weak accounts.",
      type: "Growth decision framework · Illustrative figures, not client results.",
      cta: "View System PDF",
    },
    bg: {
      title: "Profit Systems 005 — система за печеливш растеж",
      summary:
        "Расти само когато това прави бизнеса по-силен: шест мита за печалбата, седмично табло с правила за пауза, модел, в който повече приходи носят по-малко печалба, проверки за подвеждащ CAC и коректен начин да предоговориш или приключиш слаб клиент.",
      type: "Рамка за решения при растеж · Примерни числа, а не резултати на клиент.",
      cta: "Виж системата (PDF)",
    },
    study: profitSystem005,
  },
  {
    slug: "profit-systems-004-objection-intelligence",
    date: "2026-12",
    category: "Profit Systems",
    speculative: true,
    badge: { en: "Framework", bg: "Рамка" },
    pdf: file("projects/profit-systems-004-objection-intelligence.pdf"),
    metaDescription:
      "Profit Systems 004, The Objection Intelligence Engine: diagnose buyer hesitation, answer common objections and compare a discount with full price on contribution. Illustrative figures.",
    en: {
      title: "Profit Systems 004 — The Objection Intelligence Engine",
      summary:
        "Treat objections as information: five principles for diagnosing hesitation, a question for each common objection, a CRM log with a weekly review, and an illustrative model of what a 10% discount does to monthly contribution.",
      type: "Sales system framework · Illustrative figures, not client results.",
      cta: "View System PDF",
    },
    bg: {
      title: "Profit Systems 004 — система за работа с възражения",
      summary:
        "Възраженията са информация: пет принципа за диагностика на колебанието, въпрос за всяко често възражение, дневник в CRM със седмичен преглед и примерен модел как 10% отстъпка влияе на месечния принос.",
      type: "Рамка за система за продажби · Примерни числа, а не резултати на клиент.",
      cta: "Виж системата (PDF)",
    },
    study: profitSystem004,
  },
  {
    slug: "profit-systems-003-outcome-led-offer",
    date: "2026-12",
    category: "Profit Systems",
    speculative: true,
    badge: { en: "Framework", bg: "Рамка" },
    pdf: file("projects/profit-systems-003-outcome-led-offer.pdf"),
    metaDescription:
      "Profit Systems 003, The Outcome-Led Offer Engine: a framework for building offers around a measurable outcome, testing them in a 30-day pilot and protecting the contribution margin.",
    en: {
      title: "Profit Systems 003 — The Outcome-Led Offer Engine",
      summary:
        "Design offers around the outcome, not the task list: six principles of buyer value, a five-part offer blueprint, a 30-day pilot and the formulas that show whether the new offer is still profitable to deliver.",
      type: "Offer design framework · Illustrative example, no client results claimed.",
      cta: "View System PDF",
    },
    bg: {
      title: "Profit Systems 003 — система за оферти, водени от резултата",
      summary:
        "Оферта около резултата, а не около списъка със задачи: шест принципа за стойност, план на офертата в пет части, 30-дневен пилот и формулите, които показват дали новата оферта остава печеливша.",
      type: "Рамка за създаване на оферта · Примерен казус, не се твърдят резултати на клиент.",
      cta: "Виж системата (PDF)",
    },
    study: profitSystem003,
  },
  {
    slug: "profit-systems-002-attention-to-influence",
    date: "2026-12",
    category: "Profit Systems",
    speculative: true,
    badge: { en: "Framework", bg: "Рамка" },
    pdf: file("projects/profit-systems-002-attention-to-influence.pdf"),
    metaDescription:
      "Profit Systems 002, The Attention-to-Influence System: separate reach from influence, find where trust breaks and compare creators on contribution. Illustrative barbershop figures.",
    en: {
      title: "Profit Systems 002 — The Attention-to-Influence System",
      summary:
        "Tell reach apart from influence: a ladder of audience evidence, a five-step check for when views rise but action falls, and an illustrative comparison of two creators from reach to net contribution.",
      type: "Marketing system framework · Illustrative figures, not client results.",
      cta: "View System PDF",
    },
    bg: {
      title: "Profit Systems 002 — от внимание към влияние",
      summary:
        "Различи обхвата от влиянието: стълбица на доказателствата, проверка в пет стъпки, когато гледанията растат, а действията падат, и примерно сравнение на двама създатели от обхват до нетен принос.",
      type: "Рамка за маркетингова система · Примерни числа, а не резултати на клиент.",
      cta: "Виж системата (PDF)",
    },
    study: profitSystem002,
  },
  {
    slug: "profit-systems-001-content-engine",
    date: "2026-12",
    category: "Profit Systems",
    speculative: true,
    badge: { en: "Framework", bg: "Рамка" },
    pdf: file("projects/profit-systems-001-content-engine.pdf"),
    metaDescription:
      "Profit Systems 001, The Audience-Led Content Engine: turn real audience questions into a weekly content loop and judge it on inquiries, visits and contribution. Illustrative barbershop pilot figures.",
    en: {
      title: "Profit Systems 001 — The Audience-Led Content Engine",
      summary:
        "Turn real audience questions into content that brings qualified demand: a signal log from comments and reviews, a weekly Gather → Prioritise → Produce → Distribute → Learn loop, and an illustrative barbershop model from inquiries to net contribution.",
      type: "Marketing system framework · Illustrative figures, not client results.",
      cta: "View System PDF",
    },
    bg: {
      title: "Profit Systems 001 — система за съдържание, водена от аудиторията",
      summary:
        "Превърни реалните въпроси на аудиторията в съдържание, което носи качествено търсене: дневник на сигналите от коментари и отзиви, седмичен цикъл Събиране → Приоритет → Създаване → Разпространение → Учене и примерен модел за бръснарница от запитвания до нетен принос.",
      type: "Рамка за маркетингова система · Примерни числа, а не резултати на клиент.",
      cta: "Виж системата (PDF)",
    },
    study: profitSystem001,
  },
  {
    slug: "business-mastery-005-lead-conversion",
    date: "2026-12",
    category: "Business Mastery",
    speculative: true,
    badge: { en: "Simulated case", bg: "Симулиран казус" },
    pdf: file("projects/business-mastery-005-lead-conversion.pdf"),
    metaDescription:
      "Business Mastery 005: an agency has traffic but too few qualified enquiries. Four decisions, a six-stage funnel diagnosis, illustrative pipeline economics and a headline test plan. A simulated case.",
    en: {
      title: "Business Mastery 005 — Lead Conversion: More Traffic, Not Enough Enquiries",
      summary:
        "Find the leak before buying more traffic. Four decisions for better enquiries, a diagnosis that separates search, page and sales problems, an illustrative model of what ten more enquiries are worth, and a realistic headline test.",
      type: "Lead generation · Simulated case; audit framework and calculations are illustrative.",
      cta: "View Audit PDF",
    },
    bg: {
      title: "Business Mastery 005 — от интерес към запитване: повече трафик, малко запитвания",
      summary:
        "Открий къде губиш клиенти, преди да купуваш още трафик. Четири решения за по-качествени запитвания, диагноза, която разделя проблемите в търсенето, страницата и продажбите, примерна сметка колко струват десет запитвания повече и реалистичен тест на заглавието.",
      type: "Генериране на запитвания · Симулиран казус; рамката и изчисленията са примерни.",
      cta: "Виж одита (PDF)",
    },
    study: businessMastery005,
  },
  {
    slug: "business-mastery-004-sales-pipeline",
    date: "2026-12",
    category: "Business Mastery",
    speculative: true,
    badge: { en: "Practice case", bg: "Учебен казус" },
    pdf: file("projects/business-mastery-004-sales-pipeline.pdf"),
    metaDescription:
      "Business Mastery 004: a service company gets 100 enquiries a week and loses track of them. A CRM rule, lead priorities, a follow-up schedule and ads judged by cost per customer. A practice case.",
    en: {
      title: "Business Mastery 004 — Sales Pipeline: From Enquiry to Paying Customer",
      summary:
        "A service company gets 100 enquiries a week and loses track of them. One CRM rule, a way to choose who to call first, a follow-up schedule for unanswered proposals, and Google Ads judged by cost per customer instead of cost per enquiry.",
      type: "Sales process · Practice case; company, figures and rules are my own examples.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Business Mastery 004 — процес на продажба: от запитване до плащащ клиент",
      summary:
        "Фирма за услуги получава 100 запитвания седмично и им губи следите. Едно правило за CRM, начин да избереш на кого да се обадиш първо, график за оферти без отговор и Google Ads, оценени по цена на клиент, а не по цена на запитване.",
      type: "Процес на продажба · Учебен казус; фирмата, числата и правилата са мои примери.",
      cta: "Виж казуса (PDF)",
    },
    study: businessMastery004,
  },
  {
    slug: "seo-audit-003-referral-growth",
    date: "2026-12",
    category: "Business Mastery",
    speculative: true,
    badge: { en: "Simulated case", bg: "Симулиран казус" },
    pdf: file("projects/seo-audit-003-referral-growth.pdf"),
    metaDescription:
      "SEO Audit 003: an SEO agency has happy clients but few referrals. Four decisions that earn introductions, a branded-search and partner-link audit, and illustrative referral economics. A simulated case.",
    en: {
      title: "SEO Audit 003 — Referral Growth: Happy Clients, No Referrals",
      summary:
        "Referred prospects may Google you before they reply. Four decisions that earn introductions, an audit of branded search, partner links and CRM records, and an illustrative model of what ten introductions are worth.",
      type: "Branded search · Simulated case adapted from Real World App's Daily Puzzle; audit plan and calculations by me.",
      cta: "View Audit PDF",
    },
    bg: {
      title: "SEO одит 003 — растеж чрез препоръки: доволни клиенти, никакви препоръки",
      summary:
        "Препоръчаният човек може да те потърси в Google, преди да отговори. Четири решения, които печелят запознанства, одит на търсенето по име, партньорските линкове и записите в CRM и примерна сметка колко струват десет запознанства.",
      type: "Търсене по име · Симулиран казус, адаптиран от Daily Puzzle на Real World App; планът и изчисленията са мои.",
      cta: "Виж одита (PDF)",
    },
    study: seoAudit003,
  },
  {
    slug: "seo-audit-002-customer-retention",
    date: "2026-12",
    category: "Business Mastery",
    speculative: true,
    badge: { en: "Simulated case", bg: "Симулиран казус" },
    pdf: file("projects/seo-audit-002-customer-retention.pdf"),
    metaDescription:
      "SEO Audit 002: a landscaping business wins first bookings but few customers return. Four retention decisions, a retention audit from seasonal searches to rebookings, and illustrative CLV economics. A simulated case.",
    en: {
      title: "SEO Audit 002 — Customer Retention: First Booking, No Second Visit",
      summary:
        "A landscaping business wins first bookings, but few customers return. Four retention decisions (seasonal email, CLV, Meta retargeting, sales follow-up), a retention audit from seasonal searches to rebookings, and why one visit does not pay back acquisition.",
      type: "Customer lifecycle · Simulated case; audit framework and calculations by me.",
      cta: "View Audit PDF",
    },
    bg: {
      title: "SEO одит 002 — задържане на клиенти: първо записване, второ посещение няма",
      summary:
        "Фирма за поддръжка на градини печели първи записвания, но малко клиенти се връщат. Четири решения за задържане (сезонен имейл, CLV, ретаргетинг в Meta, проследяване от продажби), одит от сезонните търсения до повторните записвания и защо едно посещение не връща цената за привличане.",
      type: "Жизнен цикъл на клиента · Симулиран казус; рамката и изчисленията са мои.",
      cta: "Виж одита (PDF)",
    },
    study: seoAudit002,
  },
  {
    slug: "seo-audit-001-dental-clinic",
    date: "2026-12",
    category: "Business Mastery",
    speculative: true,
    badge: { en: "Simulated case", bg: "Симулиран казус" },
    pdf: file("projects/seo-audit-001-dental-clinic.pdf"),
    metaDescription:
      "SEO Audit 001: a dental clinic's organic traffic rose 60% but bookings stayed flat. Search intent first, a GSC → GA4 → CRM audit plan, and illustrative SEO unit economics. A simulated case.",
    en: {
      title: "SEO Audit 001 — Dental Clinic: More Traffic, Flat Revenue",
      summary:
        "Organic traffic up 60%, bookings flat. Search intent first; then a GSC → GA4 → CRM & POS plan from search to paid appointment, two scenarios that change the fix, and the unit economics of whether SEO pays for itself.",
      type: "Local SEO · Simulated case adapted from Real World App's Daily Puzzle; audit plan and calculations by me.",
      cta: "View Audit PDF",
    },
    bg: {
      title: "SEO одит 001 — стоматологична клиника: повече трафик, същите приходи",
      summary:
        "Органичният трафик расте с 60%, записванията не. Първо намерението при търсене; после план GSC → GA4 → CRM и каса от търсенето до платения час, два сценария, които променят решението, и сметката дали SEO се изплаща.",
      type: "Локално SEO · Симулиран казус, адаптиран от Daily Puzzle на Real World App; планът и изчисленията са мои.",
      cta: "Виж одита (PDF)",
    },
    study: seoAudit001,
  },
  {
    slug: "strategic-marketing-011-rented-land",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/strategic-marketing-011-rented-land.pdf"),
    metaDescription:
      "Strategic Marketing, Case 011: Meta permanently disables a fencing academy's only ad account. A 60-day plan to rescue trials and rebuild on more channels. A simulation.",
    en: {
      title: "Case 011 — Don't Build on Rented Land",
      summary:
        "Meta permanently disables a fencing academy's only ad account and two appeals fail. My decision: rescue the pipeline from people who already know the academy, then rebuild on several channels, with a clear cost limit and a tested backup.",
      type: "Platform dependency & resilience · Channel strategy · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 011 — не строй върху чужда земя",
      summary:
        "Meta закрива окончателно единствения рекламен акаунт на академия по фехтовка, а две обжалвания са отхвърлени. Моето решение: първо спасявам записванията чрез хората, които вече я познават, после изграждам няколко канала с ясен таван на разхода и проверен резервен канал.",
      type: "Зависимост от платформа и устойчивост · Стратегия за каналите · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision011,
  },
  {
    slug: "strategic-marketing-010-check-whos-angry",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/strategic-marketing-010-check-whos-angry.pdf"),
    metaDescription:
      "Strategic Marketing, Case 010: a playful food ad draws 4,000 angry comments while orders rise 180%. Why I would keep it live, clarify and hold the budget. A simulation.",
    en: {
      title: "Case 010 — Check Who's Angry",
      summary:
        "A ghost kitchen's playful ad draws 4,000 angry comments while weekly orders rise 180%. My decision: keep it live, clarify instead of apologizing, freeze the budget and set clear limits for harm and profit.",
      type: "Reputation & audience intelligence · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 010 — провери кой е ядосан",
      summary:
        "Закачлива реклама на кухня за доставки събира 4 000 гневни коментара, а седмичните поръчки растат със 180%. Моето решение: рекламата остава, пояснявам, без да се извинявам, замразявам бюджета и поставям ясни прагове за вреда и печалба.",
      type: "Репутация и анализ на аудиторията · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision010,
  },
  {
    slug: "strategic-marketing-009-client-data",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/strategic-marketing-009-client-data.pdf"),
    metaDescription:
      "Strategic Marketing, Case 009: a client claims a 60% close rate, the CRM shows 12%. Why I verify the data before building, and when fewer, better leads earn more. A simulation.",
    en: {
      title: "Case 009 — The 60% That Was Really 12%",
      summary:
        "An owner claims a 60% close rate and asks for more volume. After 340 leads, the CRM shows 12%. My decision: raise it openly, verify the data before building, and rebuild around qualified leads with a 90-day verdict.",
      type: "Client data & lead strategy · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 009 — онези 60%, които всъщност бяха 12%",
      summary:
        "Собственик твърди, че 60% от запитванията стават клиенти, и иска повече обем. След 340 запитвания CRM показва 12%. Моето решение: говоря открито за числото, проверявам данните, преди да градя, и преработвам кампанията около квалифицирани запитвания с оценка на 90-ия ден.",
      type: "Данни от клиента и стратегия за запитвания · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision009,
  },
  {
    slug: "business-decision-008-testimonial-targeting",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/business-decision-008-testimonial-targeting.pdf"),
    metaDescription:
      "Strategic Marketing, Case 008: a balloon tour ad earns strong engagement but attracts the wrong buyers. Why I would replace the review, and how more bookings can earn less. A simulation.",
    en: {
      title: "Case 008 — The Loudest Review Isn't the Right One",
      summary:
        "A thrilling review earns strong engagement for a balloon tour company, while couple bookings fall 20%. My decision: replace it with proof from real couples, ask before pitching, and judge the ad on contribution, not clicks.",
      type: "Audience strategy & sales · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 008 — най-шумният отзив не е правилният",
      summary:
        "Отзив, пълен с адреналин, събира много реакции за компания за полети с балон, а резервациите от двойки падат с 20%. Моето решение: заменям го с отзиви от истински двойки, питам, преди да предлагам, и оценявам рекламата по принос, а не по кликове.",
      type: "Стратегия за аудиторията и продажби · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision008,
  },
  {
    slug: "business-decision-007-client-brand",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/business-decision-007-client-brand.pdf"),
    metaDescription:
      "Strategic Marketing, Case 007: a marketer's own Instagram outperforms the surf school he manages. How I would make the client the destination, set consent rules and track bookings by channel. A simulation.",
    en: {
      title: "Case 007 — Build Their Brand, Not Yours",
      summary:
        "A marketer's own reels get 125 times the views of his client's. My decision: rebuild the funnel around the client's account, share client work only with approval and after the client's channels, and track inquiries and bookings by channel.",
      type: "Client brand strategy · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 007 — изграждай техния бранд, не своя",
      summary:
        "Личните reels на маркетолога имат 125 пъти повече гледания от тези на клиента му. Моето решение: изграждам фунията около профила на клиента, споделям работата му само с одобрение и след неговите канали и следя запитванията и записванията по канали.",
      type: "Бранд стратегия за клиент · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision007,
  },
  {
    slug: "business-decision-006-legacy-rate",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/business-decision-006-legacy-rate.pdf"),
    metaDescription:
      "Strategic Marketing, Case 006: a referral expects a legacy $800 rate while the current price is $1,600. Two decisions, two scripts and a system that prevents the next pricing trap. A simulation.",
    en: {
      title: "Case 006 — Protect Trust. Price With a System.",
      summary:
        "A referral quotes a 2023 rate that is half today's price. My decision: decline the legacy match, keep the two client conversations separate, leave the existing agreement unchanged until renewal, and publish current rates so the next referral starts with the right number.",
      type: "Pricing strategy · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 006 — пази доверието, определяй цените със система",
      summary:
        "Нов клиент по препоръка цитира цена от 2023 г., която е половината от днешната. Моето решение: отказвам старата цена, водя двата разговора отделно, не променям сегашното споразумение до подновяването и публикувам текущите цени, за да започва следващата препоръка с правилното число.",
      type: "Ценова стратегия · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision006,
  },
  {
    slug: "business-decision-005-client-retention",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/business-decision-005-client-retention.pdf"),
    metaDescription:
      "Strategic Marketing, Case 005: a client ignored a September warning, sales fell 35% and the marketing gets the blame. How I would keep the client and plan the recovery. A simulation.",
    en: {
      title: "Case 005 — Win the Client, Not the Argument",
      summary:
        "An owner rejected a November campaign, then blamed the marketing when January sales fell 35%. My decision: mention the forecast once without blame, run four checks on the drop, bring an offer for repeat buyers this week and agree on next season's plan early.",
      type: "Client retention · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 005 — спечели клиента, не спора",
      summary:
        "Собственик отхвърля кампания за ноември, а после обвинява маркетинга за спад от 35% през януари. Моето решение: споменавам прогнозата веднъж, без упрек, правя четири проверки на спада, идвам с оферта за редовните купувачи още тази седмица и договарям рано плана за следващия сезон.",
      type: "Задържане на клиент · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision005,
  },
  {
    slug: "business-decision-004-client-conflict",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/business-decision-004-client-conflict.pdf"),
    metaDescription:
      "Strategic Marketing, Case 004: a laser tag arena's rival offers twice the fee for the same local SEO and ads strategy, with no non-compete clause. Why I would decline and how I would handle both. A simulation.",
    en: {
      title: "Case 004 — Would You Trade Trust for $3,500?",
      summary:
        "A client's biggest local rival offers twice the fee ($3,500 vs. $1,750) for the same strategy, and there is no non-compete. My decision: decline, keep category exclusivity, never reuse campaign data, and discuss the current fee separately on its merits.",
      type: "Client conflict · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 004 — би ли заменил доверието за $3 500?",
      summary:
        "Най-големият местен конкурент на клиент предлага двойна такса ($3 500 срещу $1 750) за същата стратегия, а клауза за неконкуренция няма. Моето решение: отказвам, пазя ексклузивност в категорията, никога не използвам повторно данни от кампании и обсъждам сегашната такса отделно, по същество.",
      type: "Конфликт с клиент · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision004,
  },
  {
    slug: "business-decision-003-sales-qualification",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/business-decision-003-sales-qualification.pdf"),
    metaDescription:
      "Strategic Marketing, Case 003: five hours of proposal and projections for a client who already had a marketer. How I would qualify the lead first, what I would share for free and when I would charge. A simulation.",
    en: {
      title: "Case 003 — Was Vince Ever in the Running?",
      summary:
        "Five hours of proposal for a client who already had a marketer on the job. My decision: ask who runs the ads today and when they'd want me to start, share one free estimate (6 dates ÷ 30% ≈ 20 enquiries) on one page, and charge for the forecast.",
      type: "Sales qualification · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 003 — имал ли е Винс изобщо шанс?",
      summary:
        "Пет часа предложение за клиент, който вече е имал маркетолог. Моето решение: питам кой води рекламите днес и кога би искал да започна, давам една безплатна оценка (6 дати ÷ 30% ≈ 20 запитвания) на една страница и вземам пари за прогнозата.",
      type: "Квалифициране на клиенти · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision003,
  },
  {
    slug: "business-decision-002-800-rate",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/business-decision-002-800-rate.pdf"),
    metaDescription:
      "Strategic Marketing, Case 002: a referral expects a long-standing client's $800 rate while new clients pay $1,600. Whether I would honour it and what I would say to both people. A simulation.",
    en: {
      title: "Case 002 — Would I Honour the $800 Rate?",
      summary:
        "A referral expects an old client's $800 rate; new clients now pay $1,600. My decision: quote $1,600 on the first call, tell the referring client the new rate without changing hers, offer a smaller scope instead of a discount, and review the old rate at renewal.",
      type: "Pricing strategy · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 002 — бих ли приел цена от $800?",
      summary:
        "Нов клиент по препоръка очаква старата цена от $800, а новите клиенти вече плащат $1 600. Моето решение: казвам $1 600 още при първия разговор, съобщавам новата цена на клиентката, която ме препоръча, без да променям нейната, предлагам по-малък обхват вместо отстъпка и преглеждам старата цена при подновяване.",
      type: "Ценова стратегия · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision002,
  },
  {
    slug: "business-decision-001-january-sales",
    date: "2026-12",
    category: "Strategic Marketing",
    speculative: true,
    badge: { en: "Simulation", bg: "Симулация" },
    pdf: file("projects/business-decision-001-january-sales.pdf"),
    metaDescription:
      "Strategic Marketing, Case 001: a butcher shop's January sales fell 35% and the owner blames the ads. How I would handle the call, what I would check first and the next decision. A simulation.",
    en: {
      title: "Case 001 — January Sales Fell 35%. Now What?",
      summary:
        "An owner blames the ads after a slow January he was warned about. My decision: mention the forecast once, ask what the 35% is measured against, split revenue into orders and order value, and propose a capped November test judged on profit.",
      type: "Client communication · Marketing & client management · Simulation, not a real client.",
      cta: "View Case PDF",
    },
    bg: {
      title: "Казус 001 — продажбите през януари паднаха с 35%. И сега какво?",
      summary:
        "Собственик обвинява рекламите за слаб януари, за който е бил предупреден. Моето решение: споменавам прогнозата веднъж, питам спрямо какво са 35%, разделям приходите на брой поръчки и стойност и предлагам тест през ноември с таван на разходите, оценен по печалбата.",
      type: "Комуникация с клиента · Маркетинг и работа с клиенти · Симулация, не е реален клиент.",
      cta: "Виж казуса (PDF)",
    },
    study: businessDecision001,
  },
  {
    slug: "cska-armwrestling-90-videos",
    date: "2026-12",
    category: "Copywriting",
    speculative: true,
    badge: { en: "Confirmed", bg: "Потвърдено" },
    pdf: file("projects/cska-armwrestling-90-videos.pdf"),
    metaDescription:
      "A 90-video short-form content plan for CSKA Armwrestling and Bulgarian Armwrestling: four-week pilot, shooting sheets, an inquiry process from comment to first practice and a sponsor mini-offer. Confirmed with CSKA in December 2026; the pilot is starting, so no results are claimed yet.",
    en: {
      title: "CSKA Armwrestling — 90 Short-Form Videos",
      summary:
        "A short-form content plan for CSKA Armwrestling and the Bulgarian Armwrestling profile: 90 video ideas in 11 rubrics, a four-week pilot with eight shooting sheets, a comment-to-first-practice inquiry process and a three-package sponsor offer.",
      type: "Short-form content strategy · Working plan v2.1 · Confirmed with CSKA in December 2026; the pilot is starting.",
      cta: "View Plan PDF",
    },
    bg: {
      title: "ЦСКА Армрестлинг — 90 кратки видеа",
      summary:
        "План за кратко видео съдържание за ЦСКА Армрестлинг и профила Bulgarian Armwrestling: 90 идеи в 11 рубрики, четириседмичен пилот с осем сценария за снимане, процес от коментар до първа тренировка и спонсорска оферта с три пакета.",
      type: "Стратегия за кратко видео · Работен план v2.1 · Потвърдено от ЦСКА през декември 2026 г.; пилотът стартира.",
      cta: "Виж плана (PDF)",
    },
    study: cskaStudy,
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
    slug: "implementing-ai-in-business-shoptech",
    date: "2026-11",
    category: "AI/Automation",
    speculative: true,
    pdf: file("projects/implementing-ai-in-business-shoptech.pdf"),
    metaDescription:
      "Implementing AI in Business, ShopTech case: readiness scorecard, use-case backlog and scoring, vendor choice, a grounded RAG assistant, AI policy, an 8-week controlled pilot, a 3-year ROI model and a 12-month roadmap.",
    en: {
      title: "Implementing AI in Business — ShopTech, From Readiness to Roadmap",
      summary:
        "An 11-task AI implementation case for an online electronics store: readiness 2.0/5, a scored backlog (draft replies win at 4.45/5), Gemini chosen on a weighted scorecard, a source-only assistant, an 8-week controlled pilot and a 3-year business case (86.7% ROI in the realistic scenario).",
      type: "Implementing AI in Business course project · SoftUni AI · November 2026 · ShopTech training case; figures are assumptions.",
      cta: "View Exam PDF",
    },
    bg: {
      title: "Implementing AI in Business — ShopTech, от готовност до пътна карта",
      summary:
        "Казус от 11 задачи по внедряване на AI за онлайн магазин за електроника: готовност 2,0/5, оценен списък с идеи (черновите на отговори печелят с 4,45/5), Gemini избран по претеглена оценка, асистент само с източници, контролиран пилот за 8 седмици и бизнес казус за 3 години (86,7% ROI в реалистичния сценарий).",
      type: "Курсов проект Implementing AI in Business · SoftUni AI · ноември 2026 · учебен казус ShopTech; числата са допускания.",
      cta: "Виж изпита (PDF)",
    },
    study: implementingAiStudy,
  },
  {
    slug: "ai-brand-identity-studio-visuals",
    date: "2026-09",
    category: "AI/Automation",
    speculative: false,
    cover: { en: "projects/pn-office-after.jpg", bg: "projects/pn-office-after.jpg" },
    metaDescription:
      "AI Design & Media project: PN Digital Services brand identity in Playground AI, an empty office turned into a studio concept in ArchiVinci, and AI short-form video with Revid.ai and OpusClip.",
    en: {
      title: "Brand Identity, Studio Interior Concept & AI Video Production",
      summary:
        "A complete brand look for a digital agency, a photorealistic architectural transformation of an office space and automated short-form video for social media.",
      type: "AI for Images, Video and Audio course project · SoftUni AI · September 2026 · Playground AI · ArchiVinci · Revid.ai · OpusClip",
      cta: "View Project",
    },
    bg: {
      title: "Визуална идентичност, интериорна студио концепция и AI видео продукция",
      summary:
        "Създаване на цялостна бранд визия за дигитална агенция, фотореалистична архитектурна трансформация на офис пространство и автоматизирана видео продукция за социални мрежи.",
      type: "Курсов проект AI for Images, Video and Audio · SoftUni AI · септември 2026 · Playground AI · ArchiVinci · Revid.ai · OpusClip",
      cta: "Виж проекта",
    },
    study: aiBrandMediaStudy,
  },
  {
    slug: "booking-funnel-audit-ai-knowledge-assistant",
    date: "2026-10",
    category: "AI/Automation",
    speculative: false,
    cover: { en: "projects/booking-funnel-en.svg", bg: "projects/booking-funnel-bg.svg" },
    metaDescription:
      "UX Research & AI Systems project: a GA4 booking-funnel drop-off audit (form_start vs form_submit) with NN/g UX guidelines, and a grounded NotebookLM knowledge assistant that cites its sources.",
    en: {
      title: "Booking Funnel Audit & an AI Assistant That Cites Its Sources",
      summary:
        "A method for finding where customers drop off when booking a service online, and a closed AI knowledge base built on verified technical documentation.",
      type: "AI for Education and Self-Education course project · SoftUni AI · October 2026 · OpenAI Deep Research · Google NotebookLM · GA4",
      cta: "View Project",
    },
    bg: {
      title:
        "Одит на онлайн резервационна фуния и AI асистент, който цитира източници без халюцинации",
      summary:
        "Методология за откриване на загуби на клиенти при онлайн записване за услуги и изграждане на затворени AI бази знания по проверена техническа документация.",
      type: "Курсов проект AI for Education and Self-Education · SoftUni AI · октомври 2026 · OpenAI Deep Research · Google NotebookLM · GA4",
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
  {
    slug: "dbt-data-analysis-part-5",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 491140 },
    pdf: file("projects/dbt-data-analysis-part-5.pdf"),
    metaDescription:
      "dbt Bonus: six tasks on a star schema of 491,140 jobs. 69 of the 100 highest salaries are doubtful, and “posted 10 hours ago” can describe a job that is weeks old.",
    en: {
      title:
        "dbt for Data Analysis — 69 of the 100 Highest Salaries Are Doubtful, and “New” Jobs Can Be Weeks Old (Bonus)",
      summary:
        "Six dbt tasks on pay, posting dates and shared metrics, built on the star schema of 491,140 jobs. In two of them the obvious query misleads: most of the top-100 salaries are doubtful, and “posted 10 hours ago” can describe a job that is weeks old.",
      type: "dbt learning portfolio · Bonus tasks from Luke Barousse's course, job postings July 2025 – June 2026 · Not a client project.",
      challenge:
        "Which postings really pay the most, which skills stand behind high pay, when was a job first published, and how can two reports never show different numbers for the same metric?",
      strategy:
        "Mark every doubtful row in the top 100, compare the best-paid tenth of analyst jobs with all salaried analyst jobs, take the earliest estimate of each posting date, read salary changes from the posting history, and define the metrics once in a MetricFlow semantic layer.",
      contribution:
        "Added the reasons for doubt, the best-paid-tenth comparison, the posting-date macro with its tests, the types of salary change, and extended the course's two metrics to ten. The course supplied the data and the base tasks.",
      deliverables: [
        "8-page report on 10 dbt models, 13 data tests and 1 unit test",
        "Highest salaries: only 31 of the top 100 postings have no visible reason for doubt",
        "Skills behind high pay: Python is 1.73× as common among the best-paid tenth, dbt 2.71× and Excel 0.39×",
        "Posting dates: 71.5% of the jobs dated in more than one scrape have estimates over a day apart",
        "Salary history: 8,566 changes in 6,394 jobs, and removing the salary (2,759) is the most frequent one",
        "Semantic layer: 10 metrics, each defined once",
      ],
      evaluation:
        "Only 12% of all jobs state a USD yearly salary, so the pay results describe those jobs. The skill ratios show a link, not a cause. The models are built on request and are not part of the nightly job.",
      evidence:
        "Seven selected results were recalculated in Python from the original files, without dbt, and all seven match Databricks. The PDF links to the code on GitHub.",
      cta: "View Bonus PDF",
    },
    bg: {
      title:
        "dbt за анализ на данни — 69 от 100-те най-високи заплати са съмнителни, а „новите“ обяви може да са на седмици (Бонус)",
      summary:
        "Шест dbt задачи за заплати, дати на публикуване и общи метрики върху звездния модел от 491 140 обяви. При две от тях очевидната заявка подвежда: повечето от 100-те най-високи заплати са съмнителни, а „публикувана преди 10 часа“ може да е обява на няколко седмици.",
      type: "Учебно портфолио по dbt · Бонус задачи от курса на Luke Barousse, обяви от юли 2025 до юни 2026 г. · Не е клиентски проект.",
      challenge:
        "Кои обяви наистина плащат най-много, кои умения стоят зад високите заплати, кога е публикувана една обява за първи път и как два отчета никога да не показват различни числа за една и съща метрика?",
      strategy:
        "Отбелязах всеки съмнителен ред в топ 100, сравних най-добре платената десета от обявите за анализатори с всички такива обяви със заплата, взех най-ранната оценка за датата на публикуване, проследих промените в заплатите от историята на обявите и дефинирах метриките на едно място в семантичен слой с MetricFlow.",
      contribution:
        "Добавих причините за съмнение, сравнението с най-добре платената десета, макроса за датите с тестовете му и видовете промени в заплатите и разширих двете метрики от курса до десет. Курсът предостави данните и основните задачи.",
      deliverables: [
        "Доклад от 8 страници за 10 dbt модела, 13 теста на данните и 1 unit тест",
        "Най-високи заплати: само 31 от първите 100 обяви нямат видима причина за съмнение",
        "Умения зад високите заплати: в най-добре платената десета Python се среща 1,73 пъти по-често, dbt 2,71 пъти, а Excel е с коефициент 0,39",
        "Дати на публикуване: 71,5% от обявите с дата от повече от едно събиране имат оценки с над един ден разлика",
        "История на заплатите: 8 566 промени в 6 394 обяви, като най-честата е премахване на заплатата (2 759)",
        "Семантичен слой: 10 метрики, всяка дефинирана веднъж",
      ],
      evaluation:
        "Само 12% от всички обяви посочват годишна заплата в USD, затова изводите за заплащането важат за тях. Коефициентите при уменията показват връзка, а не причина. Моделите се изграждат при поискване и не са част от нощния процес.",
      evidence:
        "Седем избрани резултата са преизчислени с Python от оригиналните файлове, без dbt, и седемте съвпадат с Databricks. PDF-ът съдържа линкове към кода в GitHub.",
      cta: "Виж PDF — Бонус",
    },
  },
  {
    slug: "dbt-data-analysis-part-4",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 491140 },
    pdf: file("projects/dbt-data-analysis-part-4.pdf"),
    metaDescription:
      "dbt Part 4: a scheduled Databricks job rebuilds and checks a star schema of 491,140 jobs. A final check catches a late posting that passed every dbt test.",
    en: {
      title: "dbt for Data Analysis — A Nightly Pipeline That Checks Itself (Part 4)",
      summary:
        "The Databricks star schema moves to production: a scheduled job loads, builds, tests and checks it in a separate catalog, with no stored password. Three deliberate problems were all stopped, including one that passed every dbt test.",
      type: "dbt learning portfolio · Chapter 4 of Luke Barousse's course, job postings July 2025 – June 2026 · Not a client project.",
      challenge:
        "How can the project keep changing without disturbing the people who use its tables, and what happens on the night the source data goes wrong?",
      strategy:
        "Separate the dev and prod catalogs, define the Databricks job in code, stop the load if a table shrinks, compare five totals with their source after the build, and then break the pipeline on purpose in temporary test catalogs.",
      contribution:
        "Added the job as code, the row guard on incoming data, the final check with a release log, the failure and repair tests, and the comparison of production with development. The course supplied the nightly job design and the data.",
      deliverables: [
        "4-page report on the job, its three tasks and the failure tests",
        "Three of three complete job runs succeeded, in 131 to 188 seconds each",
        "Production and development: 0 differences in the fact table, the skills and the posting history",
        "Three deliberate problems, each stopped by a different task",
        "The gap dbt did not see: a late posting for an older day passed all tests and was caught by the final check",
      ],
      evaluation:
        "The three complete runs were started by hand; the first scheduled run had not happened when the report was written. The course dataset ends on 30 June 2026, so no new postings arrive, and nobody receives a message when a run fails yet.",
      evidence:
        "The PDF shows the job code, the run results and the output of the failed check. Five of five totals match a separate recount from the original files.",
      cta: "View Part 4 PDF",
    },
    bg: {
      title: "dbt за анализ на данни — нощен процес, който сам се проверява (Част 4)",
      summary:
        "Звездният модел в Databricks преминава в продукция: планирана задача зарежда, изгражда, тества и проверява данните в отделен каталог, без запазена парола. Три умишлени проблема бяха спрени, включително един, който мина през всички dbt тестове.",
      type: "Учебно портфолио по dbt · Глава 4 от курса на Luke Barousse, обяви от юли 2025 до юни 2026 г. · Не е клиентски проект.",
      challenge:
        "Как проектът да се променя, без да пречи на хората, които ползват таблиците му, и какво става в нощта, в която изходните данни се объркат?",
      strategy:
        "Разделих каталозите за разработка и продукция, описах задачата в Databricks с код, добавих спиране, ако някоя таблица намалее, и сравнение на пет общи стойности с източника им, а после умишлено счупих процеса във временни тестови каталози.",
      contribution:
        "Добавих задачата като код, защитата на входящите данни, крайната проверка с дневник, тестовете за грешки и поправка и сравнението между продукция и разработка. Курсът предостави идеята за нощната задача и данните.",
      deliverables: [
        "Доклад от 4 страници за задачата, трите ѝ стъпки и тестовете за грешки",
        "Три от три пълни изпълнения са успешни, всяко за 131 до 188 секунди",
        "Продукция и разработка: 0 разлики в таблицата с факти, уменията и историята на обявите",
        "Три умишлени проблема, всеки спрян от различна стъпка",
        "Пропускът, който dbt не видя: закъсняла обява за по-стар ден мина всички тестове и беше хваната от крайната проверка",
      ],
      evaluation:
        "Трите пълни изпълнения са стартирани ръчно; първото планирано още не се беше състояло при писането на доклада. Данните от курса свършват на 30 юни 2026 г., затова не идват нови обяви, и все още никой не получава съобщение при неуспех.",
      evidence:
        "PDF-ът показва кода на задачата, резултатите от изпълненията и изхода от неуспешната проверка. Пет от пет общи стойности съвпадат с отделно преизчисление от оригиналните файлове.",
      cta: "Виж PDF — Част 4",
    },
  },
  {
    slug: "dbt-data-analysis-part-3",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 843097 },
    pdf: file("projects/dbt-data-analysis-part-3.pdf"),
    metaDescription:
      "dbt Part 3: a tested star schema of 491,140 jobs on Databricks, with salary parsing, posting history and incremental loading. SQL is in 42.5% of analyst jobs.",
    en: {
      title: "dbt for Data Analysis — A Tested Job-Market Star Schema on Databricks (Part 3)",
      summary:
        "The project moves to Databricks as a star schema of 491,140 jobs linked to companies and skills. Salary texts become numbers, edited postings keep their history and new days load without a full reload. An added test found that the course's salary code read ₹2B as 2.",
      type: "dbt learning portfolio · Chapter 3 of Luke Barousse's course, job postings July 2025 – June 2026 · Not a client project.",
      challenge:
        "Which skills do employers ask for and pay for, and can an analyst join these tables without losing or duplicating jobs?",
      strategy:
        "Build staging, intermediate and mart layers, parse salaries with one macro, protect the star with data and unit tests, keep edited postings in a snapshot, and load only new days with an incremental model compared against a full reload.",
      contribution:
        "Fixed the salary macro for billions and trillions, extended the tests, made the incremental load re-read the last day, and recounted the totals independently. The course supplied the raw data, the model design and the skill list.",
      deliverables: [
        "8-page report on 7 stored models, 1 seed, 1 snapshot and 30 tests with 0 failures",
        "Star schema: 491,140 jobs, 65,970 companies, 1,422 skills and 3,304,574 job-skill links",
        "Posting history: 10,187 jobs (2.1%) were edited after they were first seen",
        "Incremental loading: 0 differences from a full reload",
        "Demand in Data Analyst jobs: SQL 42.5%, Excel 32.2%, Python 27.5% and Power BI 27.4%",
      ],
      evaluation:
        "The data shows what one scraper found for three job titles, not the whole labour market. Only 10.9% of Data Analyst jobs state a USD yearly salary, and a higher median next to a skill does not prove that the skill raises pay.",
      evidence:
        "Five of five totals match a recount from the original files made without dbt. The PDF includes the macro code, the test list, the course-versus-own-work table and the limits.",
      cta: "View Part 3 PDF",
    },
    bg: {
      title:
        "dbt за анализ на данни — тестван звезден модел на пазара на труда в Databricks (Част 3)",
      summary:
        "Проектът преминава в Databricks като звезден модел от 491 140 обяви, свързани с компании и умения. Текстовете за заплати стават числа, редактираните обяви пазят историята си, а новите дни се добавят без пълно презареждане. Добавен от мен тест откри, че кодът от курса чете ₹2B като 2.",
      type: "Учебно портфолио по dbt · Глава 3 от курса на Luke Barousse, обяви от юли 2025 до юни 2026 г. · Не е клиентски проект.",
      challenge:
        "Кои умения търсят и заплащат работодателите и може ли анализатор да свърже тези таблици, без да загуби или дублира обяви?",
      strategy:
        "Изградих слоеве staging, intermediate и marts, извлякох заплатите с един макрос, защитих модела с тестове на данните и unit тест, запазих редактираните обяви в snapshot и зареждах само новите дни с инкрементален модел, сравнен с пълно презареждане.",
      contribution:
        "Поправих макроса за заплати при милиарди и трилиони, разширих тестовете, направих инкременталното зареждане да препрочита последния ден и преизчислих независимо общите стойности. Курсът предостави суровите данни, дизайна на модела и списъка с умения.",
      deliverables: [
        "Доклад от 8 страници за 7 записани модела, 1 seed, 1 snapshot и 30 теста с 0 грешки",
        "Звезден модел: 491 140 обяви, 65 970 компании, 1 422 умения и 3 304 574 връзки между обяви и умения",
        "История на обявите: 10 187 (2,1%) са редактирани, след като са видени за първи път",
        "Инкрементално зареждане: 0 разлики спрямо пълно презареждане",
        "Търсене при Data Analyst: SQL 42,5%, Excel 32,2%, Python 27,5% и Power BI 27,4%",
      ],
      evaluation:
        "Данните показват какво е намерил един скрейпър за три длъжности, а не целия пазар на труда. Само 10,9% от обявите за Data Analyst посочват годишна заплата в USD, а по-високата медиана при дадено умение не доказва, че то вдига заплатата.",
      evidence:
        "Пет от пет общи стойности съвпадат с преизчисление от оригиналните файлове без dbt. PDF-ът включва кода на макроса, списъка с тестове, таблица кое е от курса и кое е мое и ограниченията.",
      cta: "Виж PDF — Част 3",
    },
  },
  {
    slug: "dbt-data-analysis-part-2",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 691950 },
    pdf: file("projects/dbt-data-analysis-part-2.pdf"),
    metaDescription:
      "dbt Part 2: GitHub Actions rebuilds, tests and publishes a job-postings warehouse only if every check passes. Anyone with DuckDB can query it from a public link.",
    en: {
      title: "dbt for Data Analysis — From My Laptop to an Automated Release (Part 2)",
      summary:
        "A GitHub Actions workflow rebuilds the warehouse from the raw files, tests it, and publishes the database and its documentation only if every check passes. The first production build passed all 12 tests, yet its largest model could not be read outside the project folder.",
      type: "dbt learning portfolio · Chapter 2 of Luke Barousse's course, job postings July 2025 – June 2026 · Not a client project.",
      challenge:
        "Who runs the pipeline when nobody is at the computer, and how does a colleague use the result without installing the project?",
      strategy:
        "Give the automated run its own production target, choose table or view from that target, recount the results before publishing, keep publishing in separate jobs with limited permissions, and prove the gate with 500 bad rows.",
      contribution:
        "Added the environment-aware model, the recount before publishing, pull-request builds that never publish, and the clean-clone failure test. The course supplied the overall workflow and the data.",
      deliverables: [
        "6-page report on the workflow, the failure test and the published database",
        "Live database: anyone with DuckDB can query all five models from a public link",
        "The fix: a view that worked only on the build machine becomes a table in production, 691,950 rows readable anywhere",
        "Failure test: 500 rows with an unknown role stop the run before the publishing step",
        "Documentation site rebuilt and published by the same run",
      ],
      evaluation:
        "Only the push trigger had run when the report was written, and the failure test ran in a local copy, not on GitHub. The tests look for broken rules, not unusual volumes. The dataset is a fixed release, so weekly runs bring no new postings.",
      evidence:
        "All five published models match an independent recount from the raw files. The PDF links to the code, the run history, the documentation site and the database file.",
      cta: "View Part 2 PDF",
    },
    bg: {
      title: "dbt за анализ на данни — от моя лаптоп до автоматично публикуване (Част 2)",
      summary:
        "Процес в GitHub Actions изгражда базата наново от суровите файлове, тества я и публикува базата и документацията ѝ само ако всички проверки минат. Първото продукционно изграждане мина всичките 12 теста, но най-големият му модел не можеше да се прочете извън папката на проекта.",
      type: "Учебно портфолио по dbt · Глава 2 от курса на Luke Barousse, обяви от юли 2025 до юни 2026 г. · Не е клиентски проект.",
      challenge:
        "Кой пуска процеса, когато няма никого пред компютъра, и как колега да ползва резултата, без да инсталира проекта?",
      strategy:
        "Дадох на автоматичното изпълнение отделна продукционна среда, според която моделът става таблица или изглед, добавих преизчисление преди публикуване, отделих публикуването в самостоятелни задачи с ограничени права и проверих защитата с 500 грешни реда.",
      contribution:
        "Добавих модела, който се съобразява със средата, преизчислението преди публикуване, проверките при pull request без публикуване и теста за грешки в чисто копие. Курсът предостави общия процес и данните.",
      deliverables: [
        "Доклад от 6 страници за процеса, теста за грешки и публикуваната база",
        "База онлайн: всеки с DuckDB може да прави заявки към петте модела от публичен линк",
        "Поправката: изглед, който работеше само на машината за изграждане, става таблица в продукция с 691 950 реда, четими отвсякъде",
        "Тест за грешки: 500 реда с непозната длъжност спират изпълнението преди публикуването",
        "Сайт с документация, който се обновява от същото изпълнение",
      ],
      evaluation:
        "При писането на доклада процесът беше пускан само при push, а тестът за грешки е направен в локално копие, не в GitHub. Тестовете търсят нарушени правила, а не необичаен обем. Данните са фиксирани, затова седмичните изпълнения не носят нови обяви.",
      evidence:
        "Петте публикувани модела съвпадат с независимо преизчисление от суровите файлове. PDF-ът съдържа линкове към кода, историята на изпълненията, документацията и файла с базата.",
      cta: "Виж PDF — Част 2",
    },
  },
  {
    slug: "dbt-data-analysis-part-1",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 843097 },
    pdf: file("projects/dbt-data-analysis-part-1.pdf"),
    metaDescription:
      "dbt Part 1: 843,097 raw rows become a tested, documented pipeline on DuckDB. An apparent 52% fall in job postings turns out to be a data-collection effect.",
    en: {
      title: "dbt for Data Analysis — From SQL Scripts to a Tested Pipeline (Part 1)",
      summary:
        "A dbt project on DuckDB that turns 843,097 raw scraper rows into documented, tested tables. Monthly postings appear to fall 52.0% in a year, but counting each job once in the 64 stable locations shows a 0.4% rise.",
      type: "dbt learning portfolio · Part 1 of Luke Barousse's course, job postings July 2025 – June 2026 · Not a client project.",
      challenge:
        "How can an analyst trust the tables behind a report, and does a change in the numbers come from the market or from the way the data was collected?",
      strategy:
        "Pin the environment with uv, build models that depend on each other through ref() and source(), document every column, choose view or table from measurements, test the data, and compare like with like before reading a trend.",
      contribution:
        "Added the monthly_coverage model and the like-for-like analysis, seven more data tests, safer null and join handling, and an independent validation script. The course supplied the dataset, the project design and the core models.",
      deliverables: [
        "11-page report on 5 models and 12 tests with 0 failures",
        "Cleaning: 151,147 error rows (17.9%) removed, leaving 691,950 postings and 491,140 unique jobs",
        "The false decline: −52.0% in scraped postings, −12.8% in unique jobs, +0.4% in the 64 locations with results every month",
        "View or table: the table answers about twice as fast, but takes 34 MB more",
        "Proof that the tests work: a deliberate failure stops all four final tables from being built",
      ],
      evaluation:
        "The data comes from one scraper and three search terms, so it is a sample of the market, not a census. 6,255 postings have no ID and are left out of the unique-job counts. Salary is not analysed in this part.",
      evidence:
        "Every model matches an independent recount from the raw files made without dbt. The PDF includes the code, the terminal output, the methodology and the limitations.",
      cta: "View Part 1 PDF",
    },
    bg: {
      title: "dbt за анализ на данни — от SQL скриптове до тестван процес (Част 1)",
      summary:
        "dbt проект върху DuckDB, който превръща 843 097 сурови реда в документирани и тествани таблици. Месечните обяви изглежда падат с 52,0% за година, но ако всяка обява се брои веднъж в 64-те постоянни локации, има ръст от 0,4%.",
      type: "Учебно портфолио по dbt · Част 1 от курса на Luke Barousse, обяви от юли 2025 до юни 2026 г. · Не е клиентски проект.",
      challenge:
        "Как анализатор да има доверие на таблиците зад един отчет и дали промяната в числата идва от пазара, или от начина, по който са събрани данните?",
      strategy:
        "Фиксирах средата с uv, изградих модели, свързани чрез ref() и source(), документирах всяка колона, избрах изглед или таблица според измервания, тествах данните и сравних съпоставими локации, преди да тълкувам тенденцията.",
      contribution:
        "Добавих модела monthly_coverage и анализа при съпоставими условия, още седем теста, по-сигурна обработка на празни стойности и връзки и независим скрипт за проверка. Курсът предостави данните, дизайна на проекта и основните модели.",
      deliverables: [
        "Доклад от 11 страници за 5 модела и 12 теста с 0 грешки",
        "Почистване: премахнати 151 147 реда с грешки (17,9%), остават 691 950 записа и 491 140 уникални обяви",
        "Привидният спад: −52,0% при събраните записи, −12,8% при уникалните обяви и +0,4% в 64-те локации с резултати всеки месец",
        "Изглед или таблица: таблицата отговаря около два пъти по-бързо, но заема 34 MB повече",
        "Доказателство, че тестовете работят: умишлена грешка спира изграждането на четирите крайни таблици",
      ],
      evaluation:
        "Данните идват от един скрейпър и три търсения, затова са извадка от пазара, а не пълно преброяване. 6 255 записа нямат ID и не влизат в броя уникални обяви. Заплатите не се анализират в тази част.",
      evidence:
        "Всеки модел съвпада с независимо преизчисление от суровите файлове без dbt. PDF-ът включва кода, изхода от терминала, методологията и ограниченията.",
      cta: "Виж PDF — Част 1",
    },
  },
  {
    slug: "power-bi-data-analysis-part-6",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 478895 },
    pdf: file("projects/power-bi-data-analysis-part-6.pdf"),
    metaDescription:
      "Power BI Part 6: a one-page dashboard audited from its DAX to its screen against 478,895 job postings. Finds hourly pay stored without cents, a hidden lowest-paid title and top salaries that rest on one posting.",
    en: {
      title: "Power BI Data Analysis — Project 2: Data Jobs Dashboard 2.0 (Part 6)",
      summary:
        "An audit of a one-page dashboard, from its DAX to its screen, checked against 478,895 postings in pandas. The KPIs match the model, but the model stores hourly pay without cents, the lowest-paid title is hidden below the scroll line, and the top drilled salaries rest on single postings.",
      type: "Power BI learning portfolio · Course dashboard, 2024 job-postings extract · Audit is my own work · Not a client project.",
      challenge:
        "The second capstone project promises a better model and more advanced DAX. Which formulas really drive the page, do its figures match the source data, and what does it leave out of view?",
      strategy:
        "Read the measures, field parameters, relationships, M code and stored tables from the DataModel with the open-source pbixray library, measure the bars on the dashboard images in pixels, and recompute every figure in pandas from the star schema CSVs.",
      contribution:
        "Carried out the whole audit: recovering the DAX, reconciling the screen with the data, the chart and the recommended fixes. The course supplied the dashboard, the data and the images.",
      deliverables: [
        "6-page report with the live dashboard images, the DAX of all six measures in use and both field parameters",
        "Hourly pay: all 10,076 rates are stored as whole dollars, so Data Analyst shows $32 instead of $32.50",
        "Hidden bar: the salary chart shows nine of ten titles; the one out of sight is Data Analyst, the lowest at $90,000",
        "Skills by role: for Data Analyst, SQL (46.5%) leads, then Excel (33.4%) and Python (31.5%); across all postings Python is first",
        "Drill-down: eight of the nine top Data Analyst salaries on screen come from a single posting each",
        "Six recommended fixes to the .pbix file",
      ],
      evaluation:
        "The images show two filter states only: unfiltered and Data Analyst. The cause of the hourly rounding is not recorded in the file, and the effect of a refresh was not tested. Only 4.2% of postings carry a yearly salary.",
      evidence:
        "The PDF places the dashboard images beside the recomputed figures, quotes the DAX, and closes with methodology, limitations and recommended fixes.",
      cta: "View Part 6 PDF",
    },
    bg: {
      title: "Power BI анализ на данни — Проект 2: Data Jobs Dashboard 2.0 (Част 6)",
      summary:
        "Одит на табло от една страница, от DAX кода до екрана, проверен спрямо 478 895 обяви в pandas. Показателите съвпадат с модела, но моделът пази часовите ставки без центовете, най-нископлатената длъжност остава скрита под лентата за превъртане, а най-високите заплати при детайлния изглед идват от единични обяви.",
      type: "Учебно портфолио по Power BI · Табло от курса, извадка от обяви за 2024 г. · Одитът е моя работа · Не е клиентски проект.",
      challenge:
        "Вторият финален проект обещава по-добър модел и по-сложен DAX. Кои формули наистина движат страницата, съвпадат ли числата с изходните данни и какво остава извън погледа?",
      strategy:
        "Прочетох мерките, параметрите за полета, връзките, M кода и записаните таблици от DataModel с библиотеката с отворен код pbixray, измерих лентите в изображенията на таблото в пиксели и преизчислих всяко число в pandas от CSV файловете на звездния модел.",
      contribution:
        "Направих целия одит: извличането на DAX кода, сверяването на екрана с данните, диаграмата и препоръчаните поправки. Курсът предостави таблото, данните и изображенията.",
      deliverables: [
        "Доклад от 6 страници с изображения от живото табло, DAX кода на шестте използвани мерки и двата параметъра за полета",
        "Часови ставки: всичките 10 076 са записани като цели долари, затова Data Analyst показва $32 вместо $32,50",
        "Скрита лента: диаграмата със заплати показва девет от десет длъжности; извън погледа остава Data Analyst, най-ниската с $90 000",
        "Умения по длъжност: при Data Analyst води SQL (46,5%), следват Excel (33,4%) и Python (31,5%); при всички обяви първи е Python",
        "Детайлен изглед: осем от деветте най-високи заплати за Data Analyst на екрана идват от по една обява",
        "Шест препоръчани поправки на .pbix файла",
      ],
      evaluation:
        "Изображенията показват само две състояния на филтрите: без филтър и за Data Analyst. Причината за закръглянето на часовите ставки не е записана във файла, а ефектът от опресняване не е тестван. Само 4,2% от обявите имат годишна заплата.",
      evidence:
        "PDF-ът поставя изображенията на таблото до преизчислените числа, цитира DAX кода и завършва с методология, ограничения и препоръчани поправки.",
      cta: "Виж PDF — Част 6",
    },
  },
  {
    slug: "power-bi-data-analysis-part-5",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 478895 },
    pdf: file("projects/power-bi-data-analysis-part-5.pdf"),
    metaDescription:
      "Power BI Part 5: a published two-page dashboard audited three ways: file, screen and 478,895 job postings in pandas. The numbers match, but the “Job Rating” is salary in disguise and platforms are listed twice.",
    en: {
      title: "Power BI Data Analysis — Project 1: The Data Jobs Dashboard (Part 5)",
      summary:
        "An audit of a published two-page dashboard, checked against its data model, recordings of the live screen and 478,895 postings in pandas. The figures match, but the star rating is median salary in disguise, platforms appear twice and the published page differs from the file.",
      type: "Power BI learning portfolio · Course dashboard, 2024 job-postings extract · Audit is my own work · Not a client project.",
      challenge:
        "A published dashboard can show correct numbers and still mislead. Does the screen match the source data, what does the “Avg. Job Rating” card measure, and how are the two pages really connected?",
      strategy:
        "Read the DAX, M code and stored table from the DataModel with the open-source pbixray library, parse the Report/Layout JSON for filters, buttons and bookmarks, read the figures visible in the course's screen recordings, and recompute them in pandas.",
      contribution:
        "Carried out the whole audit: recovering the DAX, reconciling the screen with the data, the charts and the recommended fixes. The course supplied the dashboard, the data and the recordings.",
      deliverables: [
        "6-page report covering both dashboard pages, with frames from the live dashboard, the DAX and charts",
        "Reconciliation: all 30 values in the Job Stats table and every Data Analyst figure checked on page 2 match pandas",
        "“Avg. Job Rating”: a DAX measure that turns median salary into stars, so Data Analyst ($90,000) gets zero of five",
        "Duplicate platforms: the “via ” prefix disappears from the source between July and October 2024, so LinkedIn's top bar misses 14.8% of its Data Analyst postings",
        "File vs. published page: a saved filter would show Full-time at 87.8%, while the live page shows 78%",
        "Six recommended fixes to the .pbix file",
      ],
      evaluation:
        "The recordings show two filter states only: page 1 unfiltered and page 2 for Data Analyst. They capture one moment, not the current live report. Only 4.2% of postings carry a yearly salary and 2.1% an hourly rate.",
      evidence:
        "The PDF places the dashboard frames beside the recomputed figures, quotes the DAX measure, and closes with methodology, limitations and recommended fixes.",
      cta: "View Part 5 PDF",
    },
    bg: {
      title: "Power BI анализ на данни — Проект 1: таблото Data Jobs Dashboard (Част 5)",
      summary:
        "Одит на публикувано табло от две страници, проверено спрямо модела на данните, записи на живия екран и 478 895 обяви в pandas. Числата съвпадат, но рейтингът със звезди всъщност е медианната заплата, платформите се появяват по два пъти, а публикуваната страница се различава от файла.",
      type: "Учебно портфолио по Power BI · Табло от курса, извадка от обяви за 2024 г. · Одитът е моя работа · Не е клиентски проект.",
      challenge:
        "Публикувано табло може да показва верни числа и пак да подвежда. Съвпада ли екранът с изходните данни, какво измерва картата „Avg. Job Rating“ и как наистина са свързани двете страници?",
      strategy:
        "Прочетох DAX и M кода и записаната таблица от DataModel с библиотеката с отворен код pbixray, извлякох филтрите, бутоните и отметките от Report/Layout JSON, разчетох числата от екранните записи на курса и ги преизчислих в pandas.",
      contribution:
        "Направих целия одит: извличането на DAX кода, сверяването на екрана с данните, диаграмите и препоръчаните поправки. Курсът предостави таблото, данните и записите.",
      deliverables: [
        "Доклад от 6 страници за двете страници на таблото с кадри от живото табло, DAX кода и диаграми",
        "Сверяване: всичките 30 стойности в таблицата Job Stats и всяко проверено число за Data Analyst на страница 2 съвпадат с pandas",
        "„Avg. Job Rating“: DAX мярка, която превръща медианната заплата в звезди, затова Data Analyst ($90 000) получава нула от пет",
        "Дублирани платформи: префиксът „via “ изчезва от данните между юли и октомври 2024 г. и водещата лента на LinkedIn пропуска 14,8% от обявите му за Data Analyst",
        "Файл и публикувана страница: запазен филтър би показал Full-time с 87,8%, а живата страница показва 78%",
        "Шест препоръчани поправки на .pbix файла",
      ],
      evaluation:
        "Записите показват само две състояния на филтрите: страница 1 без филтър и страница 2 за Data Analyst. Те улавят един момент, а не текущото състояние на живия отчет. Само 4,2% от обявите имат годишна заплата и 2,1% — часова ставка.",
      evidence:
        "PDF-ът поставя кадрите от таблото до преизчислените числа, цитира DAX мярката и завършва с методология, ограничения и препоръчани поправки.",
      cta: "Виж PDF — Част 5",
    },
  },
  {
    slug: "power-bi-data-analysis-part-4",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 478895 },
    pdf: file("projects/power-bi-data-analysis-part-4.pdf"),
    metaDescription:
      "Power BI Part 4: the DAX of three .pbix files, recovered and tested against 478,895 job postings in pandas. Finds a US pay ranking flip caused by one employer and a what-if slider that stops at 49%.",
    en: {
      title: "Power BI Data Analysis — DAX: Measures, Calculated Columns and Parameters (Part 4)",
      summary:
        "An audit of three DAX files down to their formulas, checked against 478,895 postings in pandas. It finds a US pay ranking flip that comes from one employer's repeated ads, a skills-to-pay link that nearly vanishes within a role, and a what-if slider that never reaches its 50% limit.",
      type: "Power BI learning portfolio · Three course .pbix files, 2024 job-postings extract · Audit is my own work · Not a client project.",
      challenge:
        "A measure can be correct and still mislead. What do these measures, calculated columns and parameters really compute, and do the conclusions they suggest hold up in the data?",
      strategy:
        "Read the DAX, relationships and stored tables from each file's DataModel with the open-source pbixray library, reproduce the results in pandas, match them to the source CSVs, and test the headline medians for a single dominant source.",
      contribution:
        "Carried out the whole audit: recovering the DAX, the pandas recomputation, the charts and the recommended fixes. The course supplied the .pbix and data files.",
      deliverables: [
        "6-page report covering three .pbix files, with DAX excerpts and charts",
        "US pay: Machine Learning Engineer overtakes Senior Data Scientist by $31,388, but 68 of its 229 US salaries come from one recruiter; without them it falls behind",
        "Skills vs. pay: the rank correlation is 0.79 across ten job titles but only 0.18 across individual postings",
        "Parameters: the deduction-rate series stores 50 values and stops at 49% because of accumulated rounding",
        "Blended salary: the safer COALESCE column is built in 4.1, then dropped in favour of one that joins numbers as text",
        "Five recommended fixes to the .pbix files",
      ],
      evaluation:
        "A file-level audit without Power BI Desktop, so the live rendering was not observed and the DAX results were reproduced in pandas. Only 4.2% of postings carry a yearly salary, and Cloud Engineer has just 13 in the US.",
      evidence:
        "The PDF quotes the DAX from the files, shows the recomputed figures beside it, and closes with methodology, limitations and recommended fixes. Charts are drawn from the pandas results, not screenshots.",
      cta: "View Part 4 PDF",
    },
    bg: {
      title: "Power BI анализ на данни — DAX: мерки, изчислени колони и параметри (Част 4)",
      summary:
        "Одит на три DAX файла до самите формули, проверен спрямо 478 895 обяви в pandas. Открити са размяна в класацията по заплащане в САЩ, която идва от повтарящите се обяви на един работодател, връзка между умения и заплата, която почти изчезва в рамките на една длъжност, и what-if плъзгач, който никога не стига до 50%.",
      type: "Учебно портфолио по Power BI · Три .pbix файла от курса, извадка от обяви за 2024 г. · Одитът е моя работа · Не е клиентски проект.",
      challenge:
        "Една мярка може да е вярна и пак да подвежда. Какво наистина изчисляват тези мерки, изчислени колони и параметри и издържат ли изводите от тях на проверка в данните?",
      strategy:
        "Прочетох DAX кода, връзките и записаните таблици от DataModel на всеки файл с библиотеката с отворен код pbixray, възпроизведох резултатите в pandas, сверих ги с изходните CSV файлове и проверих дали зад водещите медиани не стои един-единствен източник.",
      contribution:
        "Направих целия одит: извличането на DAX кода, преизчисленията в pandas, диаграмите и препоръчаните поправки. Курсът предостави .pbix файловете и данните.",
      deliverables: [
        "Доклад от 6 страници за три .pbix файла с откъси от DAX кода и диаграми",
        "Заплащане в САЩ: Machine Learning Engineer изпреварва Senior Data Scientist с $31 388, но 68 от 229-те заплати в САЩ са от една агенция за подбор; без тях длъжността остава назад",
        "Умения и заплата: ранговата корелация е 0,79 между десетте длъжности, но само 0,18 между отделните обяви",
        "Параметри: серията за процента удръжки съдържа 50 стойности и спира на 49% заради натрупана грешка от закръгляне",
        "Обединена заплата: по-сигурната колона с COALESCE е създадена в 4.1, но след това отпада за сметка на колона, която слепва числата като текст",
        "Пет препоръчани поправки на .pbix файловете",
      ],
      evaluation:
        "Одит на ниво файл без Power BI Desktop, затова живото изобразяване не е наблюдавано, а резултатите от DAX са възпроизведени в pandas. Само 4,2% от обявите имат годишна заплата, а за Cloud Engineer в САЩ те са едва 13.",
      evidence:
        "PDF-ът цитира DAX кода от файловете, показва до него преизчислените числа и завършва с методология, ограничения и препоръчани поправки. Диаграмите са начертани от резултатите в pandas, не са екранни снимки.",
      cta: "Виж PDF — Част 4",
    },
  },
  {
    slug: "power-bi-data-analysis-part-3",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 478895 },
    pdf: file("projects/power-bi-data-analysis-part-3.pdf"),
    metaDescription:
      "Power BI Part 3: the Power Query M code of eight .pbix files, recovered and tested against 478,895 job postings in pandas. Finds silently rounded pay, double-counted skills and a $200/hour spike caused by one employer.",
    en: {
      title: "Power BI Data Analysis — Power Query: Connect, Shape, Append and Merge (Part 3)",
      summary:
        "An audit of eight Power Query files down to their M code, checked against 478,895 postings in pandas. It finds an append step that rounds 1,131 hourly rates, skills counted twice after a merge, and a $200/hour pay spike that comes from one employer's repeated ads.",
      type: "Power BI learning portfolio · Eight course .pbix files, 2024 job-postings extract · Audit is my own work · Not a client project.",
      challenge:
        "Power Query steps run out of sight. Do the connect, shape, merge and append steps in these files really preserve the data, and do the file's own cross-checks agree?",
      strategy:
        "Read the M code, relationships and stored tables from each file's DataModel with the open-source pbixray library, recompute every figure in pandas from the CSV and Excel sources, and compare the two.",
      contribution:
        "Carried out the whole audit: recovering the M code, the pandas recomputation, the star-schema diagram and charts, and the recommended fixes. The course supplied the .pbix and data files.",
      deliverables: [
        "9-page report covering eight .pbix files, with M code excerpts, a star-schema diagram and charts",
        "Append: all 478,895 rows survive, but three of twelve months type hourly pay as a whole number, so 1,131 of 10,076 rates lose their cents",
        "Merge: SAS, MongoDB, Ruby and Firebase each hold two skill IDs, so the merged tables count them twice; 14.4% of postings list no skills",
        "Split: separating combined schedule types lifts Part-time from 4,196 to 20,148 postings",
        "Pay: 103 of the 104 postings at exactly $200/hour are one employer's “$400,000/year” campaign",
        "Five recommended fixes to the .pbix files",
      ],
      evaluation:
        "A file-level audit without Power BI Desktop, so the live rendering was not observed. The BigQuery page could not be verified because the file stores none of its rows. Only 4.2% of postings carry a yearly salary and 2.1% an hourly rate.",
      evidence:
        "The PDF quotes the M code from the files, shows the recomputed figures beside it, and closes with methodology, limitations and recommended fixes. Charts are drawn from the pandas results, not screenshots.",
      cta: "View Part 3 PDF",
    },
    bg: {
      title: "Power BI анализ на данни — Power Query: свързване, оформяне, Append и Merge (Част 3)",
      summary:
        "Одит на осем Power Query файла до самия M код, проверен спрямо 478 895 обяви в pandas. Открити са Append стъпка, която закръгля 1 131 часови ставки, умения, броени двойно след Merge, и пик от $200 на час, който идва от повтарящите се обяви на един работодател.",
      type: "Учебно портфолио по Power BI · Осем .pbix файла от курса, извадка от обяви за 2024 г. · Одитът е моя работа · Не е клиентски проект.",
      challenge:
        "Стъпките в Power Query остават скрити. Запазват ли наистина данните при свързване, оформяне, Merge и Append и съвпадат ли собствените проверки във файла?",
      strategy:
        "Прочетох M кода, връзките и записаните таблици от DataModel на всеки файл с библиотеката с отворен код pbixray, преизчислих всяко число в pandas от CSV и Excel източниците и сравних двете.",
      contribution:
        "Направих целия одит: извличането на M кода, преизчисленията в pandas, схемата на звездния модел, диаграмите и препоръчаните поправки. Курсът предостави .pbix файловете и данните.",
      deliverables: [
        "Доклад от 9 страници за осем .pbix файла с откъси от M кода, схема на звездния модел и диаграми",
        "Append: всичките 478 895 реда са запазени, но в три от дванадесетте месеца часовата ставка е зададена като цяло число и 1 131 от 10 076 ставки губят центовете си",
        "Merge: SAS, MongoDB, Ruby и Firebase имат по два идентификатора и обединените таблици ги броят двойно; 14,4% от обявите не посочват умения",
        "Разделяне: след разделянето на комбинираните типове заетост Part-time нараства от 4 196 на 20 148 обяви",
        "Заплащане: 103 от 104-те обяви с точно $200 на час са една кампания „$400,000/year“ на един работодател",
        "Пет препоръчани поправки на .pbix файловете",
      ],
      evaluation:
        "Одит на ниво файл без Power BI Desktop, затова живото изобразяване не е наблюдавано. Страницата с BigQuery не може да бъде проверена, защото файлът не съдържа нейните редове. Само 4,2% от обявите имат годишна заплата и 2,1% — часова ставка.",
      evidence:
        "PDF-ът цитира M кода от файловете, показва до него преизчислените числа и завършва с методология, ограничения и препоръчани поправки. Диаграмите са начертани от резултатите в pandas, не са екранни снимки.",
      cta: "Виж PDF — Част 3",
    },
  },
  {
    slug: "power-bi-data-analysis-part-2",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 478895 },
    pdf: file("projects/power-bi-data-analysis-part-2.pdf"),
    metaDescription:
      "Power BI Part 2: an independent file-level audit of a 12-page Power BI chart gallery (124 visuals), checked against its 478,895-row 2024 source dataset in pandas. Finds the Sudan artefact, mislabelled fields and a KPI that can never miss.",
    en: {
      title: "Power BI Data Analysis — A Tour of Power BI's Visuals (Part 2)",
      summary:
        "An independent audit of a 12-page Power BI chart gallery: the .pbix was unpacked and its 124 visuals checked against all 478,895 source rows in pandas. It finds a Sudan spike that is mostly US jobs, a “Job Count” that counts salaries, a KPI that can never miss its goal and a saved filter hiding four job titles.",
      type: "Power BI learning portfolio · Course .pbix file, 2024 job-postings extract · Audit is my own work · Not a client project.",
      challenge:
        "A chart gallery looks right, but does each visual say what the data says? Which chart type suits which question, and where do bindings, titles and saved filters mislead?",
      strategy:
        "Unpack 2_Visualizations.pbix and parse its Report/Layout JSON for every page, visual, field binding, title and saved filter; recompute every figure from all 478,895 rows of job_postings_flat.csv in pandas; compare the two and record each mismatch.",
      contribution:
        "Carried out the whole audit: the file parsing, the pandas recomputation, the charts drawn from those results and the recommended fixes. The course supplied the .pbix and the CSV files.",
      deliverables: [
        "13-page report covering all 12 report pages and 124 visual containers, one task per page type",
        "Sudan artefact: 10,688 postings tagged Sudan, but 68.9% list a US job location and only 36 name Sudan",
        "Thin, US-heavy pay data: yearly pay on 4.2% of rows and hourly on 2.1%; the US is 29.3% of postings but 86.1% of hourly-pay rows",
        "Mislabelled fields: “Country1” is search_location, the multi-row card's “Job Count” counts salaries (20,335 vs. 478,895 postings), and “Job Rating” is median salary restated as stars",
        "Configuration issues: a KPI whose goal equals its indicator, a scatter with no Y field, a “Relative Date” slicer saved as a fixed range, and a waterfall still titled “Column Chart” hidden behind another",
        "Saved filters that change the answer: the Column & Bar page keeps 6 of 10 titles (85.0% of rows); the treemap lifts Full-time from 82.1% to 90.4%",
      ],
      evaluation:
        "A file-level audit without Power BI Desktop: bindings and filters come from the file and numbers are the dataset's own answer, but the live rendering was not observed. This is 2024 data, so its figures are not interchangeable with the Excel series' 2023 snapshot.",
      evidence:
        "The PDF documents each page's bindings, the recomputed figures and charts drawn from the pandas results (not screenshots), plus a closing page with methodology, limitations and recommended fixes to the .pbix.",
      cta: "View Part 2 PDF",
    },
    bg: {
      title: "Power BI анализ на данни — обиколка на визуализациите в Power BI (Част 2)",
      summary:
        "Независим одит на галерия от диаграми в Power BI с 12 страници: .pbix файлът е разопакован, а 124-те визуализации са проверени спрямо всички 478 895 реда в pandas. Открити са пик „Sudan“, който всъщност е предимно обяви в САЩ, „Job Count“, който брои заплати, KPI, който не може да не изпълни целта си, и запазен филтър, който скрива четири длъжности.",
      type: "Учебно портфолио по Power BI · .pbix файл от курса, извадка от обяви за 2024 г. · Одитът е моя работа · Не е клиентски проект.",
      challenge:
        "Галерията с диаграми изглежда наред, но казва ли всяка визуализация това, което казват данните? Кой тип диаграма за кой въпрос е подходящ и къде връзките, заглавията и запазените филтри подвеждат?",
      strategy:
        "Разопаковах 2_Visualizations.pbix и прочетох Report/Layout JSON за всяка страница, визуализация, поле, заглавие и запазен филтър; преизчислих всяко число от всички 478 895 реда на job_postings_flat.csv в pandas; сравних двете и записах всяко разминаване.",
      contribution:
        "Направих целия одит: разчитането на файла, преизчисленията в pandas, диаграмите от тези резултати и препоръчаните поправки. Курсът предостави .pbix файла и CSV файловете.",
      deliverables: [
        "Доклад от 13 страници за всичките 12 страници на отчета и 124 визуализации, по една задача за всеки тип страница",
        "Аномалията „Sudan“: 10 688 обяви са с „Sudan“, но 68,9% са с локация в САЩ и само 36 посочват Судан",
        "Малко данни за заплати, предимно от САЩ: годишна заплата при 4,2% от редовете и часова при 2,1%; САЩ са 29,3% от обявите, но 86,1% от редовете с часова ставка",
        "Грешно именувани полета: „Country1“ е search_location, „Job Count“ в multi-row картата брои заплати (20 335 срещу 478 895 обяви), а „Job Rating“ е медианната заплата, превърната в звезди",
        "Грешки в настройките: KPI с цел, равна на показателя, scatter без поле по Y, слайсър „Relative Date“, запазен като фиксиран период, и waterfall със заглавие „Column Chart“, скрит зад друг",
        "Запазени филтри, които променят отговора: страницата Column & Bar показва 6 от 10 длъжности (85,0% от редовете); в treemap делът на Full-time става 90,4% вместо 82,1%",
      ],
      evaluation:
        "Одит на ниво файл без Power BI Desktop: полетата и филтрите са от файла, а числата са отговорът на самите данни, но живото изобразяване не е наблюдавано. Данните са за 2024 г., затова не са сравними с извадката за 2023 г. от Excel поредицата.",
      evidence:
        "PDF-ът документира полетата на всяка страница, преизчислените числа и диаграми, начертани от резултатите в pandas (не са екранни снимки), плюс заключителна страница с методология, ограничения и препоръчани поправки на .pbix файла.",
      cta: "Виж PDF — Част 2",
    },
  },
  {
    slug: "power-bi-data-analysis-part-1",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 478895 },
    pdf: file("projects/power-bi-data-analysis-part-1.pdf"),
    metaDescription:
      "Power BI: a star-schema model of 478,895 data-job postings from 2024, DAX measures tested in the query view, a data-quality audit and a one-page executive dashboard of demand and pay.",
    en: {
      title: "Power BI Data Analysis — From Spreadsheet to Interactive Report (Part 1)",
      summary:
        "The job-postings analysis moves from Excel to Power BI: a star schema of 478,895 postings from 2024, DAX measures tested in the query view, a data-quality audit that fixed two broken KPIs, and a one-page executive dashboard.",
      type: "Power BI learning portfolio · Two .pbix files, 2024 job-postings extract · Not a client project.",
      challenge:
        "How big is the data-jobs market, what does it pay and where is the demand, with numbers a stakeholder can trace, audit and refresh?",
      strategy:
        "Prototype measures in the DAX query view, rebuild a flat 17-column table as a star schema (one fact table, three dimensions) in Power Query, add a DAX date table, replace implicit aggregations with a named measure pack, fix the “Sudan” location anomaly with one documented rule, and redesign the dashboard around three questions.",
      contribution:
        "Built the star schema, the Power Query cleaning, the DAX measure pack and the redesigned dashboard, and audited the original KPI card.",
      deliverables: [
        "13-page report covering two .pbix files",
        "Star schema: fact_job_postings (478,895 rows) with dim_job_title, dim_country and dim_date",
        "Data-quality audit: the original “Job Count” card showed a job title instead of 339,524, and the “average” salary was a $1.73 billion sum instead of $115,536",
        "Location cleaning: 7,310 postings tagged “Sudan” were US jobs; after cleaning the US holds 33.3% of demand and Sudan 28 postings",
        "Pay: median yearly salary $110,000 ($5,536 below the mean), interquartile band $81K–$139K; Data Engineer is the largest role (38.0%)",
      ],
      evaluation:
        "Figures describe this 2024 extract only. Just 4.4% of postings publish a yearly salary and 87.6% of those are US postings, so the pay KPIs are effectively US benchmarks; 0.8% of in-scope postings stay unresolved by location; the 4-row Salary_Data table is illustrative.",
      evidence:
        "The PDF documents every Power Query step, the DAX measures and date table, and a closing page with methodology, limitations and next steps.",
      cta: "View Part 1 PDF",
    },
    bg: {
      title: "Power BI анализ на данни — от таблица до интерактивен отчет (Част 1)",
      summary:
        "Анализът на обявите за работа преминава от Excel в Power BI: звезден модел от 478 895 обяви за 2024 г., DAX мерки, тествани в DAX query view, одит на данните, поправил два грешни KPI, и табло за ръководство на една страница.",
      type: "Учебно портфолио по Power BI · Два .pbix файла, извадка от обяви за 2024 г. · Не е клиентски проект.",
      challenge:
        "Колко голям е пазарът на работа с данни, колко плаща и къде е търсенето — с числа, които всеки може да проследи, провери и опресни?",
      strategy:
        "Мерките са тествани първо в DAX query view; плоска таблица от 17 колони е преработена в звезден модел (една таблица с факти и три измерения) в Power Query; добавена е DAX календарна таблица; автоматичните агрегации са заменени с именувани мерки; аномалията „Sudan“ е поправена с едно документирано правило; таблото е преработено около три въпроса.",
      contribution:
        "Изградих звездния модел, почистването в Power Query, пакета DAX мерки и новото табло и одитирах оригиналната KPI карта.",
      deliverables: [
        "Доклад от 13 страници за два .pbix файла",
        "Звезден модел: fact_job_postings (478 895 реда) с dim_job_title, dim_country и dim_date",
        "Одит на данните: оригиналната карта „Job Count“ показваше длъжност вместо 339 524, а „средната“ заплата беше сума от $1,73 млрд. вместо $115 536",
        "Почистване на локациите: 7 310 обяви с „Sudan“ се оказаха в САЩ; след почистването САЩ държат 33,3% от търсенето, а Судан — 28 обяви",
        "Заплащане: медианна годишна заплата $110 000 ($5 536 под средната), междуквартилен диапазон $81K–$139K; Data Engineer е най-голямата роля (38,0%)",
      ],
      evaluation:
        "Числата описват само тази извадка за 2024 г. Само 4,4% от обявите показват годишна заплата, а 87,6% от тях са в САЩ, така че KPI-тата за заплати на практика са за САЩ; 0,8% от обявите остават без определена държава; таблицата Salary_Data от 4 реда е само илюстративна.",
      evidence:
        "PDF-ът документира всяка стъпка в Power Query, DAX мерките и календарната таблица, плюс заключителна страница с методология, ограничения и следващи стъпки.",
      cta: "Виж PDF — Част 1",
    },
  },
  {
    slug: "excel-data-analysis-part-9",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32672 },
    pdf: file("projects/excel-data-analysis-part-9.pdf"),
    metaDescription:
      "Excel capstone 2: Power Query, Power Pivot, DAX and PivotCharts answering four questions about skills and pay in 32,672 data-job postings, plus two discrepancies between the workbook's labels and its data.",
    en: {
      title: "Excel Data Analysis — Project 2: Skills, Pay and Four Questions (Part 9)",
      summary:
        "A second capstone: Power Query, Power Pivot, DAX and PivotCharts answer four questions (do more skills mean better pay, how pay differs by region, which skills matter most, and what the top 10 skills pay), and surface two discrepancies in the workbook's own labels.",
      type: "Capstone project · One workbook, a 2-table Data Model and 9 DAX measures · Not a client project.",
      challenge:
        "Answer four plain-English questions from the project's README with one workbook: do more skills mean better pay, how does pay differ by region, what skills matter most, and what does each of the ten most common skills pay?",
      strategy:
        "Two Power Query queries feed a Data Model related on job_id; DAX measures (MEDIAN, DIVIDE, CALCULATE, CROSSFILTER) drive an XY scatter with a trendline, a US vs. non-US pay table, a skills bar chart and a combo column-and-marker chart of pay against likelihood.",
      contribution:
        "My own capstone project. The report documents the analysis as built and surfaces two discrepancies between what the workbook's labels claim and what its data shows.",
      deliverables: [
        "6-page report on one workbook",
        "Skills vs. pay: the trend slopes upward (Senior Data Engineer: $147,500, 8.1 skills), but Senior Data Scientist pays the most ($155,000) with only 5.3 skills per posting",
        "A measure with two meanings: the plain “Median Salary” carries a CROSSFILTER, so Cloud Engineer reads $197,500, above both its US ($115,000) and non-US ($89,100) figures",
        "A chart titled “top skills of Data Nerds” is filtered to Data Engineer only (SQL 49%, Python 46%, AWS 30%)",
        "Top 10 skills: Python pays most ($98,500) but appears in 29% of postings; SQL is the most common (52%) and pays fifth ($92,500)",
      ],
      evaluation:
        "Figures describe this dataset only. Two job titles are missing from the regional table, three columns named “median salary” describe different sets of rows, and several measures are reused from Part 7 rather than built independently.",
      evidence:
        "The closing page of the PDF lists four independent checks, including matches with Part 7's figures, and the limitations kept visible.",
      cta: "View Part 9 PDF",
    },
    bg: {
      title: "Excel анализ — Проект 2: умения, заплащане и четири въпроса (Част 9)",
      summary:
        "Втори финален проект: Power Query, Power Pivot, DAX и PivotCharts отговарят на четири въпроса (повече умения ли означават по-високо заплащане, как се различава заплащането по региони, кои умения са най-важни и колко плащат топ 10 уменията) и показват две разминавания в етикетите на самата работна книга.",
      type: "Финален проект · Една работна книга, модел на данни от 2 таблици и 9 DAX мерки · Не е клиентски проект.",
      challenge:
        "Да се отговори с една работна книга на четири въпроса от README на проекта: повече умения ли означават по-високо заплащане, как се различава заплащането по региони, кои умения са най-важни и колко плаща всяко от десетте най-търсени умения?",
      strategy:
        "Две заявки в Power Query захранват модел на данни, свързан по job_id; DAX мерки (MEDIAN, DIVIDE, CALCULATE, CROSSFILTER) стоят зад точкова диаграма с тренд, таблица за заплащането в САЩ и извън тях, бар диаграма на уменията и комбинирана диаграма заплащане срещу честота.",
      contribution:
        "Моят финален проект. Докладът документира анализа такъв, какъвто е изграден, и показва две разминавания между това, което твърдят етикетите в работната книга, и това, което показват данните.",
      deliverables: [
        "Доклад от 6 страници за една работна книга",
        "Умения срещу заплащане: трендът е възходящ (Senior Data Engineer: $147 500, 8,1 умения), но Senior Data Scientist плаща най-много ($155 000) при само 5,3 умения на обява",
        "Мярка с две значения: обикновената „Median Salary“ носи CROSSFILTER, затова Cloud Engineer показва $197 500 — над стойностите и за САЩ ($115 000), и извън тях ($89 100)",
        "Диаграма със заглавие „топ уменията на Data Nerds“ е филтрирана само за Data Engineer (SQL 49%, Python 46%, AWS 30%)",
        "Топ 10 умения: Python плаща най-много ($98 500), но е в 29% от обявите; SQL е най-честото (52%) и е пето по заплащане ($92 500)",
      ],
      evaluation:
        "Числата описват само този набор данни. Две длъжности липсват от регионалната таблица, три колони с име „median salary“ описват различни редове, а няколко мерки са преизползвани от Част 7, а не изградени наново.",
      evidence:
        "Последната страница на PDF-а изброява четири независими проверки, включително съвпадения с числата от Част 7, и ограниченията, оставени видими.",
      cta: "Виж PDF — Част 9",
    },
  },
  {
    slug: "excel-data-analysis-part-8",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32672 },
    pdf: file("projects/excel-data-analysis-part-8.pdf"),
    metaDescription:
      "Excel capstone: a one-page interactive salary dashboard where three dropdowns drive a MEDIAN+IF array formula, two bar charts highlight the selection without VBA and a Filled Map shows pay in 112 countries.",
    en: {
      title: "Excel Data Analysis — Project 1: The Salary Dashboard (Part 8)",
      summary:
        "A one-page interactive dashboard: three dropdowns (job title, country, type) drive one MEDIAN+IF array formula, two bar charts highlight the selection without VBA, and a Filled Map shows median pay across 112 countries.",
      type: "Capstone project · One workbook, one dashboard page plus five supporting sheets · Not a client project.",
      challenge:
        "Pull charts, array formulas and data validation together into one page where a user picks a job title, country and schedule type and sees the median salary straight away.",
      strategy:
        "One MEDIAN+IF array formula reads the three input cells through named ranges; UNIQUE, SORT and FILTER build clean dropdown lists from 32,672 rows (removing compound entries like “Full-time and Part-time”); two NA()-masked series highlight the selected bar; and the Filled Map is filtered by the job title and type inputs too.",
      contribution:
        "My own capstone dashboard. The report documents its design and includes a live test: the inputs were changed to two new combinations and the results checked against an independently written formula.",
      deliverables: [
        "7-page report on one dashboard workbook",
        "Shipped view: Data Analyst / United States / Full-time = $90,000 median; Senior Data Scientist returns $155,000, the highest of the ten roles",
        "Clean dropdowns: 10 job titles, 112 countries and exactly 5 schedule types after FILTER removes compound entries",
        "Bar highlight without VBA: two series masked with NA(), so the selected role or type shows in a different colour",
        "Live test: Data Scientist / India / Full-time = $114,008 and Senior Data Engineer / United Kingdom / Full-time = $147,500, both matching an independent recomputation",
      ],
      evaluation:
        "Figures describe this dataset only. Countries with no matching postings show #NUM! on the map rather than a blank, Belarus's $400,000 is a single posting rather than a country average, one sheet header was never relabelled, and a Platform sheet is not wired into the dashboard.",
      evidence:
        "The closing page of the PDF lists four independent checks and the limitations kept visible.",
      cta: "View Part 8 PDF",
    },
    bg: {
      title: "Excel анализ — Проект 1: Табло за заплати (Част 8)",
      summary:
        "Интерактивно табло на една страница: три падащи менюта (длъжност, държава, вид заетост) управляват една MEDIAN+IF формула, две бар диаграми открояват избора без VBA, а карта показва медианната заплата в 112 държави.",
      type: "Финален проект · Една работна книга, табло на една страница и пет помощни листа · Не е клиентски проект.",
      challenge:
        "Да се съберат диаграми, формули с масиви и валидиране на данни в една страница, където потребителят избира длъжност, държава и вид заетост и веднага вижда медианната заплата.",
      strategy:
        "Една MEDIAN+IF формула с масив чете трите клетки за избор чрез именувани диапазони; UNIQUE, SORT и FILTER създават чисти падащи списъци от 32 672 реда (махат съставни записи като „Full-time and Part-time“); две серии, маскирани с NA(), открояват избраната колона; а картата също се филтрира по длъжността и вида заетост.",
      contribution:
        "Моят финален проект — таблото е мое. Докладът документира дизайна му и включва тест на живо: изборът е сменен с две нови комбинации, а резултатите са проверени срещу независимо написана формула.",
      deliverables: [
        "Доклад от 7 страници за една работна книга с табло",
        "Изглед по подразбиране: Data Analyst / САЩ / Full-time = медиана $90 000; Senior Data Scientist дава $155 000, най-високата от десетте роли",
        "Чисти падащи менюта: 10 длъжности, 112 държави и точно 5 вида заетост, след като FILTER махне съставните записи",
        "Открояване без VBA: две серии, маскирани с NA(), така че избраната роля или вид заетост е в различен цвят",
        "Тест на живо: Data Scientist / Индия / Full-time = $114 008 и Senior Data Engineer / Великобритания / Full-time = $147 500, и двете съвпадат с независимо изчисление",
      ],
      evaluation:
        "Числата описват само този набор данни. Държави без обяви за избора показват #NUM! на картата вместо празно поле, $400 000 за Беларус е една-единствена обява, а не средно за държавата, заглавието на един лист не е преименувано, а листът Platform не е свързан с таблото.",
      evidence:
        "Последната страница на PDF-а изброява четири независими проверки и ограниченията, оставени видими.",
      cta: "Виж PDF — Част 8",
    },
  },
  {
    slug: "excel-data-analysis-part-7",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32672 },
    pdf: file("projects/excel-data-analysis-part-7.pdf"),
    metaDescription:
      "Excel Power Pivot and DAX: a two-table Data Model, a Calendar table, CALCULATE, DIVIDE and CROSSFILTER on 32,672 job postings, plus a skills-per-job total that disagrees between two sheets.",
    en: {
      title: "Excel Data Analysis — Power Pivot & DAX (Part 7)",
      summary:
        "A two-table Data Model related on job_id, a Calendar dimension and 18 DAX measures (CALCULATE, DIVIDE, CROSSFILTER) on 32,672 postings, plus a skills-per-job ratio that two near-identical sheets report differently.",
      type: "Learning portfolio · Five supplied course workbooks with a ready-built Data Model, verified and documented · Not a client project.",
      challenge:
        "Relate postings and skills without VLOOKUP, compare pay across filter contexts, and check that every ratio holds at every level of a PivotTable.",
      strategy:
        "Trace the Data Model (data_jobs_salary and data_jobs_skills related on job_id), compare implicit counts with named measures, use a Calendar table for weekday analysis, CALCULATE for US vs. non-US pay, DIVIDE for safe ratios and CROSSFILTER(Both) for pay per skill.",
      contribution:
        "Every Data Model, relationship, measure and PivotTable was already built in the supplied workbooks. My work was verifying and documenting them: recomputing totals, reconciling them with Part 6, and finding one discrepancy the supplied files never reconciled.",
      deliverables: [
        "8-page report covering five workbooks",
        "Data Model totals: 32,672 jobs and 167,270 skill mentions, matching Part 6 exactly",
        "Skills per job: 167,270 / 32,672 = 5.1; one sheet reports 5.2 at the Grand Total despite identical role ratios",
        "CALCULATE: median pay $115,000 overall, $118,940 in the US, $111,175 outside it; Machine Learning Engineer swings most ($150,000 vs. $101,029)",
        "Calendar table: postings peak on Wednesday (4,301) and are lowest on Sunday (1,112) in the 22,036-row salary subset",
        "CROSSFILTER: Python-tagged postings have the highest median pay ($98,500), Word-tagged the lowest ($80,850)",
      ],
      evaluation:
        "Figures describe this dataset only. Not every workbook uses the full 32,672 rows (the Calendar workbook uses the 22,036-row salary subset), skill-likelihood shares add up to 225% because a posting lists several skills, and a measure with CROSSFILTER(Both) counts different rows from one without it.",
      evidence:
        "The closing page of the PDF lists five independent checks, all matching, and the four limitations kept visible.",
      cta: "View Part 7 PDF",
    },
    bg: {
      title: "Excel анализ — Power Pivot и DAX (Част 7)",
      summary:
        "Модел на данни от две таблици, свързани по job_id, календарна таблица и 18 DAX мерки (CALCULATE, DIVIDE, CROSSFILTER) върху 32 672 обяви, плюс съотношение „умения на обява“, което два почти еднакви листа показват различно.",
      type: "Учебно портфолио · Пет предоставени учебни работни книги с готов модел на данни, проверени и документирани · Не е клиентски проект.",
      challenge:
        "Да се свържат обявите и уменията без VLOOKUP, да се сравни заплащането в различен филтров контекст и да се провери, че всяко съотношение е вярно на всяко ниво на PivotTable.",
      strategy:
        "Проследен е моделът на данни (data_jobs_salary и data_jobs_skills, свързани по job_id), сравнени са автоматичните бройки с именувани мерки, използвана е календарна таблица за анализ по дни от седмицата, CALCULATE за заплащане в САЩ и извън тях, DIVIDE за безопасни съотношения и CROSSFILTER(Both) за заплащане по умение.",
      contribution:
        "Всички модели на данни, връзки, мерки и PivotTables бяха вече изградени в предоставените работни книги. Моята работа беше да ги проверя и документирам: повторно изчисляване на сумите, съпоставяне с Част 6 и откриване на едно разминаване, което предоставените файлове не изясняват.",
      deliverables: [
        "Доклад от 8 страници за пет работни книги",
        "Суми в модела: 32 672 обяви и 167 270 споменавания на умения, точно като в Част 6",
        "Умения на обява: 167 270 / 32 672 = 5,1; един лист показва 5,2 в общия ред при еднакви стойности по роли",
        "CALCULATE: медианна заплата $115 000 общо, $118 940 в САЩ и $111 175 извън тях; най-голяма разлика при Machine Learning Engineer ($150 000 срещу $101 029)",
        "Календарна таблица: най-много обяви в сряда (4 301), най-малко в неделя (1 112) в подмножеството от 22 036 реда със заплата",
        "CROSSFILTER: обявите с Python имат най-висока медианна заплата ($98 500), с Word — най-ниска ($80 850)",
      ],
      evaluation:
        "Числата описват само този набор данни. Не всяка работна книга ползва всичките 32 672 реда (календарната ползва подмножеството от 22 036 реда със заплата), дяловете по умения дават общо 225%, защото една обява изисква няколко умения, а мярка с CROSSFILTER(Both) брои различни редове от мярка без него.",
      evidence:
        "Последната страница на PDF-а изброява пет независими проверки, всички съвпадащи, и четирите ограничения, оставени видими.",
      cta: "Виж PDF — Част 7",
    },
  },
  {
    slug: "excel-data-analysis-part-6",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32672 },
    pdf: file("projects/excel-data-analysis-part-6.pdf"),
    metaDescription:
      "Excel Power Query: four data sources (file, 12-file folder, 2.77M-row CSV, live web page), unpivot, Append, a FullOuter Merge and hand-written M steps, forming one ETL pipeline of 170,457 rows.",
    en: {
      title: "Excel Data Analysis — Power Query: Get, Transform, Append & Merge (Part 6)",
      summary:
        "Six Power Query workbooks read as one ETL pipeline: four data sources (a file, a 12-file folder, a 2.77M-row CSV and a live web page), unpivoting, Append, a FullOuter Merge and hand-written M steps, ending in a 170,457-row table.",
      type: "Learning portfolio · Six supplied course workbooks with ready-built queries, verified and documented · Not a client project.",
      challenge:
        "Turn scattered files, a live web page and a multi-million-row CSV into one clean, combined table, and check that every row count reconciles.",
      strategy:
        "Trace each query step by step: Excel.Workbook, Folder.Files and Csv.Document imports, Web.BrowserContents for the S&P 500 table, a ×2,080 yearly-equivalent pay column, split-and-unpivot of the skills list, Table.Combine for twelve monthly files, a JoinKind.FullOuter merge on job_id and M steps with no ribbon button.",
      contribution:
        "All queries, output tables and PivotTables were already built in the supplied workbooks. My work was verifying and documenting them: re-checking every total, reconciling row counts across tasks, and writing the interpretation and limitations.",
      deliverables: [
        "10-page report covering six workbooks",
        "Append: twelve monthly queries stack into 32,672 rows, matching Parts 2 and 4 exactly (August peak 3,554)",
        "Unpivot: 167,270 skill mentions; the FullOuter Merge keeps 3,187 postings with no skills, giving 170,457 rows (167,270 + 3,187)",
        "Pay: hourly × 2,080 trails the posted yearly salary in all 10 roles and all 12 months (average gap −$25,372)",
        "Skills and pay: Python-tagged postings average $101,431, Word-tagged $83,008 (an $18,423 spread)",
        "Live web query: 503 S&P 500 companies in 11 sectors from Wikipedia",
      ],
      evaluation:
        "Figures describe this dataset only. Two skill summaries in the supplied files disagree by about four times, two January counts differ by 11 postings, and the combined pay column inherits a ≈$25K downward bias where it falls back to hourly pay. The S&P 500 table changes every time it is refreshed.",
      evidence:
        "The closing page of the PDF lists seven independent checks, all matching, and the limitations kept visible rather than adjusted.",
      cta: "View Part 6 PDF",
    },
    bg: {
      title: "Excel анализ — Power Query: импорт, трансформация, Append и Merge (Част 6)",
      summary:
        "Шест работни книги с Power Query, разгледани като един ETL процес: четири източника (файл, папка с 12 файла, CSV с 2,77 млн. реда и уеб страница на живо), unpivot, Append, FullOuter Merge и ръчно писани M стъпки, до таблица от 170 457 реда.",
      type: "Учебно портфолио · Шест предоставени учебни работни книги с готови заявки, проверени и документирани · Не е клиентски проект.",
      challenge:
        "Да се превърнат разпръснати файлове, уеб страница на живо и CSV с милиони редове в една чиста, обединена таблица и да се провери, че всички бройки редове се съпоставят.",
      strategy:
        "Всяка заявка е проследена стъпка по стъпка: импорт с Excel.Workbook, Folder.Files и Csv.Document, Web.BrowserContents за таблицата S&P 500, колона с годишен еквивалент на заплащането (×2 080), разделяне и unpivot на списъка с умения, Table.Combine за дванадесет месечни файла, FullOuter Merge по job_id и M стъпки без бутон в менюто.",
      contribution:
        "Всички заявки, таблици и PivotTables бяха вече изградени в предоставените работни книги. Моята работа беше да ги проверя и документирам: повторна проверка на всяка сума, съпоставяне на бройките редове между задачите и написване на интерпретацията и ограниченията.",
      deliverables: [
        "Доклад от 10 страници за шест работни книги",
        "Append: дванадесет месечни заявки дават 32 672 реда, точно колкото в Части 2 и 4 (връх през август: 3 554)",
        "Unpivot: 167 270 споменавания на умения; FullOuter Merge запазва 3 187 обяви без умения, общо 170 457 реда (167 270 + 3 187)",
        "Заплащане: почасовото × 2 080 е по-ниско от обявената годишна заплата във всичките 10 роли и 12 месеца (средна разлика −$25 372)",
        "Умения и заплащане: обявите с Python са средно $101 431, с Word — $83 008 (разлика $18 423)",
        "Заявка към уеб на живо: 503 компании от S&P 500 в 11 сектора от Wikipedia",
      ],
      evaluation:
        "Числата описват само този набор данни. Две обобщения на уменията в предоставените файлове се разминават около четири пъти, два броя за януари се различават с 11 обяви, а комбинираната колона за заплащане носи изместване надолу от ≈$25K там, където се ползва почасовото заплащане. Таблицата S&P 500 се променя при всяко опресняване.",
      evidence:
        "Последната страница на PDF-а изброява седем независими проверки, всички съвпадащи, а ограниченията са оставени видими, а не коригирани.",
      cta: "Виж PDF — Част 6",
    },
  },
  {
    slug: "excel-data-analysis-part-5",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32672 },
    pdf: file("projects/excel-data-analysis-part-5.pdf"),
    metaDescription:
      "Excel Scenario Manager, one- and two-variable Data Tables on a stock-option model, and descriptive statistics, a histogram and rank & percentile across 10,636 hourly pay rates.",
    en: {
      title:
        "Excel Data Analysis — Scenario Manager, Data Tables & Descriptive Statistics (Part 5)",
      summary:
        "A stock-option what-if model worked three ways (Scenario Manager, one- and two-variable Data Tables), then descriptive statistics, a histogram and rank & percentile across 10,636 hourly pay rates.",
      type: "Learning portfolio · Three course workbooks built from the blank Problem files · Not a client project.",
      challenge:
        "Compare three job offers with stock options, price their upside and downside, and describe 10,636 hourly pay rates well enough to know which number to benchmark on.",
      strategy:
        "Build three named scenarios and two What-If Data Tables from blank files on Excel's native engine, then reproduce the Analysis ToolPak's Descriptive Statistics, Histogram and Rank & Percentile outputs as live worksheet formulas (FREQUENCY, CONFIDENCE.NORM, RANK.EQ) that recalculate when the data changes.",
      contribution:
        "Built every exercise from the blank Problem workbook and checked it cell for cell against the Solution answer key: all 6 tasks verified, 96 of 96 Data Table cells matching.",
      deliverables: [
        "8-page report covering three workbooks",
        "Scenario Manager: Job 1 $37,500, Job 2 $60,000, Job 3 $30,000 total payout; Job 3 pays fastest ($10,000 a year, vested in 3 years)",
        "One-variable Data Table: each +$5 in share price adds $12,500 ($2,500 per $1, equal to the option count)",
        "Two-variable Data Table: the total depends only on the spread; Stock $25 / Grant $30 goes underwater (−$12,500)",
        "Hourly pay: median $46.00, mean $47.03, skewness 1.24; 91.4% of rates are $75/hr or less",
        "Histogram (22 bins) and rank & percentile matching the Solution file",
      ],
      evaluation:
        "Figures describe this dataset only. The option model is intrinsic value only: undiscounted, pre-tax and not floored at zero, so it compares offers rather than valuing them. The $391/hr maximum is treated as unverified (likely a daily rate entered as hourly), so the median is used as the benchmark.",
      evidence:
        "The closing page of the PDF lists every check against the Solution workbook; the only differences are display rounding in the percentiles and a $0.00005 gap in the confidence margin.",
      cta: "View Part 5 PDF",
    },
    bg: {
      title: "Excel анализ — Scenario Manager, Data Tables и описателна статистика (Част 5)",
      summary:
        "What-if модел за опции върху акции, решен по три начина (Scenario Manager, Data Tables с една и с две променливи), плюс описателна статистика, хистограма и ранг и перцентил за 10 636 почасови ставки.",
      type: "Учебно портфолио · Три учебни работни книги, изградени от празните Problem файлове · Не е клиентски проект.",
      challenge:
        "Да сравня три оферти за работа с опции върху акции, да изчисля потенциала и риска им и да опиша 10 636 почасови ставки така, че да е ясно кое число да се ползва за сравнение.",
      strategy:
        "Три именувани сценария и две What-If Data Tables са изградени от празни файлове с вградения механизъм на Excel. Резултатите от Analysis ToolPak (Descriptive Statistics, Histogram, Rank & Percentile) са пресъздадени с живи формули (FREQUENCY, CONFIDENCE.NORM, RANK.EQ), които се преизчисляват при промяна на данните.",
      contribution:
        "Изградих всяко упражнение от празната Problem работна книга и го проверих клетка по клетка срещу Solution файла с отговорите: и 6-те задачи са проверени, 96 от 96 клетки в Data Tables съвпадат.",
      deliverables: [
        "Доклад от 8 страници за три работни книги",
        "Scenario Manager: общо изплащане Job 1 $37 500, Job 2 $60 000, Job 3 $30 000; Job 3 изплаща най-бързо ($10 000 годишно, за 3 години)",
        "Data Table с една променлива: всяко +$5 в цената на акцията добавя $12 500 ($2 500 на $1, колкото е броят опции)",
        "Data Table с две променливи: общата сума зависи само от разликата; при акция $25 / grant $30 опциите са „под вода“ (−$12 500)",
        "Почасово заплащане: медиана $46,00, средно $47,03, асиметрия 1,24; 91,4% от ставките са до $75 на час",
        "Хистограма (22 интервала) и ранг и перцентил, съвпадащи с Solution файла",
      ],
      evaluation:
        "Числата описват само този набор данни. Моделът на опциите е само вътрешна стойност: без дисконтиране, преди данъци и без долна граница нула, затова служи за сравнение на оферти, а не за оценка. Максимумът $391/час е отбелязан като непроверен (вероятно дневна ставка, въведена като почасова), затова за сравнение се ползва медианата.",
      evidence:
        "Последната страница на PDF-а изброява всяка проверка срещу Solution файла; единствените разлики са закръгляне на перцентилите и разлика от $0,00005 в доверителния интервал.",
      cta: "Виж PDF — Част 5",
    },
  },
  {
    slug: "excel-data-analysis-part-4",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32672, salaryEntries: 22036 },
    pdf: file("projects/excel-data-analysis-part-4.pdf"),
    metaDescription:
      "Excel PivotTables, grouping and PivotCharts on 32,672 data-job postings: demand vs. pay, seasonality, role segments and a data audit that restored 4,549 filtered salary records.",
    en: {
      title: "Excel Data Analysis — Demand, Pay & Seasonality with PivotTables (Part 4)",
      summary:
        "PivotTables, grouping and PivotCharts on 32,672 data-job postings, with a built-in data audit: demand vs. pay, a seasonal hiring calendar, role segments and three hidden-filter risks caught and fixed.",
      type: "Learning portfolio · Four supplied course workbooks, one PivotTable built from a blank sheet · Not a client project.",
      challenge:
        "Which data roles combine high demand with high pay, when do companies hire, and can every headline number be traced back to its source records?",
      strategy:
        "Rebuild the workbook's SUMPRODUCT table as a PivotTable from a blank sheet and check it cell for cell, then use multi-measure Values, Report Filters, row hierarchies, Show Details drill-down, date and manual grouping, Show Values As and PivotCharts with a trendline. Every headline figure is reconciled to a control total.",
      contribution:
        "Built the Task 01 PivotTable from scratch; the audits, reconciliations, fixes and business interpretation are my own. The source workbooks come from a structured Excel training module.",
      deliverables: [
        "8-page case study across four workbooks",
        "PivotTable validated against 72 manual formula cells (exact match, 30,391 total)",
        "Demand vs. pay: Data Analyst has the most postings (9,606, 29%) but the lowest hourly pay ($38.12); Senior Data Scientist averages $154,093 from 2,009 postings",
        "Seasonality: August peak (3,554, +31% vs. the monthly average), November low (1,963, −28%), Q4 only 20.1% of the year",
        "Data audit: a leftover filter hid 4,549 salary records (20.6%); cleared and reconciled back to 22,036",
        "Governance: two PivotTables with the same caption covering different populations (US only vs. all countries) identified and explained",
      ],
      evaluation:
        "Figures describe this 2023 dataset only, not the wider labour market. The country field is unreliable (US cities tagged as “Sudan”), so non-US country figures are indicative only, and yearly and hourly pay averages come from different subsets of postings.",
      evidence:
        "An audit log in the PDF lists every check against its control total (MATCH, FIXED or EXPLAINED). Exhibits are rebuilt from the PivotTable outputs with English formatting.",
      cta: "View Part 4 PDF",
    },
    bg: {
      title: "Excel анализ — търсене, заплащане и сезонност с PivotTables (Част 4)",
      summary:
        "PivotTables, групиране и PivotCharts върху 32 672 обяви за работа с данни, с вграден одит на данните: търсене срещу заплащане, сезонен календар на наемането, сегменти по роли и три скрити филтъра, открити и поправени.",
      type: "Учебно портфолио · Четири предоставени учебни работни книги, една PivotTable изградена от празен лист · Не е клиентски проект.",
      challenge:
        "Кои роли с данни съчетават високо търсене с високо заплащане, кога компаниите наемат и може ли всяко ключово число да се проследи до изходните записи?",
      strategy:
        "Таблицата със SUMPRODUCT е пресъздадена като PivotTable от празен лист и проверена клетка по клетка. След това: няколко мерки във Values, Report Filters, йерархии по редове, Show Details, групиране по дати и ръчно, Show Values As и PivotCharts с линия на тренда. Всяко ключово число е съпоставено с контролна сума.",
      contribution:
        "Изградих PivotTable-а от Задача 01 от нулата; одитите, съпоставянията, поправките и бизнес интерпретацията са мои. Изходните работни книги са от структуриран курс по Excel.",
      deliverables: [
        "Кейс от 8 страници за четири работни книги",
        "PivotTable, проверена срещу 72 ръчни формули (пълно съвпадение, общо 30 391)",
        "Търсене срещу заплащане: Data Analyst има най-много обяви (9 606, 29%), но най-ниско почасово заплащане ($38.12); Senior Data Scientist е средно $154 093 при 2 009 обяви",
        "Сезонност: връх през август (3 554, +31% над средното за месец), дъно през ноември (1 963, −28%), Q4 е само 20,1% от годината",
        "Одит на данните: забравен филтър е скривал 4 549 записа за заплати (20,6%); изчистен и съпоставен обратно до 22 036",
        "Управление на данните: две PivotTables с еднакво име, но различна съвкупност (само САЩ срещу всички държави), открити и обяснени",
      ],
      evaluation:
        "Числата описват само този набор данни за 2023 г., не целия пазар на труда. Полето за държава е ненадеждно (градове в САЩ са отбелязани като „Sudan“), затова данните за държави извън САЩ са ориентировъчни, а годишните и почасовите средни заплати идват от различни подмножества обяви.",
      evidence:
        "Одитният дневник в PDF-а изброява всяка проверка спрямо контролна сума (MATCH, FIXED или EXPLAINED). Таблиците и графиките са пресъздадени от резултатите на PivotTables с английско форматиране.",
      cta: "Виж PDF — Част 4",
    },
  },
  {
    slug: "excel-data-analysis-part-3",
    date: "2026-12",
    category: "Data Analytics",
    speculative: false,
    dataset: { rows: 32672 },
    pdf: file("projects/excel-data-analysis-part-3.pdf"),
    metaDescription:
      "Excel Tables, structured references, a slicer-driven histogram, conditional-formatting dashboards, dynamic arrays and an error-proofed cross-sheet calculator on 32,672 job postings.",
    en: {
      title: "Excel Data Analysis — Tables, Dashboards & Collaboration Tools (Part 3)",
      summary:
        "Structured references, a slicer-driven histogram, a heat-map tracker with sparklines, a weighted scorecard with editable weights, dynamic arrays and a cross-sheet calculator a non-technical colleague can use.",
      type: "Learning portfolio · Three course workbooks on the same 2023 dataset · Not a client project.",
      challenge:
        "Turn a 32,672-row job-postings dataset into tools a non-technical user can filter and query without touching a formula.",
      strategy:
        "Convert the data into Excel Tables with structured references, build a native histogram with three slicers, two conditional-formatting dashboards (a COUNTIFS heat-map tracker with sparklines and a 45 / 40 / 15 weighted scorecard with data bars and icon sets), UNIQUE / SORT dynamic-array lists, and a defined-name calculator with drop-down validation and IFERROR.",
      contribution:
        "Built the formulas, the finished dashboards and the cross-sheet tools, and verified every key figure independently (COUNTIFS recount, scorecard recalculation, calculator tests with blank and misspelled inputs).",
      deliverables: [
        "8-page report covering three workbooks",
        "Slicer histogram: Data Analyst + Full-time = 5,182 of 21,405 salary rows (24.2%)",
        "Job-count tracker: 30,391 postings across six roles, August peak (3,315), November low (1,800)",
        "Weighted scorecard: Data Scientist ranks #1 at the default weights; a pay-first 20 / 60 / 20 mix moves Senior Data Scientist to #1",
        "Dynamic-array role list and an error-proofed median-salary calculator",
      ],
      evaluation:
        "Figures describe this dataset only. The scorecard weights are a business assumption, not a derived fact, which is why they sit in editable input cells. The histogram uses 21,405 salary rows while Part 2 uses 22,036; the 631-row gap is documented rather than hidden, with a single-source recommendation.",
      evidence:
        "All worksheet visuals in the PDF are captured from the live Excel files, not mocked up; the closing page lists the independent checks.",
      cta: "View Part 3 PDF",
    },
    bg: {
      title: "Excel анализ — таблици, табла и инструменти за съвместна работа (Част 3)",
      summary:
        "Структурирани референции, хистограма със слайсъри, топлинна карта със спарклайни, претеглена оценъчна таблица с редактируеми тегла, динамични масиви и калкулатор между листовете, който колега без технически опит може да ползва.",
      type: "Учебно портфолио · Три учебни работни книги върху същия набор данни за 2023 г. · Не е клиентски проект.",
      challenge:
        "Да превърна набор от 32 672 обяви в инструменти, които човек без технически опит може да филтрира и използва, без да пипа формула.",
      strategy:
        "Данните са превърнати в Excel Tables със структурирани референции. Изградени са: хистограма с три слайсъра, две табла с условно форматиране (топлинна карта с COUNTIFS и спарклайни и претеглена таблица 45 / 40 / 15 с data bars и икони), списъци с динамични масиви UNIQUE / SORT и калкулатор с дефинирани имена, падащ списък и IFERROR.",
      contribution:
        "Изградих формулите, финалните табла и инструментите между листовете и проверих независимо всяко ключово число (повторно преброяване с COUNTIFS, преизчисляване на оценките, тестове на калкулатора с празен и грешно изписан вход).",
      deliverables: [
        "Доклад от 8 страници за три работни книги",
        "Хистограма със слайсъри: Data Analyst + Full-time = 5 182 от 21 405 реда със заплата (24,2%)",
        "Проследяване на обявите: 30 391 обяви за шест роли, връх през август (3 315), дъно през ноември (1 800)",
        "Претеглена таблица: Data Scientist е №1 при теглата по подразбиране; при приоритет на заплащането 20 / 60 / 20 №1 става Senior Data Scientist",
        "Списък с роли с динамични масиви и калкулатор за медианна заплата, защитен от грешки",
      ],
      evaluation:
        "Числата описват само този набор данни. Теглата в оценъчната таблица са бизнес допускане, а не изведен факт, затова са в редактируеми клетки. Хистограмата ползва 21 405 реда със заплата, а Част 2 — 22 036; разликата от 631 реда е документирана, а не скрита, с препоръка за един източник на данни.",
      evidence:
        "Всички визуализации в PDF-а са заснети от реалните Excel файлове, не са макети; последната страница изброява независимите проверки.",
      cta: "Виж PDF — Част 3",
    },
  },
];

/** Excel Data Analysis series parts, shown together as one folder on the Projects page. */
export const EXCEL_PART_PREFIX = "excel-data-analysis-part-";
export const POWER_BI_PART_PREFIX = "power-bi-data-analysis-part-";
export const DBT_PART_PREFIX = "dbt-data-analysis-part-";
export const isExcelPart = (slug: string) => slug.startsWith(EXCEL_PART_PREFIX);
export const isPowerBiPart = (slug: string) => slug.startsWith(POWER_BI_PART_PREFIX);
export const isDbtPart = (slug: string) => slug.startsWith(DBT_PART_PREFIX);
/** Parts of a series are shown inside their series folder, not as separate cards. */
export const isSeriesPart = (slug: string) =>
  isExcelPart(slug) || isPowerBiPart(slug) || isDbtPart(slug);

/** SoftUni Digital "Marketing Fundamentals" case studies (one per module), shown together as one folder. */
export const MARKETING_FUNDAMENTALS_SLUGS = [
  "meta-facebook-marketing-strategy",
  "google-ads-praktiker",
  "email-marketing-brevo",
  "seo-glamira",
  "content-marketing",
  "ga4-marketing-analytics",
] as const;
export const isMarketingFundamentals = (slug: string) =>
  (MARKETING_FUNDAMENTALS_SLUGS as readonly string[]).includes(slug);

/** SoftUni Digital module "AI Content Creation for Social Media": CapCut, TikTok Marketing,
 *  Canva with AI. Its work is shown together in one folder (newest first). */
export const AI_CONTENT_MODULE = {
  projects: ["canva-founders-comic-shelf", "capcut-short-form-video"],
  studies: ["tiktok-marketing-pn-digital"],
} as const;
export const isAiContentModule = (slug: string) =>
  ([...AI_CONTENT_MODULE.projects, ...AI_CONTENT_MODULE.studies] as string[]).includes(slug);

/** SoftUni AI module "AI Fundamentals" (7 courses): the course projects that came out of it,
 *  shown together in one folder (newest first). */
export const AI_FUNDAMENTALS_PROJECTS = [
  "implementing-ai-in-business-shoptech",
  "sol-bor-ai-data-analysis",
  "booking-funnel-audit-ai-knowledge-assistant",
  "ai-brand-identity-studio-visuals",
  "ai-privacy-regulations-talentmatch",
  "ai-automation-workflows",
  "prompt-engineering-case-studies",
] as const;
export const isAiFundamentals = (slug: string) =>
  (AI_FUNDAMENTALS_PROJECTS as readonly string[]).includes(slug);

export function filterPortfolio(category: PortfolioCategory | "All") {
  return category === "All"
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === category);
}

/** A case series gets a folder for every full set of this many cases. */
export const CASES_PER_FOLDER = 10;

/** Splits a series (newest first) into full folders of ten, counted from case 001,
 *  and the newer cases that do not fill a folder yet. Both are newest first. */
export function splitIntoCaseFolders<T>(items: T[]) {
  const full = Math.floor(items.length / CASES_PER_FOLDER);
  const oldestFirst = [...items].reverse();
  const folders = Array.from({ length: full }, (_, i) => ({
    index: i,
    from: i * CASES_PER_FOLDER + 1,
    to: (i + 1) * CASES_PER_FOLDER,
    items: oldestFirst.slice(i * CASES_PER_FOLDER, (i + 1) * CASES_PER_FOLDER).reverse(),
  })).reverse();
  return { loose: items.slice(0, items.length - full * CASES_PER_FOLDER), folders };
}
