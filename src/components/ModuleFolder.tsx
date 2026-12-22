import type { ReactNode } from "react";

/** A collapsible folder for the work from one course module: title, a short line,
 *  the module's courses as chips, an optional link, a count, and the cards inside. */
export function ModuleFolder({
  title,
  subtitle,
  chips,
  link,
  count,
  children,
}: {
  title: string;
  subtitle: string;
  chips: string[];
  link?: { label: string; href: string } | undefined;
  count: string;
  children: ReactNode;
}) {
  return (
    <details className="group mt-8 rounded-lg border border-border bg-surface open:border-primary/40">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex items-start gap-3">
          <span
            aria-hidden
            className="mt-1 text-primary-soft transition-transform group-open:rotate-90"
          >
            ▸
          </span>
          <span>
            <span className="block text-lg font-semibold text-foreground">{title}</span>
            <span className="mt-1 block text-xs text-muted-foreground">{subtitle}</span>
            <span className="mt-3 flex flex-wrap gap-2">
              {chips.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-border px-2.5 py-0.5 text-xs text-foreground/90"
                >
                  {m}
                </span>
              ))}
            </span>
          </span>
        </span>
        <span className="flex items-center gap-3">
          {link ? (
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs text-primary-soft underline-offset-4 hover:underline"
            >
              {link.label} ↗
            </a>
          ) : null}
          <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
            {count}
          </span>
        </span>
      </summary>
      <div className="border-t border-border/70 p-4 sm:p-6">{children}</div>
    </details>
  );
}
