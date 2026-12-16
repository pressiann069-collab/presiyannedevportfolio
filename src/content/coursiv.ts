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
};
export type CoursivFolder = {
  key: "programs" | "challenges" | "business" | "social" | "marketing";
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
      },
      {
        name: "Claude-Powered SMM Program",
        issued: "2026-08-25",
        id: "WAO345ZF",
        pdf: pdf("claude-powered-smm-program"),
      },
      {
        name: "AI Mastery Certificate Program",
        issued: "2026-05-24",
        id: "XW5R4YSC",
        pdf: pdf("ai-mastery-program"),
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
