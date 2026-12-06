import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { useLang } from "@/components/LanguageContext";
import { PageHeader, Reveal, Section } from "@/components/primitives";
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
              <h2 className="label-mono text-primary-soft">{t.caseStudiesPage.themes[theme]}</h2>
              <div className="mt-4 space-y-4">
                {t.studies
                  .filter((cs) => cs.theme === theme)
                  .map((cs, i) => (
                    <Reveal key={cs.slug} delay={i * 50}>
                      <CaseStudyCard cs={cs} />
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
