import { Link } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { Tag } from "@/components/primitives";
import type { CaseStudy } from "@/content/types";

/** Transparent label: every case study is academic or concept work, not a client result. */
export function KindBadge({ kind }: { kind: CaseStudy["kind"] }) {
  const { t } = useLang();
  return (
    <span className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
      {t.caseStudiesPage.kinds[kind]}
    </span>
  );
}

export function CaseStudyCard({ cs, maxTags }: { cs: CaseStudy; maxTags?: number }) {
  const { t } = useLang();
  return (
    <Link
      to="/case-studies/$slug"
      params={{ slug: cs.slug }}
      className="group block rounded-lg border border-border bg-surface p-6 transition-colors hover:border-primary/60"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="label-mono text-primary-soft">
            {cs.num} · {cs.date}
          </span>
          <KindBadge kind={cs.kind} />
        </div>
        <span className="text-xs text-muted-foreground group-hover:text-foreground">
          {t.cta.readCase} →
        </span>
      </div>
      <h3 className="mt-3 text-lg font-semibold">{cs.title}</h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{cs.subtitle}</p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/90">
        <span className="label-mono mr-2 text-primary-soft">{t.caseStudiesPage.scopeLabel}</span>
        {cs.scope}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {(maxTags ? cs.tags.slice(0, maxTags) : cs.tags).map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </Link>
  );
}
