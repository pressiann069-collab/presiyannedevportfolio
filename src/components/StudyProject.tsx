import { BlockRenderer } from "@/components/BlockRenderer";
import { ButtonLink, Container, Eyebrow, Reveal, Section, Tag } from "@/components/primitives";
import type { StudyPage } from "@/content/studies/solBor";

/** Project page for a data case study (sections of blocks, like a case study page). */
export function StudyProject({
  c,
  title,
  backLabel,
  pdf,
}: {
  c: StudyPage;
  title: string;
  backLabel: string;
  pdf?: string | undefined;
}) {
  return (
    <>
      <header className="border-b border-border/60 pt-28 pb-12 sm:pt-36 sm:pb-16">
        <Container>
          <p className="label-mono">{c.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {c.subtitle}
          </p>
          {c.headline.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {c.headline.map((h) => (
                <div key={h.value} className="rounded-lg border border-border bg-surface p-5">
                  <p className="font-display text-4xl font-semibold text-foreground">{h.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{h.label}</p>
                </div>
              ))}
            </div>
          ) : null}
          <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {c.meta.map(([k, v]) => (
              <div key={k} className="bg-surface p-4">
                <dt className="label-mono text-primary-soft">{k}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            {c.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          {pdf || c.links?.length ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {pdf ? (
                <ButtonLink href={pdf} variant="ghost">
                  {c.pdfLabel}
                </ButtonLink>
              ) : null}
              {c.links?.map(([l, u]) => (
                <ButtonLink key={u} href={u} variant="ghost">
                  {l} ↗
                </ButtonLink>
              ))}
            </div>
          ) : null}
        </Container>
      </header>

      <Section>
        <p className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">
          {c.status}
        </p>
        <div className="mt-14 space-y-16">
          {c.sections.map((sec) => (
            <Reveal key={sec.label}>
              <article>
                <Eyebrow>{sec.label}</Eyebrow>
                <h2 className="mt-3 mb-6 text-2xl font-semibold sm:text-3xl">{sec.title}</h2>
                <BlockRenderer blocks={sec.blocks} />
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-primary/40 bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-semibold">{c.closingTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.closing}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {pdf ? (
              <ButtonLink href={pdf} variant="ghost">
                {c.pdfLabel}
              </ButtonLink>
            ) : null}
            <ButtonLink to="/contact">{c.ctaLabel}</ButtonLink>
          </div>
        </div>

        <div className="mt-12">
          <ButtonLink to="/projects" variant="ghost">
            ← {backLabel}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
