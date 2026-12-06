import { EducationPrograms } from "@/components/EducationPrograms";
import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, Eyebrow, PageHeader, Reveal, Section } from "@/components/primitives";
import { en } from "@/content/en";
import { site } from "@/content/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: en.meta.about.title },
      { name: "description", content: en.meta.about.description },
      { property: "og:title", content: en.meta.about.title },
      { property: "og:description", content: en.meta.about.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: site.portraitUrl },
      { name: "twitter:image", content: site.portraitUrl },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useLang();

  return (
    <>
      <PageHeader eyebrow={t.home.eyebrow} title={t.about.title} intro={t.about.intro} />

      <Section>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_260px] md:gap-14">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">{t.about.whoTitle}</h2>
            {t.about.who.map((p) => (
              <p key={p} className="text-base leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
          <div className="order-first md:order-last">
            <img
              src={site.portraitUrl}
              alt={t.about.photoAlt}
              className="w-full max-w-[260px] rounded-xl border border-border object-cover"
              width={520}
              height={650}
            />
          </div>
        </div>
      </Section>

      <Section className="border-t border-border/60">
        <Eyebrow>{t.home.shortAbout.title}</Eyebrow>
        <h2 className="mt-3 text-2xl font-semibold">{t.about.thinkTitle}</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {t.about.thinkBody}
        </p>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.process.map((step, i) => (
            <Reveal key={step} delay={i * 40}>
              <li className="flex h-full items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3">
                <span className="font-mono text-[11px] text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-foreground">{step}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-border/60">
        <h2 className="text-2xl font-semibold">{t.about.journeyTitle}</h2>
        <div className="mt-4 max-w-2xl space-y-4">
          {t.about.journey.map((p) => (
            <p key={p} className="text-base leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border/60">
        <EducationPrograms />
        <h2 className="mt-10 text-2xl font-semibold">{t.about.educationTitle}</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {t.about.education}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/cv" variant="ghost">
            {t.about.educationLink}
          </ButtonLink>
          <ButtonLink to="/certifications" variant="ghost">
            {t.nav.certifications}
          </ButtonLink>
        </div>
      </Section>

      <Section className="border-t border-border/60">
        <div className="rounded-xl border border-border bg-surface p-8 sm:p-12">
          <h2 className="text-2xl font-semibold">{t.about.closing}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to="/case-studies">{t.cta.caseStudies}</ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              {t.cta.contact}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
