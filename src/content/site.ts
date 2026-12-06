// Files live in public/files/. Replace them there (same names) to update the site.
const file = (name: string) => `${import.meta.env.BASE_URL}files/${name}`;

export const site = {
  name: "Presiyan Nedev",
  url: "https://pressiann069-collab.github.io/presiyannedevportfolio/",
  email: "pressiann069@gmail.com",
  linkedin: "https://www.linkedin.com/in/presiyan-nedev-683a16273/",
  github: "https://github.com/pressiann069-collab",
  instagram: "https://www.instagram.com/_press.nedev_/",
  tiktok: "https://www.tiktok.com/@presiyanmarketing",
  facebook: "https://www.facebook.com/profile.php?id=61575284576119",
  x: "https://x.com/nedevpressian",
  youtube: "https://www.youtube.com/@presiyannedevmarketing",
  location: "Sofia, Bulgaria",
  phone: "+359 882 738 305",
  portfolioUrl: file("Presiyan-Nedev-Marketing-Portfolio-2026.pdf"),
  portraitUrl: file("presiyan-nedev.png"),
};

// The CV PDFs are generated from the site content on every deploy (scripts/build-cv.mjs).
export const cvUrl = (lang: "en" | "bg") =>
  file(lang === "bg" ? "Presiyan-Nedev-CV-BG.pdf" : "Presiyan-Nedev-CV.pdf");

declare const __CASE_STUDY_PDFS__: { en: string[]; bg: string[] };

// PDFs live in public/files/case-studies/{en,bg}/<slug>.pdf and are detected at build time.
// The visitor's language is preferred; otherwise the other language is used.
export const caseStudyPdfUrl = (slug: string, lang: "en" | "bg") => {
  const other = lang === "en" ? "bg" : "en";
  if (__CASE_STUDY_PDFS__[lang].includes(slug)) return file(`case-studies/${lang}/${slug}.pdf`);
  if (__CASE_STUDY_PDFS__[other].includes(slug)) return file(`case-studies/${other}/${slug}.pdf`);
  return site.portfolioUrl;
};

export const certificateLinks = {
  contentManagement: "https://digital.softuni.bg/certificates/details/81115/2e561115",
  aiDataAnalysis: "https://ai.softuni.bg/Certificates/Details/18571/93f3cf0f",
  aiBasics: "https://ai.softuni.bg/Certificates/Details/10692/601dd216",
  marketingBasics: "https://digital.softuni.bg/Certificates/Details/74296/47986351",
  businessBasics: "https://financeacademy.bg/Certificates/Details/18123/ef9fb3f6",
  investingBasics: "https://financeacademy.bg/Certificates/Details/16535/22704176",
  capcut: "https://digital.softuni.bg/Certificates/Details/80536/ad4595e9",
  copywriting: "https://digital.softuni.bg/Certificates/Details/80497/3d6c09d6",
  contentCreator: "https://digital.softuni.bg/Certificates/Details/80076/97a5cb16",
  aiApps: "https://ai.softuni.bg/Certificates/Details/17335/f894af30",
  aiPrivacy: "https://ai.softuni.bg/Certificates/Details/17284/f29ba5c8",
  aiMedia: "https://ai.softuni.bg/Certificates/Details/17639/7b52af40",
  aiEducation: "https://ai.softuni.bg/Certificates/Details/18386/290b45f4",
  marketingFolder:
    "https://drive.google.com/drive/folders/1ZFFGmZWDnK1baMjzBfPVH0s8MTSMD1WA?usp=sharing",
  googleAnalytics: "https://digital.softuni.bg/Certificates/Details/78762/79d5e1b3",
  googleAds: "https://digital.softuni.bg/Certificates/Details/78271/715af435",
  emailMarketing: "https://digital.softuni.bg/Certificates/Details/78138/6e865a23",
  seo: "https://digital.softuni.bg/Certificates/Details/77160/d5ed6378",
  contentMarketing: "https://digital.softuni.bg/Certificates/Details/76179/a08c4d54",
  aiAutomation: "https://ai.softuni.bg/Certificates/Details/16960/35caaef1",
  promptEngineering: "https://ai.softuni.bg/Certificates/Details/16187/6546f3dd",
};

export const caseStudyOrder = [
  "meta-facebook-marketing-strategy",
  "google-ads-praktiker",
  "email-marketing-brevo",
  "seo-glamira",
  "content-marketing",
  "ga4-marketing-analytics",
] as const;

export type CaseStudySlug = (typeof caseStudyOrder)[number];
