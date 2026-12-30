import type { ReactNode } from "react";

/** A collapsible folder for the work from one course module: title, a short line,
 *  the module's courses as chips, an optional link, a count, and the cards inside.
 *  `nested` is for a folder inside another folder; `hideChipsWhenOpen` avoids showing the
 *  same chips twice when the folders inside list them too. */
export function ModuleFolder({
  title,
  subtitle,
  chips,
  link,
  count,
  nested = false,
  hideChipsWhenOpen = false,
  children,
}: {
  title: string;
  subtitle?: string;
  chips: string[];
  link?: { label: string; href: string } | undefined;
  count: string;
  nested?: boolean;
  hideChipsWhenOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details
      className={`rounded-lg border border-border bg-surface open:border-primary/40 ${nested ? "mt-4 first:mt-0" : "mt-8"}`}
    >
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex items-start gap-3">
          <span
            aria-hidden
            className="mt-1 text-primary-soft transition-transform [details[open]>summary_&]:rotate-90"
          >
            ▸
          </span>
          <span>
            <span className="block text-lg font-semibold text-foreground">{title}</span>
            {subtitle ? (
              <span className="mt-1 block text-xs text-muted-foreground">{subtitle}</span>
            ) : null}
            <span
              className={`mt-3 flex flex-wrap gap-2 ${hideChipsWhenOpen ? "[details[open]>summary_&]:hidden" : ""}`}
            >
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
