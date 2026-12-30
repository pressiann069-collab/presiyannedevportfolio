import { file } from "./site";

// Coursiv certificates, grouped into folders. A folder with no items is not shown.
// To add a certificate: put its PDF in public/files/certificates/coursiv/ and add an
// item to the right folder below (newest first). `length` only if the certificate states it.

export type CoursivItem = {
  name: string;
  /** "YYYY-MM-DD" from the certificate's "Date of issue". */
  issued: string;
  id: string;
  pdf: string;
  length?: { en: string; bg: string };
  /** For a program: the courses completed to earn it, as listed in the Coursiv app. */
  courses?: string[];
};
export type CoursivFolder = {
  key: "programs" | "aiTools" | "aiSkills" | "challenges" | "business" | "social" | "marketing";
  title: { en: string; bg: string };
  items: CoursivItem[];
};

const pdf = (name: string) => file(`certificates/coursiv/${name}.pdf`);

export const coursivFolders: CoursivFolder[] = [
  {
    key: "programs",
    title: { en: "Programs", bg: "Програми" },
    items: [
      {
        name: "Claude for HR",
        issued: "2026-12-30",
        id: "KHEB6B7V",
        pdf: pdf("claude-for-hr"),
        courses: [
          "Claude",
          "Claude: Deep Dive",
          "Claude Code",
          "AI for HR",
          "Claude for Microsoft 365",
        ],
      },
      {
        name: "Claude for CFOs",
        issued: "2026-12-28",
        id: "EWOXEM45",
        pdf: pdf("claude-for-cfos"),
        courses: ["Claude", "Claude: Deep Dive", "Claude Code", "AI for CFOs", "Claude for Excel"],
      },
      {
        name: "28-Day AI Certificate Program",
        issued: "2026-09-11",
        id: "L6UHAFTR",
        pdf: pdf("28-day-ai-certificate-program"),
        length: { en: "28 days", bg: "28 дни" },
      },
      {
        name: "AI Video Creator Program",
        issued: "2026-08-27",
        id: "TPZH7JCJ",
        pdf: pdf("ai-video-creator-program"),
        courses: [
          "Omni",
          "Kling",
          "Stable Diffusion",
          "AI Social Influence & Blogging",
          "AI-Powered Creative Income",
        ],
      },
      {
        name: "AI for Creatives Program",
        issued: "2026-08-27",
        id: "WPNOHDCH",
        pdf: pdf("ai-for-creatives-program"),
        courses: ["Midjourney", "Canva AI", "Omni", "AI in Design", "AI-Powered Creative Income"],
      },
      {
        name: "AI Visuals Program",
        issued: "2026-08-27",
        id: "TYWUPC2S",
        pdf: pdf("ai-visuals-program"),
        courses: ["Omni", "Kling", "Stable Diffusion", "Midjourney", "Canva AI"],
      },
      {
        name: "AI Content and Social Media Program",
        issued: "2026-08-25",
        id: "627MPIUJ",
        pdf: pdf("ai-content-social-media-program"),
        courses: [
          "Jasper AI",
          "Midjourney",
          "AI Copywriting",
          "AI Social Influence & Blogging",
          "AI in SMM",
        ],
      },
      {
        name: "Claude-Powered SMM Program",
        issued: "2026-08-25",
        id: "WAO345ZF",
        pdf: pdf("claude-powered-smm-program"),
        courses: [
          "Claude",
          "AI in SMM",
          "AI Copywriting",
          "AI Social Influence & Blogging",
          "Marketing Your Business with AI",
        ],
      },
      {
        name: "AI Marketing and Growth Program",
        issued: "2026-08-23",
        id: "IUKOQX2Y",
        pdf: pdf("ai-marketing-and-growth-program"),
        courses: [
          "Claude",
          "Gemini",
          "Marketing Your Business with AI",
          "AI for SEO",
          "AI Performance Marketing",
        ],
      },
      {
        name: "AI Business Accelerator Program",
        issued: "2026-08-22",
        id: "OGHNS2J4",
        pdf: pdf("ai-business-accelerator-program"),
        courses: [
          "Claude",
          "Lovable",
          "Boost Your Sales with AI",
          "Marketing Your Business with AI",
          "AI for Business Operations",
        ],
      },
      {
        name: "AI for Business and Finance",
        issued: "2026-08-19",
        id: "W7TUGIKE",
        pdf: pdf("ai-for-business-and-finance"),
        courses: [
          "ChatGPT",
          "Perplexity",
          "AI for Accountants",
          "AI for Business Operations",
          "AI for Product Development",
        ],
      },
      {
        name: "AI for Managers and Leaders Program",
        issued: "2026-08-16",
        id: "NRLTZSQQ",
        pdf: pdf("ai-for-managers-and-leaders-program"),
        courses: [
          "Claude",
          "Gemini",
          "AI Essentials for Project Managers",
          "AI for Business Operations",
          "AI for Product Development",
        ],
      },
      {
        name: "AI for Tech and Product Program",
        issued: "2026-08-16",
        id: "BO2BGVBV",
        pdf: pdf("ai-for-tech-and-product-program"),
        courses: [
          "Lovable",
          "Claude",
          "DeepSeek",
          "AI for Product Development",
          "No-Code Websites and Apps",
        ],
      },
      {
        name: "AI for Data Analysis and Research Program",
        issued: "2026-08-16",
        id: "MYFQLEEL",
        pdf: pdf("ai-for-data-analysis-and-research-program"),
        courses: [
          "AI for Business Operations",
          "Claude",
          "Gemini",
          "AI Essentials for Project Managers",
          "AI for Product Development",
        ],
      },
      {
        name: "Claude-Powered Accounting Program",
        issued: "2026-08-13",
        id: "U6ED73X2",
        pdf: pdf("claude-powered-accounting-program"),
        courses: [
          "Claude",
          "Claude Code",
          "AI for Accountants",
          "Managing Personal Finances with AI",
          "AI for Business Operations",
        ],
      },
      {
        name: "AI Workflow Automation Program",
        issued: "2026-08-13",
        id: "OG3FCYOT",
        pdf: pdf("ai-workflow-automation-program"),
        courses: [
          "AI for Business Operations",
          "Turbocharge Your Productivity with AI",
          "AI Essentials for Project Managers",
          "Claude Code",
        ],
      },
      {
        name: "AI-Powered Career and Income Program",
        issued: "2026-08-11",
        id: "MH4ZMTT2",
        pdf: pdf("ai-powered-career-and-income-program"),
        courses: [
          "Gemini",
          "Land Jobs with AI",
          "Build a Strong Portfolio with AI",
          "Turbocharge Your Productivity with AI",
          "AI Side Hustle",
        ],
      },
      {
        name: "AI Mastery Certificate Program",
        issued: "2026-05-24",
        id: "XW5R4YSC",
        pdf: pdf("ai-mastery-program"),
        courses: ["ChatGPT", "Claude", "Jasper AI", "Midjourney", "Lovable"],
      },
    ],
  },
  {
    key: "aiTools",
    title: { en: "AI Tools Mastery", bg: "Овладяване на AI инструменти" },
    items: [
      {
        name: "Master of Claude for Microsoft 365",
        issued: "2026-12-19",
        id: "OCMEAUS3",
        pdf: pdf("master-of-claude-for-microsoft-365"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "Master of Claude: Deep Dive",
        issued: "2026-08-28",
        id: "OXGCLU6F",
        pdf: pdf("master-of-claude-deep-dive"),
        length: { en: "5 hours", bg: "5 часа" },
      },
      {
        name: "Master of Stable Diffusion",
        issued: "2026-08-27",
        id: "XXUO6T5Q",
        pdf: pdf("master-of-stable-diffusion"),
        length: { en: "4 hours", bg: "4 часа" },
      },
      {
        name: "Master of Kling",
        issued: "2026-08-27",
        id: "2OAEL33Z",
        pdf: pdf("master-of-kling"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "Master of Canva AI",
        issued: "2026-08-26",
        id: "Q36OBIYF",
        pdf: pdf("master-of-canva-ai"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "Master of Omni",
        issued: "2026-08-26",
        id: "LUNBOH3O",
        pdf: pdf("master-of-omni"),
        length: { en: "4 hours", bg: "4 часа" },
      },
      {
        name: "Master of Perplexity",
        issued: "2026-08-19",
        id: "N3UCNQVQ",
        pdf: pdf("master-of-perplexity"),
        length: { en: "5 hours", bg: "5 часа" },
      },
      {
        name: "Master of DeepSeek",
        issued: "2026-08-16",
        id: "TKE3O4AQ",
        pdf: pdf("master-of-deepseek"),
        length: { en: "5 hours", bg: "5 часа" },
      },
      {
        name: "Master of Gemini",
        issued: "2026-08-11",
        id: "YFRHCPJA",
        pdf: pdf("master-of-gemini"),
        length: { en: "4 hours", bg: "4 часа" },
      },
      {
        name: "Master of Claude Code",
        issued: "2026-08-07",
        id: "ZBUXNO3Q",
        pdf: pdf("master-of-claude-code"),
        length: { en: "2 hours", bg: "2 часа" },
      },
      {
        name: "Master of Claude for Excel",
        issued: "2026-08-06",
        id: "CIH4FLHA",
        pdf: pdf("master-of-claude-for-excel"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "Master of Jasper AI",
        issued: "2026-05-24",
        id: "HNBGSEXZ",
        pdf: pdf("master-of-jasper-ai"),
        length: { en: "5 hours", bg: "5 часа" },
      },
      {
        name: "Master of Lovable",
        issued: "2026-05-15",
        id: "VHNM6OZO",
        pdf: pdf("master-of-lovable"),
        length: { en: "4 hours", bg: "4 часа" },
      },
      {
        name: "Master of Midjourney",
        issued: "2026-05-04",
        id: "TDW5S3OA",
        pdf: pdf("master-of-midjourney"),
        length: { en: "6 hours", bg: "6 часа" },
      },
      {
        name: "Master of Claude",
        issued: "2026-04-23",
        id: "c2aef50c-3c0e-483c-83d9-c2ed956e1f6c",
        pdf: pdf("master-of-claude"),
        length: { en: "5 hours", bg: "5 часа" },
      },
    ],
  },
  {
    key: "aiSkills",
    title: { en: "Skills with AI", bg: "Умения с AI" },
    items: [
      {
        name: "AI in Design",
        issued: "2026-08-27",
        id: "Y4EDKIUJ",
        pdf: pdf("ai-in-design"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "No-Code Websites and Apps",
        issued: "2026-08-09",
        id: "LMIAWOZR",
        pdf: pdf("no-code-websites-and-apps"),
        length: { en: "2 hours", bg: "2 часа" },
      },
      {
        name: "Master of Communicating with AI",
        issued: "2026-08-06",
        id: "JWZNMKKW",
        pdf: pdf("master-of-communicating-with-ai"),
        length: { en: "2 hours", bg: "2 часа" },
      },
      {
        name: "Turbocharge Your Productivity with AI",
        issued: "2026-08-02",
        id: "JEWX2MLA",
        pdf: pdf("turbocharge-your-productivity-with-ai"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "Land Jobs with AI",
        issued: "2026-07-31",
        id: "F5PUJWID",
        pdf: pdf("land-jobs-with-ai"),
        length: { en: "2 hours", bg: "2 часа" },
      },
      {
        name: "Build a Strong Portfolio with AI",
        issued: "2026-07-30",
        id: "2GBIQJJB",
        pdf: pdf("build-a-strong-portfolio-with-ai"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "Managing Personal Finances with AI",
        issued: "2026-07-12",
        id: "HSL45WUH",
        pdf: pdf("managing-personal-finances-with-ai"),
        length: { en: "3 hours", bg: "3 часа" },
      },
    ],
  },
  {
    key: "challenges",
    title: { en: "Challenges", bg: "Предизвикателства" },
    items: [
      {
        name: "Junior AI Challenge",
        issued: "2026-09-11",
        id: "HJJYRA7L",
        pdf: pdf("junior-ai-challenge"),
        length: { en: "28 days", bg: "28 дни" },
      },
      {
        name: "28-Day Claude Mastery Plan",
        issued: "2026-09-02",
        id: "J5L5Y4AN",
        pdf: pdf("28-day-claude-mastery-plan"),
        length: { en: "28 days", bg: "28 дни" },
      },
      {
        name: "No Code Challenge",
        issued: "2026-09-02",
        id: "YIQJJYLV",
        pdf: pdf("no-code-challenge"),
        length: { en: "14 days", bg: "14 дни" },
      },
      {
        name: "14-Day AI Side Gigs Challenge",
        issued: "2026-09-02",
        id: "TZENWV5Q",
        pdf: pdf("14-day-ai-side-gigs-challenge"),
        length: { en: "14 days", bg: "14 дни" },
      },
      {
        name: "2025 28-Day AI Challenge",
        issued: "2026-08-23",
        id: "VMJUCEZP",
        pdf: pdf("2025-28-day-ai-challenge"),
        length: { en: "28 days", bg: "28 дни" },
      },
      {
        name: "7-Day Claude Beginner Challenge",
        issued: "2026-08-06",
        id: "KJ47KMR6",
        pdf: pdf("7-day-claude-beginner-challenge"),
        length: { en: "7 days", bg: "7 дни" },
      },
    ],
  },
  {
    key: "business",
    title: { en: "Business Certificates", bg: "Бизнес сертификати" },
    items: [
      {
        name: "AI for HR",
        issued: "2026-12-30",
        id: "D454C6WR",
        pdf: pdf("ai-for-hr"),
        length: { en: "1 hour", bg: "1 час" },
      },
      {
        name: "AI for CFOs",
        issued: "2026-12-28",
        id: "ZV5DA7EB",
        pdf: pdf("ai-for-cfos"),
        length: { en: "2 hours", bg: "2 часа" },
      },
      {
        name: "AI-Powered Real Estate",
        issued: "2026-08-28",
        id: "JEG2CL3Q",
        pdf: pdf("ai-powered-real-estate"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "AI-Powered Creative Income",
        issued: "2026-08-27",
        id: "DDYSLVR3",
        pdf: pdf("ai-powered-creative-income"),
        length: { en: "2 hours", bg: "2 часа" },
      },
      {
        name: "Boost Your Sales with AI",
        issued: "2026-08-21",
        id: "FYYMLVEI",
        pdf: pdf("boost-your-sales-with-ai"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "AI for Product Development",
        issued: "2026-08-16",
        id: "N6ZML6IU",
        pdf: pdf("ai-for-product-development"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "AI for Business Operations",
        issued: "2026-08-13",
        id: "NZWLDEQE",
        pdf: pdf("ai-for-business-operations"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "AI Essentials for Project Managers",
        issued: "2026-08-13",
        id: "5UCQQK3S",
        pdf: pdf("ai-essentials-for-project-managers"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "AI for Accountants",
        issued: "2026-08-12",
        id: "CMQE3QTG",
        pdf: pdf("ai-for-accountants"),
        length: { en: "3 hours", bg: "3 часа" },
      },
      {
        name: "AI Side Hustle",
        issued: "2026-08-10",
        id: "YUCZDJRJ",
        pdf: pdf("ai-side-hustle"),
        length: { en: "2 hours", bg: "2 часа" },
      },
    ],
  },
  {
    key: "social",
    title: { en: "Social Media Certificates", bg: "Сертификати за социални мрежи" },
    items: [
      {
        name: "AI in SMM",
        issued: "2026-08-25",
        id: "2CIFEFUN",
        pdf: pdf("ai-in-smm"),
        length: { en: "4 hours", bg: "4 часа" },
      },
      {
        name: "AI Social Influence & Blogging",
        issued: "2026-08-25",
        id: "B2K33HDL",
        pdf: pdf("ai-social-influence-blogging"),
        length: { en: "4 hours", bg: "4 часа" },
      },
    ],
  },
  {
    key: "marketing",
    title: { en: "Marketing Certificates", bg: "Маркетинг сертификати" },
    items: [
      {
        name: "AI Copywriting",
        issued: "2026-08-25",
        id: "MIVHAFAS",
        pdf: pdf("ai-copywriting"),
        length: { en: "4 hours", bg: "4 часа" },
      },
      {
        name: "AI Performance Marketing",
        issued: "2026-08-23",
        id: "KU2I4XOY",
        pdf: pdf("ai-performance-marketing"),
        length: { en: "5 hours", bg: "5 часа" },
      },
      {
        name: "AI for SEO",
        issued: "2026-08-23",
        id: "SZRCWLPU",
        pdf: pdf("ai-for-seo"),
        length: { en: "4 hours", bg: "4 часа" },
      },
      {
        name: "Marketing Your Business with AI",
        issued: "2026-08-22",
        id: "UUFIALBW",
        pdf: pdf("marketing-your-business-with-ai"),
        length: { en: "3 hours", bg: "3 часа" },
      },
    ],
  },
];
