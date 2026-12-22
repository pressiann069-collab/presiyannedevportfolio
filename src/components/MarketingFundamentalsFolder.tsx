import { CaseStudyCard } from "@/components/CaseStudyCard";
import { useLang } from "@/components/LanguageContext";
import { certificateLinks } from "@/content/site";
import { MARKETING_FUNDAMENTALS_SLUGS } from "@/content/portfolio";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const key = (d: string) => {
  const [m = "", y = ""] = d.split(" ");
  return `${y}-${String(months.indexOf(m) + 1).padStart(2, "0")}`;
};

/** The six SoftUni Digital "Marketing Fundamentals" case studies, one per module, in one folder. */
export function MarketingFundamentalsFolder() {
  const { t, lang } = useLang();
  const bg = lang === "bg";
  const studies = t.studies
    .filter((cs) => (MARKETING_FUNDAMENTALS_SLUGS as readonly string[]).includes(cs.slug))
    .sort((a, b) => key(b.date).localeCompare(key(a.date)));
  if (!studies.length) return null;
  const modules = [
    "Content Marketing",
    "SEO",
    "Email Marketing",
    "Google Ads",
    "Facebook Marketing",
    "Google Analytics",
  ];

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
            <span className="block text-lg font-semibold text-foreground">
              Marketing Fundamentals · SoftUni Digital
            </span>
            <span className="mt-1 block text-xs text-muted-foreground">
              {bg
                ? "Яну – юли 2026 · по един кейс за всеки модул"
                : "Jan – Jul 2026 · one case study per module"}
            </span>
            <span className="mt-3 flex flex-wrap gap-2">
              {modules.map((m) => (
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
          <a
            href={certificateLinks.marketingFolder}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-xs text-primary-soft underline-offset-4 hover:underline"
          >
            {bg ? "Сертификати ↗" : "Certificates ↗"}
          </a>
          <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
            {bg ? `${studies.length} кейса` : `${studies.length} case studies`}
          </span>
        </span>
      </summary>
      <div className="space-y-4 border-t border-border/70 p-4 sm:p-6">
        {studies.map((cs) => (
          <CaseStudyCard key={cs.slug} cs={cs} />
        ))}
      </div>
    </details>
  );
}
