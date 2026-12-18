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
  /** For a program: the courses completed to earn it, as listed in the Coursiv app.
   *  Lessons and hours only where the app screenshot shows them. */
  courses?: { name: string; lessons?: number; hours?: number }[];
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
        name: "AI Content and Social Media Program",
        issued: "2026-08-25",
        id: "627MPIUJ",
        pdf: pdf("ai-content-social-media-program"),
        courses: [
          { name: "Jasper AI", lessons: 10, hours: 5 },
          { name: "Midjourney", lessons: 13, hours: 6 },
          { name: "AI Copywriting", lessons: 12, hours: 4 },
          { name: "AI Social Influence & Blogging", lessons: 10, hours: 4 },
          { name: "AI in SMM", lessons: 10, hours: 4 },
        ],
      },
      {
        name: "Claude-Powered SMM Program",
        issued: "2026-08-25",
        id: "WAO345ZF",
        pdf: pdf("claude-powered-smm-program"),
        courses: [
          { name: "Claude", lessons: 10, hours: 5 },
          { name: "AI in SMM", lessons: 10, hours: 4 },
          { name: "AI Copywriting", lessons: 12, hours: 4 },
          { name: "AI Social Influence & Blogging", lessons: 10, hours: 4 },
          { name: "Marketing Your Business with AI" },
        ],
      },
      {
        name: "AI Mastery Certificate Program",
        issued: "2026-05-24",
        id: "XW5R4YSC",
        pdf: pdf("ai-mastery-program"),
        courses: [
          { name: "ChatGPT", lessons: 13, hours: 6 },
          { name: "Claude", lessons: 10, hours: 5 },
          { name: "Jasper AI", lessons: 10, hours: 5 },
          { name: "Midjourney", lessons: 13, hours: 6 },
          { name: "Lovable", hours: 4 },
        ],
      },
    ],
  },
  {
    key: "aiTools",
    title: { en: "AI Tools Mastery", bg: "Овладяване на AI инструменти" },
    items: [
      {
        name: "Master of Stable Diffusion",
        issued: "2026-08-27",
        id: "XXUO6T5Q",
        pdf: pdf("master-of-stable-diffusion"),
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
        name: "Master of Communicating with AI",
        issued: "2026-08-06",
        id: "JWZNMKKW",
        pdf: pdf("master-of-communicating-with-ai"),
        length: { en: "2 hours", bg: "2 часа" },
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
  { key: "challenges", title: { en: "Challenges", bg: "Предизвикателства" }, items: [] },
  { key: "business", title: { en: "Business Certificates", bg: "Бизнес сертификати" }, items: [] },
  {
    key: "social",
    title: { en: "Social Media Certificates", bg: "Сертификати за социални мрежи" },
    items: [],
  },
  {
    key: "marketing",
    title: { en: "Marketing Certificates", bg: "Маркетинг сертификати" },
    items: [],
  },
];
