import { CoursivCertificates } from "@/components/CoursivCertificates";
import { EducationPrograms } from "@/components/EducationPrograms";
import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, PageHeader, Reveal, Section } from "@/components/primitives";
import { en } from "@/content/en";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: en.meta.certifications.title },
      { name: "description", content: en.meta.certifications.description },
      { property: "og:title", content: en.meta.certifications.title },
      { property: "og:description", content: en.meta.certifications.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Certifications,
});

function Certifications() {
  const { t } = useLang();

  return (
    <>
      <PageHeader title={t.certifications.title} intro={t.certifications.intro} />

      <Section>
        <div className="mb-12">
          <EducationPrograms />
        </div>
        <div className="space-y-12">
          {t.certifications.categories.map((cat, i) => {
            const list = (
              <ul
                className={
                  cat.folder
                    ? "divide-y divide-border/70 border-t border-border/70"
                    : "mt-4 divide-y divide-border/70 rounded-lg border border-border bg-surface"
                }
              >
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.meta}</p>
                      {item.note ? (
                        <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
                      ) : null}
                    </div>
                    {item.url ? (
                      <ButtonLink href={item.url} variant="ghost">
                        {t.certifications.verify} →
                      </ButtonLink>
                    ) : null}
                  </li>
                ))}
              </ul>
            );
            return (
              <Reveal key={cat.title} delay={i * 40}>
                <section>
                  {cat.folder ? (
                    <details className="group rounded-lg border border-border bg-surface open:border-primary/40">
                      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                        <span className="flex items-start gap-3">
                          <span
                            aria-hidden
                            className="mt-0.5 text-primary-soft transition-transform group-open:rotate-90"
                          >
                            ▸
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-foreground">
                              {cat.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-muted-foreground">
                              {cat.folder}
                            </span>
                          </span>
                        </span>
                        <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                          {cat.items.length}
                        </span>
                      </summary>
                      {list}
                    </details>
                  ) : (
                    <>
                      <h2 className="label-mono text-primary-soft">{cat.title}</h2>
                      {list}
                    </>
                  )}
                </section>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-12">
            <CoursivCertificates />
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink to="/projects" hash="case-studies" variant="ghost">
            {t.cta.caseStudies}
          </ButtonLink>
          <ButtonLink to="/contact">{t.cta.contact}</ButtonLink>
        </div>
      </Section>
    </>
  );
}
