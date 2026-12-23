export type Block =
  | { t: "p"; text: string }
  | { t: "lead"; text: string }
  | { t: "quote"; text: string }
  | { t: "callout"; label: string; text: string }
  | { t: "list"; items: string[] }
  | { t: "stats"; items: { value: string; label: string }[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "cards"; items: { title: string; body: string; meta?: string }[] }
  | { t: "flow"; items: { title: string; body?: string }[] }
  | { t: "twoCol"; cols: { title: string; items: string[] }[] }
  | { t: "keyValue"; title?: string; rows: { k: string; v: string }[] }
  | { t: "media"; items: MediaItem[] }
  /** Before/after slider; image paths relative to public/files/, same aspect ratio. */
  | {
      t: "compare";
      before: { src: string; alt: string; label: string };
      after: { src: string; alt: string; label: string };
      hint: string;
      caption?: string;
    };

/** Image paths are relative to public/files/; Drive videos are embedded by file id. */
export type MediaItem =
  | {
      kind: "image";
      src: string;
      alt: string;
      caption?: string;
      wide?: boolean;
      phone?: boolean;
      /** Click opens the image full size in a lightbox. */
      zoom?: boolean;
      /** Logo on a white background: shown in a padded white card. */
      logo?: boolean;
    }
  | { kind: "drive"; id: string; title: string; caption?: string };

export type Section = {
  label: string;
  title: string;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  num: string;
  date: string;
  theme: "digital" | "analytics";
  kind: "academic" | "concept";
  scope: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  tags: string[];
  projectType: string;
  projectStatus: string;
  role: string;
  tools: string;
  /** Optional hero details: the core goal and the key deliverables. */
  goal?: string;
  deliverables?: string[];
  pdf: "portfolio" | "meta";
  sections: Section[];
  takeaways: string[];
  closing: string;
};

export type Meta = { title: string; description: string };

export type Dict = {
  langLabel: string;
  nav: {
    home: string;
    about: string;
    caseStudies: string;
    projects: string;
    cv: string;
    contact: string;
    certifications: string;
    menu: string;
  };
  cta: {
    caseStudies: string;
    work: string;
    cv: string;
    contact: string;
    letsWork: string;
    viewFull: string;
    next: string;
    viewAll: string;
    readCase: string;
    approach: string;
    projectsWork: string;
  };
  common: {
    projectType: string;
    projectStatus: string;
    role: string;
    tools: string;
    takeaways: string;
    overview: string;
    email: string;
    linkedin: string;
  };
  home: {
    eyebrow: string;
    headline: string;
    supporting: string;
    skillLine: string[];
    credibility: string[];
    shortAbout: { title: string; body: string; steps: string[] };
    featured: { label: string; title: string };
    expertise: {
      label: string;
      title: string;
      items: { title: string; body: string }[];
    };
    projects: { label: string; title: string };
    clients: {
      label: string;
      title: string;
      body: string;
      note: string;
      items: {
        name: string;
        industry: string;
        scope: string;
        period: string;
        /** Marks an own project (e.g. personal brand) shown next to clients, not counted as one. */
        tag?: string;
        url?: string;
      }[];
    };
    learning: { label: string; title: string; body: string; items: string[] };
    finalCta: { title: string; body: string };
  };
  about: {
    title: string;
    intro: string;
    whoTitle: string;
    who: string[];
    thinkTitle: string;
    thinkBody: string;
    process: string[];
    journeyTitle: string;
    journey: string[];
    educationTitle: string;
    education: string;
    educationLink: string;
    closing: string;
    photoAlt: string;
  };
  caseStudiesPage: {
    title: string;
    intro: string;
    note: string;
    themes: { digital: string; analytics: string };
    kinds: { academic: string; concept: string };
    scopeLabel: string;
  };
  studies: CaseStudy[];
  projects: {
    title: string;
    distinction: string;
    items: {
      title: string;
      kind: string;
      body: string;
      outputs?: string[];
      links?: { label: string; to: string }[];
    }[];
  };
  cv: {
    title: string;
    role: string;
    location: string;
    summaryTitle: string;
    summary: string;
    skillsTitle: string;
    skillGroups: { title: string; items: string[] }[];
    softSkillsLabel: string;
    softSkills: string[];
    experienceTitle: string;
    experience: {
      role: string;
      org: string;
      period: string;
      place: string;
      hard: string;
      soft: string;
    }[];
    projectsTitle: string;
    projects: string[];
    educationTitle: string;
    education: { title: string; org: string; period: string; note?: string }[];
    certsTitle: string;
    certsNote: string;
    languagesTitle: string;
    languages: { name: string; level: string; note?: string }[];
    extrasTitle: string;
    extras: string[];
  };
  certifications: {
    title: string;
    intro: string;
    featuredTitle: string;
    verify: string;
    categories: {
      title: string;
      /** Shown as a collapsible folder, with this line under the title. */
      folder?: string;
      items: { name: string; meta: string; url?: string; note?: string }[];
    }[];
  };
  contact: {
    title: string;
    intro: string;
    name: string;
    email: string;
    message: string;
    send: string;
    directTitle: string;
    note: string;
    validation: { name: string; email: string; message: string };
    success: string;
    photoAlt: string;
  };
  footer: { rights: string; built: string };
  meta: {
    home: Meta;
    about: Meta;
    caseStudies: Meta;
    projects: Meta;
    cv: Meta;
    certifications: Meta;
    contact: Meta;
  };
};
