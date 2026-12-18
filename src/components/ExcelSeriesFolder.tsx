import { Link } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink } from "@/components/primitives";
import { EXCEL_PART_PREFIX as PREFIX, isExcelPart, portfolioProjects } from "@/content/portfolio";

/** Excel Data Analysis Parts as one collapsible folder, newest part first: short description, PDF button,
 *  and the title links to the part's page on this site. */
export function ExcelSeriesFolder() {
  const { lang } = useLang();
  const bg = lang === "bg";
  const parts = portfolioProjects
    .filter((p) => isExcelPart(p.slug))
    .map((p) => ({ p, n: Number(p.slug.slice(PREFIX.length)) }))
    .sort((a, b) => b.n - a.n); // newest (highest part) first
  if (!parts.length) return null;

  return (
    <details className="group mt-6 rounded-lg border border-border bg-surface open:border-primary/40">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex items-start gap-3">
          <span
            aria-hidden
            className="mt-1 text-primary-soft transition-transform group-open:rotate-90"
          >
            ▸
          </span>
          <span>
            <span className="block text-lg font-semibold text-foreground">
              {bg ? "Excel анализ на данни — серия" : "Excel Data Analysis Series"}
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
              {bg
                ? "Един набор от 32 672 обяви за работа с данни за 2023 г., анализиран в Excel: от формулите и Power Pivot до готово интерактивно табло за заплати."
                : "One 2023 dataset of 32,672 data-job postings analysed in Excel, from core formulas and Power Pivot to a finished interactive salary dashboard."}
            </span>
          </span>
        </span>
        <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
          {bg ? `${parts.length} части` : `${parts.length} parts`}
        </span>
      </summary>
      <ol className="divide-y divide-border/70 border-t border-border/70">
        {parts.map(({ p: project, n }) => {
          const c = project[lang];
          const topic = c.title.replace(/^[^—]*—\s*/, "").replace(/\s*\([^)]*\)\s*$/, "");
          return (
            <li
              key={project.slug}
              className="grid gap-4 px-6 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div>
                <p className="label-mono text-primary-soft">{bg ? `Част ${n}` : `Part ${n}`}</p>
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="mt-1 inline-block font-semibold text-foreground underline-offset-4 hover:text-primary-soft hover:underline"
                >
                  {topic} →
                </Link>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
              </div>
              {project.pdf ? (
                <ButtonLink href={project.pdf} variant="ghost">
                  {bg ? "Виж PDF" : "View PDF"}
                </ButtonLink>
              ) : null}
            </li>
          );
        })}
      </ol>
    </details>
  );
}
