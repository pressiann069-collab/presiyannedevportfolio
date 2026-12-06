import { EducationPrograms } from "@/components/EducationPrograms";
import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, Container, Eyebrow, Reveal, Section, Tag } from "@/components/primitives";
import { en } from "@/content/en";
import { cvUrl, site } from "@/content/site";
import { SocialLinks } from "@/components/SocialLinks";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: en.meta.cv.title },
      { name: "description", content: en.meta.cv.description },
      { property: "og:title", content: en.meta.cv.title },
      { property: "og:description", content: en.meta.cv.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CV,
});

function CV() {
  const { t, lang } = useLang();
  const c = t.cv;

  return (
    <>
      <header className="border-b border-border/60 pt-28 pb-12 sm:pt-36 sm:pb-16">
        <Container>
          <Eyebrow>{c.role}</Eyebrow>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{site.name}</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {c.location} · {site.email} · {site.phone}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href={cvUrl(lang)}>{t.cta.cv}</ButtonLink>
            <SocialLinks />
          </div>
        </Container>
      </header>

      <Section>
        <h2 className="text-2xl font-semibold">{c.summaryTitle}</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {c.summary}
        </p>
      </Section>

      <Section className="border-t border-border/60">
        <h2 className="text-2xl font-semibold">{c.skillsTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {c.skillGroups.map((g) => (
            <div key={g.title} className="rounded-lg border border-border bg-surface p-5">
              <h3 className="text-sm font-semibold">{g.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <Tag key={i}>{i}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <p className="label-mono">{c.softSkillsLabel}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {c.softSkills.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </Section>

      <Section className="border-t border-border/60">
        <h2 className="text-2xl font-semibold">{c.experienceTitle}</h2>
        <div className="mt-8 space-y-4">
          {c.experience.map((e, i) => (
            <Reveal key={`${e.org}-${e.period}`} delay={i * 40}>
              <article className="rounded-lg border border-border bg-surface p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold">
                    {e.role} · {e.org}
                  </h3>
                  <span className="font-mono text-[11px] text-muted-foreground">{e.period}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{e.place}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{e.hard}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.soft}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border/60">
        <h2 className="text-2xl font-semibold">{c.projectsTitle}</h2>
        <ul className="mt-6 space-y-3">
          {c.projects.map((p) => (
            <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-border/60">
        <EducationPrograms />
        <h2 className="mt-10 text-2xl font-semibold">{c.educationTitle}</h2>
        <div className="mt-8 space-y-4">
          {c.education.map((e) => (
            <div key={e.title} className="rounded-lg border border-border bg-surface p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold">{e.title}</h3>
                <span className="font-mono text-[11px] text-muted-foreground">{e.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{e.org}</p>
              {e.note ? <p className="mt-3 text-sm text-muted-foreground">{e.note}</p> : null}
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border/60">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">{c.certsTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.certsNote}</p>
            <div className="mt-6">
              <ButtonLink to="/certifications" variant="ghost">
                {t.cta.viewAll}
              </ButtonLink>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{c.languagesTitle}</h2>
            <ul className="mt-4 space-y-3">
              {c.languages.map((l) => (
                <li key={l.name} className="text-sm text-muted-foreground">
                  <span className="text-foreground">{l.name}</span> — {l.level}
                  {l.note ? <span className="block text-xs">{l.note}</span> : null}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-sm font-semibold">{c.extrasTitle}</h3>
            <ul className="mt-2 space-y-1">
              {c.extras.map((x) => (
                <li key={x} className="text-sm text-muted-foreground">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
