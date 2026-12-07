import { ButtonLink, Container, Section, Tag } from "@/components/primitives";
import type { VideoCase, VideoMedia } from "@/content/videoCase";

function Media({ media, c, title }: { media: VideoMedia; c: VideoCase; title: string }) {
  if (media.kind === "prompt") {
    return (
      <div className="flex aspect-[9/16] w-full max-w-[300px] items-center justify-center rounded-xl border border-dashed border-border bg-surface p-6 text-center">
        <p className="text-sm leading-relaxed text-muted-foreground">{c.labels.promptNote}</p>
      </div>
    );
  }
  return (
    <div className="w-full max-w-[300px]">
      <div className="aspect-[9/16] overflow-hidden rounded-xl border border-border bg-black">
        <iframe
          src={`https://drive.google.com/file/d/${media.id}/preview`}
          title={title}
          allow="autoplay; fullscreen"
          loading="lazy"
          className="h-full w-full"
        />
      </div>
      <a
        href={`https://drive.google.com/file/d/${media.id}/view`}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-block text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        {c.labels.openDrive} ↗
      </a>
    </div>
  );
}

export function VideoCaseStudy({
  c,
  eyebrow,
  title,
  backLabel,
}: {
  c: VideoCase;
  eyebrow: string;
  title: string;
  backLabel: string;
}) {
  return (
    <>
      <header className="border-b border-border/60 pt-28 pb-12 sm:pt-36 sm:pb-16">
        <Container>
          <p className="label-mono">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {c.subtitle}
          </p>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {c.meta.map(([k, v]) => (
              <div key={k} className="bg-surface p-4">
                <dt className="label-mono text-primary-soft">{k}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            {c.labels.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </Container>
      </header>

      <Section>
        <h2 className="text-2xl font-semibold">{c.briefTitle}</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">{c.brief}</p>

        <div className="mt-16 space-y-20">
          {c.tasks.map((task, i) => (
            <article
              key={task.title}
              className="grid gap-10 border-t border-border/60 pt-12 lg:grid-cols-[minmax(0,1fr)_300px]"
            >
              <div>
                <p className="label-mono text-primary-soft">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-2xl font-semibold">{task.title}</h2>
                <p className="mt-2 font-mono text-xs tracking-wide text-muted-foreground">
                  {task.format}
                </p>

                <h3 className="mt-8 text-sm font-semibold tracking-wide uppercase">
                  {c.labels.did}
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  {task.did.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                {task.quotes ? (
                  <dl className="mt-5 space-y-2 rounded-lg border border-border bg-surface p-4 text-sm">
                    {task.quotes.map(([k, q]) => (
                      <div key={k} className="grid gap-1 sm:grid-cols-[90px_1fr]">
                        <dt className="label-mono text-primary-soft">{k}</dt>
                        <dd className="text-foreground/90 italic">{q}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                <h3 className="mt-8 text-sm font-semibold tracking-wide uppercase">
                  {c.labels.why}
                </h3>
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {task.why.map(([lead, text]) => (
                    <li key={lead}>
                      <span className="font-medium text-foreground">{lead}</span> {text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center lg:justify-end">
                <Media media={task.media} c={c} title={task.title} />
              </div>
            </article>
          ))}
        </div>

        <section className="mt-20 rounded-xl border border-primary/40 bg-surface p-6 sm:p-10">
          <h2 className="text-2xl font-semibold">{c.promptTitle}</h2>
          <blockquote className="mt-6 rounded-lg border border-border bg-background/60 p-5 font-mono text-[13px] leading-relaxed text-foreground/90">
            {c.prompt}
          </blockquote>
          <h3 className="mt-8 text-sm font-semibold tracking-wide uppercase">{c.promptWhyTitle}</h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            {c.promptWhy.map(([lead, text]) => (
              <li key={lead} className="border-l-2 border-primary/60 pl-4">
                <span className="font-medium text-foreground">{lead}</span> {text}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold">{c.closingTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {c.closing}
          </p>
          <div className="mt-8">
            <ButtonLink to="/contact">{c.ctaLabel}</ButtonLink>
            <p className="mt-3 text-sm text-muted-foreground">{c.ctaSub}</p>
          </div>
        </section>

        <div className="mt-12">
          <ButtonLink to="/projects" variant="ghost">
            ← {backLabel}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
