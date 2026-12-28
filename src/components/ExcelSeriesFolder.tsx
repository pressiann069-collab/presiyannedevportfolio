import { Link } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink } from "@/components/primitives";
import {
  DBT_PART_PREFIX,
  EXCEL_PART_PREFIX,
  POWER_BI_PART_PREFIX,
  portfolioProjects,
} from "@/content/portfolio";

type Text = { en: string; bg: string };

/** A series (e.g. Excel, Power BI or dbt parts) as one collapsible folder, newest part first:
 *  short description, PDF button, and the title links to the part's page on this site.
 *  `bonusPart` is the part number labelled "Bonus" instead of "Part N". */
function SeriesFolder({
  prefix,
  title,
  intro,
  bonusPart,
}: {
  prefix: string;
  title: Text;
  intro: Text;
  bonusPart?: number;
}) {
  const { lang } = useLang();
  const bg = lang === "bg";
  const parts = portfolioProjects
    .filter((p) => p.slug.startsWith(prefix))
    .map((p) => ({ p, n: Number(p.slug.slice(prefix.length)) }))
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
            <span className="block text-lg font-semibold text-foreground">{title[lang]}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
              {intro[lang]}
            </span>
          </span>
        </span>
        <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
          {bg
            ? `${parts.length} ${parts.length === 1 ? "част" : "части"}`
            : `${parts.length} ${parts.length === 1 ? "part" : "parts"}`}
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
                <p className="label-mono text-primary-soft">
                  {n === bonusPart ? (bg ? "Бонус" : "Bonus") : bg ? `Част ${n}` : `Part ${n}`}
                </p>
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

export function ExcelSeriesFolder() {
  return (
    <SeriesFolder
      prefix={EXCEL_PART_PREFIX}
      title={{ en: "Excel Data Analysis Series", bg: "Excel анализ на данни — серия" }}
      intro={{
        en: "One 2023 dataset of 32,672 data-job postings analysed in Excel, from core formulas and Power Pivot to two finished capstone projects.",
        bg: "Един набор от 32 672 обяви за работа с данни за 2023 г., анализиран в Excel: от формулите и Power Pivot до два готови финални проекта.",
      }}
    />
  );
}

export function PowerBiSeriesFolder() {
  return (
    <SeriesFolder
      prefix={POWER_BI_PART_PREFIX}
      title={{ en: "Power BI Data Analysis Series", bg: "Power BI анализ на данни — серия" }}
      intro={{
        en: "The same job-postings analysis scaled up in Power BI: 478,895 postings from 2024, a star-schema model, DAX measures and executive dashboards.",
        bg: "Същият анализ на обявите, разширен в Power BI: 478 895 обяви за 2024 г., звезден модел, DAX мерки и табла за ръководство.",
      }}
    />
  );
}

export function DbtSeriesFolder() {
  return (
    <SeriesFolder
      prefix={DBT_PART_PREFIX}
      bonusPart={5}
      title={{ en: "dbt for Data Analysis Series", bg: "dbt за анализ на данни — серия" }}
      intro={{
        en: "A year of job postings turned into tested, documented tables: from a local dbt project on DuckDB to a star schema of 491,140 jobs and a nightly pipeline on Databricks.",
        bg: "Една година обяви за работа, превърната в тествани и документирани таблици: от локален dbt проект с DuckDB до звезден модел от 491 140 обяви и нощен процес в Databricks.",
      }}
    />
  );
}
