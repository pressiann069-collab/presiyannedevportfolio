import { ButtonLink, Container, Section, Tag } from "@/components/primitives";
import { file } from "@/content/site";
import type { VideoCase, VideoMedia } from "@/content/videoCase";

function Media({ media, c, title }: { media: VideoMedia; c: VideoCase; title: string }) {
  if (media.kind === "image") {
    return (
      <img
        src={file(media.src)}
        alt={media.alt}
        loading="lazy"
        className="h-auto w-full self-start rounded-xl border border-border bg-surface"
      />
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

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((f, i) => (
        <span key={f} className="flex items-center gap-2">
          {i > 0 ? <span className="text-muted-foreground">→</span> : null}
          <span className="rounded bg-primary/15 px-2 py-1 font-mono text-xs text-primary-soft">
            {f}
          </span>
        </span>
      ))}
    </div>
  );
}

export function VideoCaseStudy({
  c,
  eyebrow,
  title,
  backLabel,
  pdf,
}: {
  c: VideoCase;
  eyebrow: string;
  title: string;
  backLabel: string;
  pdf?: string | undefined;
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
          {pdf ? (
            <div className="mt-8">
              <ButtonLink href={pdf} variant="ghost">
                {c.labels.pdf}
              </ButtonLink>
            </div>
          ) : null}
        </Container>
      </header>

      <Section>
        <p className="label-mono text-primary-soft">{c.overviewLabel}</p>
        <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{c.overviewTitle}</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
          {c.overview}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {c.pillars.map(([t, b]) => (
            <div key={t} className="rounded-lg border border-border bg-surface p-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b}</p>
            </div>
          ))}
        </div>
        <p className="label-mono mt-8 text-primary-soft">{c.toolsLabel}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {c.tools.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-16 space-y-20">
          {c.tasks.map((task) => (
            <article
              key={task.title}
              className="grid gap-10 border-t border-border/60 pt-12 lg:grid-cols-[minmax(0,1fr)_300px]"
            >
              <div className="min-w-0">
                <p className="label-mono text-primary-soft">{task.label}</p>
                <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{task.title}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {task.badges.map((b) => (
                    <Tag key={b}>{b}</Tag>
                  ))}
                </div>

                {task.notes.map(([k, v]) => (
                  <div key={k} className="mt-6 rounded-lg border border-border bg-surface p-5">
                    <p className="label-mono text-primary-soft">{k}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{v}</p>
                  </div>
                ))}

                {task.stills && !task.focus ? (
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {task.stills.map((s) => (
                      <figure key={s.src}>
                        <img
                          src={file(s.src)}
                          alt={s.label}
                          loading="lazy"
                          className="aspect-[9/16] w-full rounded-lg border border-border object-cover"
                        />
                        <figcaption className="mt-2 text-xs leading-snug">
                          <span className="font-medium text-foreground">{s.label}</span>
                          {s.note ? (
                            <span className="block text-muted-foreground">{s.note}</span>
                          ) : null}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : null}

                {task.flow ? (
                  <div className="mt-6 rounded-lg border border-border bg-surface p-5">
                    {task.flowTitle ? (
                      <p className="label-mono mb-3 text-primary-soft">{task.flowTitle}</p>
                    ) : null}
                    <Chips items={task.flow} />
                    {task.flowText ? (
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {task.flowText}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {task.focus && task.stills ? (
                  <div className="mt-6 grid gap-5 rounded-lg border border-primary/40 bg-surface p-5 sm:grid-cols-[auto_1fr] sm:items-center">
                    <div className="flex items-center gap-3">
                      {task.stills.map((s, i) => (
                        <figure key={s.src} className="flex items-center gap-3">
                          {i > 0 ? <span className="text-primary-soft">→</span> : null}
                          <div>
                            <img
                              src={file(s.src)}
                              alt={s.label}
                              loading="lazy"
                              className="aspect-[9/16] w-24 rounded-lg border border-border object-cover sm:w-28"
                            />
                            <figcaption className="label-mono mt-1 text-center">
                              {s.label}
                            </figcaption>
                          </div>
                        </figure>
                      ))}
                    </div>
                    <div>
                      <p className="label-mono text-primary-soft">{task.focus.label}</p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                        {task.focus.text}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        <span className="font-medium text-primary-soft">{task.focus.useLabel}</span>{" "}
                        {task.focus.use}
                      </p>
                    </div>
                  </div>
                ) : null}

                {task.quotes ? (
                  <div className="mt-6">
                    {task.quotesTitle ? (
                      <p className="label-mono mb-3 text-primary-soft">{task.quotesTitle}</p>
                    ) : null}
                    <div className="space-y-3">
                      {task.quotes.map(([k, q]) => (
                        <div
                          key={k}
                          className="rounded-lg border border-border border-l-2 border-l-primary/70 bg-surface p-4"
                        >
                          <p className="label-mono text-primary-soft">{k}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{q}</p>
                        </div>
                      ))}
                    </div>
                    {task.quotesNote ? (
                      <p className="mt-3 font-mono text-xs text-muted-foreground">
                        {task.quotesNote}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {task.why ? (
                  <div className="mt-6 rounded-lg border border-border bg-surface p-5">
                    {task.whyTitle ? (
                      <p className="label-mono text-primary-soft">{task.whyTitle}</p>
                    ) : null}
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {task.why.map(([lead, text]) => (
                        <li key={lead}>
                          <span className="font-medium text-foreground">{lead}</span> {text}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
              <div className="flex justify-center lg:justify-end">
                <Media media={task.media} c={c} title={task.title} />
              </div>
            </article>
          ))}
        </div>

        <section className="mt-20 rounded-xl border border-primary/40 bg-surface p-6 sm:p-10">
          <p className="label-mono text-primary-soft">{c.promptLabel}</p>
          <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{c.promptTitle}</h2>
          <div className="mt-6 space-y-3">
            {c.layers.map(([t, chips, why], i) => (
              <div
                key={t}
                className="rounded-lg border border-border border-l-2 border-l-primary/70 bg-background/60 p-4"
              >
                <h3 className="font-semibold">
                  {t} <span className="font-mono text-xs text-primary-soft">0{i + 1}</span>
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{chips}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">{why}</p>
              </div>
            ))}
          </div>
          <p className="label-mono mt-8 text-primary-soft">{c.promptIntro}</p>
          <blockquote className="mt-3 rounded-lg border border-border bg-background/60 p-5 font-mono text-[13px] leading-relaxed text-foreground/90">
            {c.prompt}
          </blockquote>
        </section>

        <section className="mt-20">
          <p className="label-mono text-primary-soft">{c.closingLabel}</p>
          <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{c.closingTitle}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {c.results.map(([badge, t, b]) => (
              <div key={t} className="rounded-lg border border-border bg-surface p-5">
                <span className="inline-block rounded-full bg-primary px-3 py-1 font-mono text-sm font-semibold text-primary-foreground">
                  {badge}
                </span>
                <h3 className="mt-3 font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-border bg-surface p-6 sm:p-8">
            <h3 className="text-xl font-semibold">{c.ctaTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.ctaText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {c.labels.related.map(([slug, name]) => (
                <ButtonLink key={slug} to="/case-studies/$slug" params={{ slug }} variant="ghost">
                  {name} →
                </ButtonLink>
              ))}
              {pdf ? (
                <ButtonLink href={pdf} variant="ghost">
                  {c.labels.pdf}
                </ButtonLink>
              ) : null}
              <ButtonLink to="/contact">{c.ctaLabel}</ButtonLink>
            </div>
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
