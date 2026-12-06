import { EducationPrograms } from "@/components/EducationPrograms";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, Container, Eyebrow, Reveal, Section, Tag } from "@/components/primitives";
import { en } from "@/content/en";
import { cvUrl, site } from "@/content/site";
import { SocialLinks } from "@/components/SocialLinks";
import { CaseStudyCard } from "@/components/CaseStudyCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: en.meta.home.title },
      { name: "description", content: en.meta.home.description },
      { property: "og:title", content: en.meta.home.title },
      { property: "og:description", content: en.meta.home.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, lang } = useLang();
  const featured = t.studies.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-44 sm:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-primary), transparent 65%)" }}
        />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <Eyebrow>{t.home.eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-semibold sm:text-6xl">
              {site.name} — {t.home.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.home.supporting}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {t.home.skillLine.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink to="/case-studies">{t.cta.caseStudies}</ButtonLink>
              <ButtonLink href={cvUrl(lang)} variant="ghost">
                {t.cta.cv}
              </ButtonLink>
            </div>
            <ul className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:gap-x-5">
              {t.home.credibility.map((item, i) => (
                <li key={item} className="flex items-center gap-3">
                  {i > 0 ? (
                    <span aria-hidden className="hidden h-1 w-1 rounded-full bg-border sm:block" />
                  ) : null}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={site.portraitUrl}
            alt={t.about.photoAlt}
            width={320}
            height={320}
            className="order-first aspect-square w-40 rounded-full shadow-[0_0_80px_-20px_var(--color-primary)] sm:w-48 lg:order-last lg:w-80"
          />
        </Container>
      </section>

      {/* Short about */}
      <Section className="border-t border-border/60">
        <Reveal>
          <h2 className="max-w-2xl text-2xl font-semibold sm:text-3xl">
            {t.home.shortAbout.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {t.home.shortAbout.body}
          </p>
          <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {t.home.shortAbout.steps.map((s, i) => (
              <li
                key={s}
                className="relative flex flex-col gap-3 rounded-lg border border-border bg-surface p-4"
              >
                <span className="font-mono text-xs text-primary-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-snug font-medium text-foreground">{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <ButtonLink to="/about" variant="ghost">
              {t.cta.approach}
            </ButtonLink>
          </div>
        </Reveal>
      </Section>

      {/* Featured case studies */}
      <Section className="border-t border-border/60">
        <Eyebrow>{t.home.featured.label}</Eyebrow>
        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{t.home.featured.title}</h2>
        <div className="mt-10 space-y-4">
          {featured.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 60}>
              <CaseStudyCard cs={cs} maxTags={3} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink to="/case-studies" variant="ghost">
            {t.cta.caseStudies}
          </ButtonLink>
        </div>
      </Section>

      {/* Expertise */}
      <Section className="border-t border-border/60">
        <Eyebrow>{t.home.expertise.label}</Eyebrow>
        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{t.home.expertise.title}</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.expertise.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 50}>
              <div className="h-full rounded-lg border border-border bg-surface p-5">
                <h3 className="text-sm font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section className="border-t border-border/60">
        <Eyebrow>{t.home.projects.label}</Eyebrow>
        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{t.home.projects.title}</h2>
        <Reveal>
          <div className="mt-10 rounded-xl border border-primary/50 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-primary)_14%,transparent),transparent_60%)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <p className="label-mono text-primary-soft">{t.home.clients.label}</p>
            </div>
            <h3 className="mt-3 text-xl font-semibold">{t.home.clients.title}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t.home.clients.body}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.home.clients.items.map((c) => (
                <li key={c.name} className="rounded-lg border border-border bg-surface p-4">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {c.industry} · {c.period}
                  </p>
                  <p className="mt-2 text-sm text-foreground/90">{c.scope}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">{t.home.clients.note}</p>
          </div>
        </Reveal>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {t.projects.items.map((p, i) => (
            <Reveal key={p.title} delay={i * 50}>
              <div className="h-full rounded-lg border border-border bg-surface p-5">
                <p className="label-mono text-primary-soft">{p.kind}</p>
                <h3 className="mt-2 text-sm font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                {p.outputs?.length ? (
                  <p className="mt-3 font-mono text-[11px] tracking-wide text-muted-foreground">
                    {p.outputs.join(" · ")}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink to="/projects" variant="ghost">
            {t.cta.projectsWork}
          </ButtonLink>
        </div>
      </Section>

      {/* Learning */}
      <Section className="border-t border-border/60">
        <Eyebrow>{t.home.learning.label}</Eyebrow>
        <div className="mt-3">
          <EducationPrograms />
        </div>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {t.home.learning.body}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {t.home.learning.items.map((c) => (
            <Tag key={c}>{c}</Tag>
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink to="/certifications" variant="ghost">
            {t.cta.viewAll}
          </ButtonLink>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="border-t border-border/60">
        <div className="rounded-xl border border-border bg-surface p-8 sm:p-12">
          <h2 className="text-2xl font-semibold sm:text-3xl">{t.home.finalCta.title}</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t.home.finalCta.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/contact">{t.cta.letsWork}</ButtonLink>
          </div>
          <SocialLinks className="mt-6" />
        </div>
      </Section>
    </>
  );
}
