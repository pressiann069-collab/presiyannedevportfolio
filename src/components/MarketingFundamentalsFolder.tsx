import { CaseStudyCard } from "@/components/CaseStudyCard";
import { useLang } from "@/components/LanguageContext";
import { ModuleFolder } from "@/components/ModuleFolder";
import { certificateLinks } from "@/content/site";
import { isMarketingFundamentals } from "@/content/portfolio";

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
    .filter((cs) => isMarketingFundamentals(cs.slug))
    .sort((a, b) => key(b.date).localeCompare(key(a.date)));
  if (!studies.length) return null;
  return (
    <ModuleFolder
      title="Marketing Fundamentals · SoftUni Digital"
      subtitle={
        bg
          ? "Яну – юли 2026 · по един кейс за всеки модул"
          : "Jan – Jul 2026 · one case study per module"
      }
      chips={[
        "Content Marketing",
        "SEO",
        "Email Marketing",
        "Google Ads",
        "Facebook Marketing",
        "Google Analytics",
      ]}
      link={{ label: bg ? "Сертификати" : "Certificates", href: certificateLinks.marketingFolder }}
      count={bg ? `${studies.length} кейса` : `${studies.length} case studies`}
    >
      <div className="space-y-4">
        {studies.map((cs) => (
          <CaseStudyCard key={cs.slug} cs={cs} />
        ))}
      </div>
    </ModuleFolder>
  );
}
