// Files live in public/files/. Replace them there (same names) to update the site.
const file = (name: string) => `${import.meta.env.BASE_URL}files/${name}`;

export const site = {
  name: "Presiyan Nedev",
  email: "pressiann069@gmail.com",
  linkedin: "https://www.linkedin.com/in/presiyan-nedev-683a16273/",
  github: "https://github.com/pressiann069-collab",
  location: "Sofia, Bulgaria",
  phone: "+359 882 738 305",
  cvUrl: file("Presiyan-Nedev-CV.pdf"),
  portfolioUrl: file("Presiyan-Nedev-Marketing-Portfolio-2026.pdf"),
  portraitUrl: file("presiyan-nedev.png"),
};

// Case studies with their own PDF in public/files/case-studies/<slug>.pdf.
// Any study not listed here falls back to the combined portfolio PDF.
const caseStudyPdfs = new Set([
  "meta-facebook-marketing-strategy",
  "ga4-marketing-analytics",
  "google-ads-praktiker",
  "seo-glamira",
  "content-marketing",
]);

export const caseStudyPdfUrl = (slug: string) =>
  caseStudyPdfs.has(slug) ? file(`case-studies/${slug}.pdf`) : site.portfolioUrl;

export const certificateLinks = {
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
  "ga4-marketing-analytics",
  "google-ads-praktiker",
  "seo-glamira",
  "email-marketing-brevo",
  "content-marketing",
] as const;

export type CaseStudySlug = (typeof caseStudyOrder)[number];
