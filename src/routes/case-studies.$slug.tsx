import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BlockRenderer } from "@/components/BlockRenderer";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, Container, Eyebrow, Reveal, Section, Tag } from "@/components/primitives";
import { en } from "@/content/en";
import { KindBadge } from "@/components/CaseStudyCard";
import { caseStudyOrder, caseStudyPdfUrl } from "@/content/site";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    if (!caseStudyOrder.includes(params.slug as (typeof caseStudyOrder)[number])) {
      throw notFound();
    }
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const cs = en.studies.find((s) => s.slug === params.slug);
    if (!cs) {
      return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${cs.title} — Case Study | Presiyan Nedev`;
    return {
      meta: [
        { title },
        { name: "description", content: cs.subtitle },
        { property: "og:title", content: title },
        { property: "og:description", content: cs.subtitle },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { slug } = Route.useLoaderData();
  const { t, lang } = useLang();

  const index = t.studies.findIndex((s) => s.slug === slug);
  const cs = t.studies[index];
  if (!cs) return null;
  const next = t.studies[(index + 1) % t.studies.length];
  if (!next) return null;
  const pdfUrl = caseStudyPdfUrl(slug, lang);

  return (
    <>
      <header className="border-b border-border/60 pt-28 pb-12 sm:pt-36 sm:pb-16">
        <Container>
          <Link to="/projects" hash="case-studies" className="label-mono hover:text-foreground">
            ← {t.nav.projects}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="label-mono text-primary-soft">
              {cs.num} · {cs.date}
            </p>
            <KindBadge kind={cs.kind} />
          </div>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-5xl">{cs.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {cs.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {cs.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </Container>
      </header>

      <Section>
        <p className="mb-6 text-sm text-muted-foreground">
          {t.langLabel === "BG"
            ? "Учебна стратегическа и аналитична работа; предложените кампании и цели не са отчетени реални резултати."
            : "Educational strategy and analysis work; proposed campaigns and targets are not reported actual campaign results."}
        </p>
        <dl className="grid gap-5 rounded-lg border border-border bg-surface p-6 sm:grid-cols-2">
          <div>
            <dt className="label-mono">{t.common.projectType}</dt>
            <dd className="mt-1 text-sm text-foreground">{cs.projectType}</dd>
          </div>
          <div>
            <dt className="label-mono">{t.common.role}</dt>
            <dd className="mt-1 text-sm text-foreground">{cs.role}</dd>
          </div>
          <div>
            <dt className="label-mono">{t.common.tools}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{cs.tools}</dd>
          </div>
          <div>
            <dt className="label-mono">{t.common.projectStatus}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{cs.projectStatus}</dd>
          </div>
          {cs.goal ? (
            <div className="sm:col-span-2">
              <dt className="label-mono">{t.langLabel === "BG" ? "Основна цел" : "Core goal"}</dt>
              <dd className="mt-1 text-sm text-foreground">{cs.goal}</dd>
            </div>
          ) : null}
          {cs.deliverables?.length ? (
            <div className="sm:col-span-2">
              <dt className="label-mono">
                {t.langLabel === "BG" ? "Ключови резултати" : "Key deliverables"}
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {cs.deliverables.map((d) => (
                  <Tag key={d}>{d}</Tag>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-14 space-y-16">
          {cs.sections.map((sec) => (
            <Reveal key={sec.label + sec.title}>
              <article>
                <Eyebrow>{sec.label}</Eyebrow>
                <h2 className="mt-3 mb-6 text-2xl font-semibold sm:text-3xl">{sec.title}</h2>
                <BlockRenderer blocks={sec.blocks} />
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-semibold">{t.common.takeaways}</h2>
          <ul className="mt-5 space-y-3">
            {cs.takeaways.map((tk) => (
              <li key={tk} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                {tk}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-border/70 pt-6 text-base leading-relaxed text-foreground">
            {cs.closing}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {pdfUrl ? (
            <ButtonLink href={pdfUrl} variant="ghost">
              {t.cta.viewFull} (PDF)
            </ButtonLink>
          ) : null}
          <ButtonLink to="/contact">{t.cta.contact}</ButtonLink>
        </div>

        <Link
          to="/case-studies/$slug"
          params={{ slug: next.slug }}
          className="group mt-14 block rounded-lg border border-border bg-surface p-6 transition-colors hover:border-primary/60"
        >
          <span className="label-mono text-primary-soft">{t.cta.next}</span>
          <span className="mt-2 block text-lg font-semibold group-hover:text-foreground">
            {next.title}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">{next.oneLiner}</span>
        </Link>
      </Section>
    </>
  );
}
