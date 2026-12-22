import { file } from "@/content/site";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { ClientWork } from "@/components/ClientWork";
import { ExcelSeriesFolder, PowerBiSeriesFolder } from "@/components/ExcelSeriesFolder";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, PageHeader, Reveal, Section } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { en } from "@/content/en";
import { isMarketingFundamentals, isSeriesPart, portfolioProjects } from "@/content/portfolio";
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
  "decisions",
  "seo",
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
        decisions: "Бизнес решения",
        seo: "SEO одити",
        video: "Видео",
        copywriting: "Копирайтинг",
        ai: "Проекти с AI",
        data: "Анализ на данни",
      }
    : {
        all: "All",
        "case-studies": "Digital Marketing",
        decisions: "Business Decisions",
        seo: "SEO Audits",
        video: "Video",
        copywriting: "Copywriting",
        ai: "AI Projects",
        data: "Data Analysis",
      };

  const groups = [
    {
      id: "decisions" as const,
      category: "Business Decisions",
      title: isBg ? "Бизнес решения" : "Business Decisions",
    },
    {
      id: "seo" as const,
      category: "SEO Audits",
      title: isBg ? "SEO одити" : "SEO Audits",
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

  const newestStudy =
    en.studies
      .filter((cs) => cs.theme === "digital")
      .map((cs) => monthKey(cs.date))
      .sort()
      .at(-1) ?? "";
  const sections = [
    { id: "case-studies" as const, newest: newestStudy },
    ...groups.map((g) => ({
      id: g.id,
      newest:
        portfolioProjects
          .filter((p) => p.category === g.category)
          .map((p) => p.date)
          .sort()
          .at(-1) ?? "",
    })),
  ]
    // Digital marketing comes first (my specialism); data analysis always closes the page.
    .sort(
      (a, b) =>
        Number(b.id === "case-studies") - Number(a.id === "case-studies") ||
        Number(b.id === "decisions") - Number(a.id === "decisions") ||
        Number(b.id === "seo") - Number(a.id === "seo") ||
        Number(a.id === "data") - Number(b.id === "data") ||
        b.newest.localeCompare(a.newest),
    );
  const ordered: Filter[] = ["all", ...sections.map((x) => x.id)];

  const projectGrid = (category: string) => {
    const items = portfolioProjects.filter((p) => p.category === category && !isSeriesPart(p.slug));
    if (!items.length) return null;
    return (
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {portfolioProjects
          .filter((p) => p.category === category && !isSeriesPart(p.slug))
          .sort((x, y) => y.date.localeCompare(x.date))
          .map((project) => {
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
                      <ButtonLink
                        to="/projects/$slug"
                        params={{ slug: project.slug }}
                        variant="ghost"
                      >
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
          })}
      </div>
    );
  };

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
                  {/* Newer marketing projects (e.g. course tasks) come first, above the case studies. */}
                  {projectGrid("Digital Marketing")}
                  <div className="mt-8 space-y-4">
                    {t.studies
                      .filter((cs) => cs.theme === "digital" && !isMarketingFundamentals(cs.slug))
                      .map((cs, i) => (
                        <Reveal key={cs.slug} delay={i * 50}>
                          <CaseStudyCard cs={cs} />
                        </Reveal>
                      ))}
                  </div>
                  <MarketingFundamentalsFolder />
                </section>
              );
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
                    <PowerBiSeriesFolder />
                    <ExcelSeriesFolder />
                  </>
                ) : null}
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
