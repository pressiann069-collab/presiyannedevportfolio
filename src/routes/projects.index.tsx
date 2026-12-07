import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { ClientWork } from "@/components/ClientWork";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, PageHeader, Reveal, Section } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { en } from "@/content/en";
import { portfolioProjects } from "@/content/portfolio";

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

// One page for all work: case studies, campaigns and analyses.
const filters = ["all", "case-studies", "video", "copywriting", "data"] as const;
type Filter = (typeof filters)[number];

function Projects() {
  const { t, lang } = useLang();
  const isBg = lang === "bg";
  const [filter, setFilter] = useState<Filter>("all");
  const show = (f: Filter) => filter === "all" || filter === f;

  const label: Record<Filter, string> = isBg
    ? {
        all: "Всички",
        "case-studies": "Кейс стъдита",
        video: "Видео",
        copywriting: "Копирайтинг",
        data: "Анализ на данни",
      }
    : {
        all: "All",
        "case-studies": "Case Studies",
        video: "Video",
        copywriting: "Copywriting",
        data: "Data Analysis",
      };

  const groups = [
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
      id: "data" as const,
      category: "Data Analytics",
      title: isBg ? "Анализ на данни — Excel, части 1 и 2" : "Data Analysis — Excel, Parts 1 & 2",
    },
  ];

  return (
    <>
      <PageHeader title={t.projects.title} intro={t.projects.distinction} />

      <Section>
        <div
          className="mb-12 flex flex-wrap gap-2"
          role="group"
          aria-label={isBg ? "Категория проекти" : "Project Category"}
        >
          {filters.map((f) => (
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

        {show("case-studies") && (
          <section id="case-studies" className="mb-16 scroll-mt-24">
            <h2 className="text-2xl font-semibold">{label["case-studies"]}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t.caseStudiesPage.note}
            </p>
            <div className="mt-8 space-y-10">
              {(["digital", "analytics"] as const).map((theme) => (
                <div key={theme}>
                  <h3 className="label-mono text-primary-soft">
                    {t.caseStudiesPage.themes[theme]}
                  </h3>
                  <div className="mt-4 space-y-4">
                    {t.studies
                      .filter((cs) => cs.theme === theme)
                      .map((cs, i) => (
                        <Reveal key={cs.slug} delay={i * 50}>
                          <CaseStudyCard cs={cs} />
                        </Reveal>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {groups
          .filter((g) => show(g.id))
          .map((g) => (
            <section key={g.id} id={g.id} className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-semibold">{g.title}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {portfolioProjects
                  .filter((p) => p.category === g.category)
                  .map((project) => {
                    const p = project[lang];
                    return (
                      <article
                        key={project.slug}
                        className="flex flex-col rounded-lg border border-border bg-surface p-6"
                      >
                        <h3 className="text-lg font-semibold">{p.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {p.summary}
                        </p>
                        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                          {p.type}
                        </p>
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
            </section>
          ))}

        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/contact">{t.cta.contact}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
