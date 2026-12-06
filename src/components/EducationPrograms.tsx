import { useLang } from "./LanguageContext";
import { ButtonLink } from "./primitives";
import { programs } from "@/content/education";

export function EducationPrograms() {
  const { t } = useLang();
  const isBg = t.langLabel === "BG";
  return (
    <div>
      <h2 className="text-2xl font-semibold">
        {isBg ? "Образование и програми в процес" : "Education & Programs in Progress"}
      </h2>
      <div className="mt-6 divide-y divide-border">
        {programs.map((p) => (
          <article key={p.id} className="py-5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold">{isBg ? p.bg : p.en}</h3>
              {p.status === "in-progress" && (
                <span className="rounded-full border border-primary-soft/40 bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-primary-soft uppercase">
                  {isBg ? "В процес" : "In progress"}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {p.org} · {isBg ? p.periodBg : p.period}
            </p>
            {p.note && (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {isBg ? p.noteBg : p.note}
              </p>
            )}
            {"url" in p && (
              <div className="mt-3 flex flex-wrap gap-3">
                <ButtonLink href={p.url} variant="ghost">
                  {isBg ? "Учебна програма" : "Official Curriculum"}
                </ButtonLink>
                {"certificate" in p && (
                  <ButtonLink href={p.certificate} variant="ghost">
                    {isBg ? "Сертификат CapCut" : "CapCut Credential"}
                  </ButtonLink>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
