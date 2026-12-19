import { useLang } from "@/components/LanguageContext";
import { Reveal } from "@/components/primitives";
import { cn } from "@/lib/utils";

/** Current client work (Social Media Management & Content). Placeholders live in en.ts / bg.ts → home.clients. */
export function ClientWork({ className }: { className?: string }) {
  const { t } = useLang();
  return (
    <Reveal>
      <div
        className={cn(
          "rounded-xl border border-primary/50 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-primary)_14%,transparent),transparent_60%)] p-6 sm:p-8",
          className,
        )}
      >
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
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.clients.items.map((c) => (
            <li key={c.name} className="rounded-lg border border-border bg-surface p-4">
              {c.tag ? (
                <span className="label-mono mb-2 inline-block rounded-full border border-primary/40 px-2 py-0.5 text-primary-soft">
                  {c.tag}
                </span>
              ) : null}
              <p className="text-sm font-semibold">
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline-offset-4 hover:text-primary-soft hover:underline"
                  >
                    {c.name} ↗
                  </a>
                ) : (
                  c.name
                )}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {[c.industry, c.period].filter(Boolean).join(" · ")}
              </p>
              <p className="mt-2 text-sm text-foreground/90">{c.scope}</p>
            </li>
          ))}
        </ul>
        {t.home.clients.note ? (
          <p className="mt-4 text-xs text-muted-foreground">{t.home.clients.note}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
