import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, PageHeader, Reveal, Section } from "@/components/primitives";
import { en } from "@/content/en";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { filterPortfolio, portfolioCategories, type PortfolioCategory } from "@/content/portfolio";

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

function Projects() {
  const { t, lang } = useLang();
  const [category, setCategory] = useState<PortfolioCategory | "All">("All");
  const projects = filterPortfolio(category);
  const isBg = lang === "bg";
  const categoryLabel = (c: PortfolioCategory | "All") =>
    isBg
      ? {
          All: "Всички",
          "Digital Marketing": "Дигитален маркетинг",
          "Data Analytics": "Анализ на данни",
          Copywriting: "Копирайтинг",
          "AI/Automation": "AI/Автоматизации",
          "Video Editing": "Видео монтаж",
        }[c]
      : c;

  return (
    <>
      <PageHeader title={t.projects.title} intro={t.projects.distinction} />

      <Section>
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="group"
          aria-label={isBg ? "Категория проекти" : "Project Category"}
        >
          {(["All", ...portfolioCategories] as const).map((c) => (
            <Button
              key={c}
              variant={category === c ? "default" : "outline"}
              className="min-h-11 h-auto whitespace-normal"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {categoryLabel(c)}
            </Button>
          ))}
        </div>
        {(["Data Analytics", "Copywriting"] as const).map((group) => {
          const items = projects.filter((p) => p.category === group);
          if (!items.length) return null;
          return (
            <section key={group} className="mb-12">
              <h2 className="text-2xl font-semibold">
                {group === "Copywriting"
                  ? isBg
                    ? "Копирайтинг и креативни кампании"
                    : "Copywriting & Creative Campaigns"
                  : isBg
                    ? "Портфолио с анализи на данни — Части 1 и 2"
                    : "Data Analysis Portfolio — Parts 1 & 2"}
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {items.map((project) => {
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
                      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{p.type}</p>
                      <div className="mt-auto flex flex-wrap gap-3 pt-6">
                        <ButtonLink
                          to="/projects/$slug"
                          params={{ slug: project.slug }}
                          variant="ghost"
                        >
                          {isBg ? "Виж проекта" : "View Project"} →
                        </ButtonLink>
                        <ButtonLink href={project.pdf}>{p.cta}</ButtonLink>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
        {category === "Digital Marketing" && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold">{t.nav.caseStudies}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {t.studies.map((cs) => (
                <article key={cs.slug} className="rounded-lg border border-border bg-surface p-6">
                  <h3 className="text-lg font-semibold">{cs.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{cs.oneLiner}</p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {isBg
                      ? "Учебна стратегия и анализ — не реализирани клиентски кампании."
                      : "Educational strategy and analysis — not implemented client campaigns."}
                  </p>
                  <div className="mt-5">
                    <ButtonLink to="/case-studies/$slug" params={{ slug: cs.slug }} variant="ghost">
                      {t.cta.readCase} →
                    </ButtonLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
        {category === "Video Editing" && (
          <p className="mb-10 text-muted-foreground">
            {isBg
              ? "Придобит сертификат по CapCut; все още няма публикуван видео проект."
              : "CapCut certificate earned; no video project published yet."}{" "}
            <ButtonLink to="/certifications" variant="ghost">
              {t.cta.viewAll}
            </ButtonLink>
          </p>
        )}
        <div className="space-y-4">
          {t.projects.items
            .filter(
              (_, i) =>
                category === "All" ||
                (category === "AI/Automation" && i === 1) ||
                (category === "Digital Marketing" && i !== 1),
            )
            .map((p, i) => (
              <Reveal key={p.title} delay={i * 50}>
                <article className="rounded-lg border border-border bg-surface p-6">
                  <p className="label-mono text-primary-soft">{p.kind}</p>
                  <h2 className="mt-2 text-lg font-semibold">{p.title}</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                  {p.outputs?.length ? (
                    <p className="mt-4 font-mono text-[11px] tracking-wide text-muted-foreground">
                      {p.outputs.join(" · ")}
                    </p>
                  ) : null}
                  {p.links?.length ? (
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                      {p.links.map((l) => (
                        <Link
                          key={l.to}
                          to="/case-studies/$slug"
                          params={{ slug: l.to.split("/").pop() ?? "" }}
                          className="text-xs text-muted-foreground hover:text-foreground"
                        >
                          {l.label} →
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink to="/case-studies" variant="ghost">
            {t.cta.caseStudies}
          </ButtonLink>
          <ButtonLink to="/contact">{t.cta.contact}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
