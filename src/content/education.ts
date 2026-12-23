import { certificateLinks } from "./site";

export const programs = [
  {
    id: "marketing-ba",
    status: "in-progress",
    en: "Marketing BA",
    bg: "Маркетинг — бакалавър",
    org: "UNWE / УНСС",
    period: "Sep 2024–Present",
    periodBg: "Септ 2024–настояще",
    note: "",
    noteBg: "",
  },
  {
    id: "digital-marketing",
    status: "in-progress",
    en: "Digital Marketing Professional Program",
    bg: "Дигитален маркетинг — професионална програма",
    org: "SoftUni Digital",
    period: "Jan 2026 – Present",
    periodBg: "Яну 2026 – настояще",
    note: "Final qualification in progress; individual course certificates earned separately.",
    noteBg:
      "Финалната квалификация е в процес; сертификатите за отделни завършени курсове са отделни.",
  },
  {
    id: "ai-content",
    status: "in-progress",
    en: "AI Content Creation for Social Media",
    bg: "AI създаване на съдържание за социални мрежи",
    org: "SoftUni Digital",
    period: "Oct 2026",
    periodBg: "Окт 2026",
    note: "Three-course module: CapCut, TikTok Marketing, Canva with AI. CapCut and TikTok Marketing certificates earned.",
    noteBg:
      "Модул от три курса: CapCut, TikTok Marketing, Canva с AI. Сертификатите по CapCut и TikTok Marketing са придобити.",
    url: "https://digital.softuni.bg/modules/66/ai-content-creation-for-social-media-oktomvri-2026/168",
    certificate: certificateLinks.capcut,
  },
  {
    id: "ai-fundamentals",
    status: "completed",
    en: "AI Fundamentals",
    bg: "AI Fundamentals",
    org: "SoftUni AI",
    period: "Apr – Nov 2026",
    periodBg: "Апр – Ноем 2026",
    note: "Seven-course module, all seven certificates earned: Prompt Engineering, AI Automation, AI Privacy, Security and Regulations, AI for Images, Video and Audio, AI for Education and Self-Education, AI for Data Analysis, Implementing AI in Business.",
    noteBg:
      "Модул от седем курса, и седемте сертификата са придобити: Prompt Engineering, AI Automation, AI Privacy, Security and Regulations, AI for Images, Video and Audio, AI for Education and Self-Education, AI for Data Analysis, Implementing AI in Business.",
    url: "https://ai.softuni.bg/curriculum",
  },
] as const;
