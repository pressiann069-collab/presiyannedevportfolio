import { file } from "@/content/site";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AiAgents } from "@/components/AiAgents";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { ClientWork } from "@/components/ClientWork";
import {
  DbtSeriesFolder,
  ExcelSeriesFolder,
  PowerBiSeriesFolder,
} from "@/components/ExcelSeriesFolder";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, PageHeader, Reveal, Section } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { en } from "@/content/en";
import {
  AI_CONTENT_MODULE,
  AI_FUNDAMENTALS_PROJECTS,
  isAiFundamentals,
  isAiContentModule,
  isMarketingFundamentals,
  isSeriesPart,
  portfolioProjects,
  splitIntoCaseFolders,
  type PortfolioProject,
} from "@/content/portfolio";
import { ModuleFolder } from "@/components/ModuleFolder";
import { programs } from "@/content/education";
import { MarketingFundamentalsFolder } from "@/components/MarketingFundamentalsFolder";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: en.meta.projects.title },
      { name: "description", content: en.meta.projects.description },
      { property: "og:title", content: en.meta.projects.title },
      { property: "og:description", content: en.meta.projects.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

// One page for all work. Sections and items are ordered newest first.
const filters = [
  "all",
  "case-studies",
  "agents",
  "practice",
  "video",
  "copywriting",
  "ai",
  "data",
] as const;
type Filter = (typeof filters)[number];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "Jul 2026" -> "2026-07" so dates sort as text. */
function monthKey(date: string) {
  const [m = "", y = ""] = date.split(" ");
  return `${y}-${String(months.indexOf(m) + 1).padStart(2, "0")}`;
}

function Projects() {
  const { t, lang } = useLang();
  const isBg = lang === "bg";
  const [filter, setFilter] = useState<Filter>("all");
  const show = (f: Filter) => filter === "all" || filter === f;

  const label: Record<Filter, string> = isBg
    ? {
        all: "Всички",
        "case-studies": "Дигитален маркетинг",
        agents: "AI агенти",
        practice: "Казуси и практика",
        video: "Видео",
        copywriting: "Копирайтинг",
        ai: "Проекти с AI",
        data: "Анализ на данни",
      }
    : {
        all: "All",
        "case-studies": "Digital Marketing",
        agents: "AI Agents",
        practice: "Case Practice",
        video: "Video",
        copywriting: "Copywriting",
        ai: "AI Projects",
        data: "Data Analysis",
      };

  /** Case-practice series: each becomes a folder in the "Case Practice" section, newest case first.
   *  Every ten cases get their own folder inside it. `chips` holds one skill list per ten cases:
   *  the first for 001–010, the second for 011–020, and so on. */
  const practiceSeries = [
    {
      category: "Strategic Marketing",
      title: "Strategic Marketing",
      chips: isBg
        ? [
            [
              "Комуникация с клиенти",
              "Ценообразуване",
              "Квалифициране на клиенти",
              "Конфликт на интереси",
              "Задържане на клиенти",
              "Бранд на клиента",
              "Стратегия за аудиторията",
              "Проверка на данните",
              "Управление на репутацията",
            ],
            ["Риск от платформата", "Микс от канали"],
          ]
        : [
            [
              "Client communication",
              "Pricing",
              "Sales qualification",
              "Conflicts of interest",
              "Client retention",
              "Client brand strategy",
              "Audience strategy",
              "Data verification",
              "Reputation management",
            ],
            ["Platform risk", "Channel mix"],
          ],
      noun: isBg ? ["казус", "казуса"] : ["case", "cases"],
    },
    {
      category: "Business Mastery",
      title: "Business Mastery",
      chips: isBg
        ? [
            [
              "Локално SEO",
              "Намерение при търсене",
              "Задържане на клиенти",
              "Търсене по име",
              "Повече запитвания",
              "Процес на продажба",
              "ROI и CLV",
            ],
          ]
        : [
            [
              "Local SEO",
              "Search intent",
              "Customer retention",
              "Branded search",
              "Lead conversion",
              "Sales pipeline",
              "ROI & CLV",
            ],
          ],
      noun: isBg ? ["казус", "казуса"] : ["case", "cases"],
    },
    {
      category: "Profit Systems",
      title: "Profit Systems",
      chips: isBg
        ? [
            [
              "Контент стратегия",
              "Проучване на аудиторията",
              "Обхват и влияние",
              "Създаване на оферта",
              "Работа с възражения",
              "Печеливш растеж",
              "Контролирани тестове",
              "Икономика на единица",
            ],
          ]
        : [
            [
              "Content strategy",
              "Audience research",
              "Reach vs influence",
              "Offer design",
              "Objection handling",
              "Profitable growth",
              "Controlled testing",
              "Unit economics",
            ],
          ],
      noun: isBg ? ["система", "системи"] : ["system", "systems"],
    },
  ];

  const groups = [
    {
      // Short simulated cases, one folder per series (Strategic Marketing, Business Mastery, …).
      id: "practice" as const,
      category: "Case Practice",
      title: isBg ? "Казуси и практика" : "Case Practice",
    },
    {
      id: "video" as const,
      category: "Video Editing",
      title: isBg ? "Видео монтаж и AI видео" : "Video Editing & AI Video",
    },
    {
      id: "copywriting" as const,
      category: "Copywriting",
      title: isBg ? "Копирайтинг и креативни кампании" : "Copywriting & Creative Campaigns",
    },
    {
      id: "ai" as const,
      category: "AI/Automation",
      title: isBg ? "Проекти с AI" : "AI Projects",
    },
    {
      id: "data" as const,
      category: "Data Analytics",
      title: isBg ? "Анализ на данни" : "Data Analysis",
    },
  ];

  /** Shown on the page: not a series part and not inside a module folder. */
  const visible = (p: PortfolioProject) =>
    !isSeriesPart(p.slug) && !isAiContentModule(p.slug) && !isAiFundamentals(p.slug);

  const newestStudy =
    en.studies
      .filter((cs) => cs.theme === "digital")
      .map((cs) => monthKey(cs.date))
      .sort()
      .at(-1) ?? "";
  const sections = [
    { id: "case-studies" as const, newest: newestStudy },
    { id: "agents" as const, newest: "2026-12" },
    ...groups
      // A section with nothing left to show (e.g. all its work sits in a module folder) is hidden.
      .filter(
        (g) =>
          g.id === "data" ||
          g.id === "ai" /* holds the AI Fundamentals folder */ ||
          (g.id === "practice" &&
            practiceSeries.some((sr) =>
              portfolioProjects.some((p) => p.category === sr.category),
            )) ||
          portfolioProjects.some((p) => p.category === g.category && visible(p)),
      )
      .map((g) => ({
        id: g.id,
        newest:
          portfolioProjects
            .filter((p) => p.category === g.category)
            .map((p) => p.date)
            .sort()
            .at(-1) ?? "",
      })),
  ]
    // Digital marketing comes first (my specialism), then the live AI agents; data analysis always closes the page.
    .sort(
      (a, b) =>
        Number(b.id === "case-studies") - Number(a.id === "case-studies") ||
        Number(b.id === "agents") - Number(a.id === "agents") ||
        Number(b.id === "practice") - Number(a.id === "practice") ||
        Number(a.id === "data") - Number(b.id === "data") ||
        b.newest.localeCompare(a.newest),
    );
  const ordered: Filter[] = ["all", ...sections.map((x) => x.id)];

  const projectCard = (project: PortfolioProject) => {
    const p = project[lang];
    return (
      <article
        key={project.slug}
        className="flex flex-col rounded-lg border border-border bg-surface p-6"
      >
        {project.cover ? (
          <img
            src={file(project.cover[lang])}
            alt=""
            loading="lazy"
            className="mb-5 aspect-video w-full rounded-md border border-border object-cover"
          />
        ) : null}
        {project.badge ? (
          <span className="label-mono mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-amber-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
            {project.badge[lang]}
          </span>
        ) : null}
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{p.type}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {project.pdf ? (
            <>
              <ButtonLink to="/projects/$slug" params={{ slug: project.slug }} variant="ghost">
                {isBg ? "Виж проекта" : "View Project"} →
              </ButtonLink>
              <ButtonLink href={project.pdf}>{p.cta}</ButtonLink>
            </>
          ) : (
            <ButtonLink to="/projects/$slug" params={{ slug: project.slug }}>
              {p.cta} →
            </ButtonLink>
          )}
        </div>
      </article>
    );
  };

  const projectGrid = (category: string) => {
    const items = portfolioProjects
      .filter((p) => p.category === category && visible(p))
      .sort((x, y) => y.date.localeCompare(x.date));
    if (!items.length) return null;
    return <div className="mt-6 grid gap-4 md:grid-cols-2">{items.map(projectCard)}</div>;
  };

  const aiModule = programs.find((x) => x.id === "ai-content");
  const aiContentFolder = (
    <ModuleFolder
      title="AI Content Creation for Social Media · SoftUni Digital"
      subtitle={
        isBg
          ? "Модул от 3 курса · Canva with AI беше последният"
          : "A three-course module · Canva with AI was the last one"
      }
      chips={["CapCut", "TikTok Marketing", "Canva with AI"]}
      link={
        aiModule && "url" in aiModule
          ? { label: isBg ? "Модулът" : "Module", href: aiModule.url }
          : undefined
      }
      count={isBg ? "3 проекта" : "3 projects"}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {AI_CONTENT_MODULE.projects
          .map((slug) => portfolioProjects.find((p) => p.slug === slug))
          .filter((p): p is PortfolioProject => Boolean(p))
          .map(projectCard)}
      </div>
      <div className="mt-4 space-y-4">
        {t.studies
          .filter((cs) => (AI_CONTENT_MODULE.studies as readonly string[]).includes(cs.slug))
          .map((cs) => (
            <CaseStudyCard key={cs.slug} cs={cs} />
          ))}
      </div>
    </ModuleFolder>
  );

  const aiFundamentalsFolder = (
    <ModuleFolder
      title="AI Fundamentals · SoftUni AI"
      subtitle={
        isBg
          ? "Апр – Ноем 2026 · модул от 7 курса, завършен · курсовите проекти"
          : "Apr – Nov 2026 · seven-course module, completed · the course projects"
      }
      chips={[
        "Prompt Engineering",
        "AI Automation",
        "AI Privacy, Security and Regulations",
        "AI for Images, Video and Audio",
        "AI for Education and Self-Education",
        "AI for Data Analysis",
        "Implementing AI in Business",
      ]}
      link={{
        label: isBg ? "Учебна програма" : "Curriculum",
        href: "https://ai.softuni.bg/curriculum",
      }}
      count={
        isBg
          ? `${AI_FUNDAMENTALS_PROJECTS.length} проекта`
          : `${AI_FUNDAMENTALS_PROJECTS.length} projects`
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        {AI_FUNDAMENTALS_PROJECTS.map((slug) => portfolioProjects.find((p) => p.slug === slug))
          .filter((p): p is PortfolioProject => Boolean(p))
          .map(projectCard)}
      </div>
    </ModuleFolder>
  );

  const practiceFolders = (
    <>
      {practiceSeries.map((sr) => {
        const items = portfolioProjects
          .filter((p) => p.category === sr.category)
          .sort((x, y) => y.date.localeCompare(x.date));
        const latest = items[0];
        if (!latest) return null;
        const { loose, folders } = splitIntoCaseFolders(items);
        const pad = (n: number) => String(n).padStart(3, "0");
        return (
          <ModuleFolder
            key={sr.category}
            title={sr.title}
            subtitle={`${isBg ? "Последен" : "Latest"}: ${latest[lang].title}`}
            chips={[...new Set(sr.chips.flat())]}
            hideChipsWhenOpen={folders.length > 0}
            count={`${items.length} ${items.length === 1 ? sr.noun[0] : sr.noun[1]}`}
          >
            {loose.length ? (
              <div className="grid gap-4 md:grid-cols-2">{loose.map(projectCard)}</div>
            ) : null}
            {folders.map((f) => (
              <ModuleFolder
                key={f.from}
                nested
                title={`${sr.title} ${pad(f.from)}\u2060–\u2060${pad(f.to)}`} // word joiners: no break in the range
                chips={sr.chips[f.index] ?? []}
                count={`${f.items.length} ${sr.noun[1]}`}
              >
                <div className="grid gap-4 md:grid-cols-2">{f.items.map(projectCard)}</div>
              </ModuleFolder>
            ))}
          </ModuleFolder>
        );
      })}
    </>
  );

  return (
    <>
      <PageHeader title={t.projects.title} intro={t.projects.distinction} />

      <Section>
        <div
          className="mb-12 flex flex-wrap gap-2"
          role="group"
          aria-label={isBg ? "Категория проекти" : "Project Category"}
        >
          {ordered.map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              className="min-h-11 h-auto whitespace-normal"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {label[f]}
            </Button>
          ))}
        </div>

        {filter === "all" && <ClientWork className="mb-16" />}

        {sections
          .filter((sec) => show(sec.id))
          .map((sec) => {
            if (sec.id === "case-studies")
              return (
                <section id="case-studies" className="mb-16 scroll-mt-24">
                  <h2 className="text-2xl font-semibold">{label["case-studies"]}</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {t.caseStudiesPage.note}
                  </p>
                  {/* Newest first: the AI content module (Dec 2026), then other projects and case studies. */}
                  {aiContentFolder}
                  {projectGrid("Digital Marketing")}
                  <div className="mt-8 space-y-4">
                    {t.studies
                      .filter(
                        (cs) =>
                          cs.theme === "digital" &&
                          !isMarketingFundamentals(cs.slug) &&
                          !isAiContentModule(cs.slug),
                      )
                      .map((cs, i) => (
                        <Reveal key={cs.slug} delay={i * 50}>
                          <CaseStudyCard cs={cs} />
                        </Reveal>
                      ))}
                  </div>
                  <MarketingFundamentalsFolder />
                </section>
              );
            if (sec.id === "agents") return <AiAgents key="agents" title={label.agents} />;
            const g = groups.find((x) => x.id === sec.id)!;
            return (
              <section key={g.id} id={g.id} className="mb-16 scroll-mt-24">
                <h2 className="text-2xl font-semibold">{g.title}</h2>
                {g.id === "data" ? (
                  <div className="mt-6 space-y-4">
                    {t.studies
                      .filter((cs) => cs.theme === "analytics" && !isMarketingFundamentals(cs.slug))
                      .map((cs) => (
                        <CaseStudyCard key={cs.slug} cs={cs} />
                      ))}
                  </div>
                ) : null}
                {g.id === "data" ? (
                  <>
                    <DbtSeriesFolder />
                    <PowerBiSeriesFolder />
                    <ExcelSeriesFolder />
                  </>
                ) : null}
                {g.id === "ai" ? aiFundamentalsFolder : null}
                {g.id === "practice" ? practiceFolders : null}
                {projectGrid(g.category)}
              </section>
            );
          })}

        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/contact">{t.cta.contact}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
