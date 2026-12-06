import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { PageHeader, Reveal, Section, Tag } from "@/components/primitives";
import { en } from "@/content/en";

export const Route = createFileRoute("/case-studies/")({
  head: () => ({
    meta: [
      { title: en.meta.caseStudies.title },
      { name: "description", content: en.meta.caseStudies.description },
      { property: "og:title", content: en.meta.caseStudies.title },
      { property: "og:description", content: en.meta.caseStudies.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudiesIndex,
});

function CaseStudiesIndex() {
  const { t } = useLang();

  return (
    <>
      <PageHeader title={t.caseStudiesPage.title} intro={t.caseStudiesPage.intro} />

      <Section>
        <p className="max-w-2xl rounded-lg border border-border bg-surface p-5 text-sm leading-relaxed text-muted-foreground">
          {t.caseStudiesPage.note}
        </p>

        <div className="mt-10 space-y-12">
          {(["digital", "analytics"] as const).map((theme) => (
            <section key={theme}>
              <h2 className="label-mono text-primary">{t.caseStudiesPage.themes[theme]}</h2>
              <div className="mt-4 space-y-4">
                {t.studies
                  .filter((cs) => cs.theme === theme)
                  .map((cs, i) => (
                    <Reveal key={cs.slug} delay={i * 50}>
                      <Link
                        to="/case-studies/$slug"
                        params={{ slug: cs.slug }}
                        className="group block rounded-lg border border-border bg-surface p-6 transition-colors hover:border-primary/60"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <span className="label-mono text-primary">
                            {cs.num} · {cs.date}
                          </span>
                          <span className="text-xs text-muted-foreground group-hover:text-foreground">
                            {t.cta.readCase} →
                          </span>
                        </div>
                        <h3 className="mt-3 text-lg font-semibold">{cs.title}</h3>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {cs.subtitle}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {cs.tags.map((tag) => (
                            <Tag key={tag}>{tag}</Tag>
                          ))}
                        </div>
                      </Link>
                    </Reveal>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
