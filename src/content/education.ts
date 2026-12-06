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
    note: "In progress",
    noteBg: "В процес на обучение",
  },
  {
    id: "digital-marketing",
    status: "in-progress",
    en: "Digital Marketing Professional Program",
    bg: "Дигитален маркетинг — професионална програма",
    org: "SoftUni Digital",
    period: "Jan – Aug 2026",
    periodBg: "Яну – Авг 2026",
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
    note: "In progress · CapCut, TikTok Marketing, Canva with AI. CapCut individual certificate completed.",
    noteBg:
      "В процес · CapCut, TikTok Marketing, Canva с AI. Индивидуалният сертификат по CapCut е придобит.",
    url: "https://digital.softuni.bg/modules/66/ai-content-creation-for-social-media-oktomvri-2026/168",
    certificate: certificateLinks.capcut,
  },
  {
    id: "ai-fundamentals",
    status: "in-progress",
    en: "AI Fundamentals",
    bg: "AI Fundamentals",
    org: "SoftUni AI",
    period: "Apr – Nov 2026",
    periodBg: "Апр – Ное 2026",
    note: "Six-course module · In progress",
    noteBg: "Модул от шест курса · В процес",
    url: "https://ai.softuni.bg/curriculum",
  },
] as const;
