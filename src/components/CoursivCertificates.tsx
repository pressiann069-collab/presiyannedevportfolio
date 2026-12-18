import { useLang } from "@/components/LanguageContext";
import { ButtonLink } from "@/components/primitives";
import { coursivFolders } from "@/content/coursiv";

const monthsEn = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const monthsBg = [
  "яну",
  "фев",
  "мар",
  "апр",
  "май",
  "юни",
  "юли",
  "авг",
  "сеп",
  "окт",
  "ное",
  "дек",
];

/** Coursiv certificates as a "folder" with collapsible sub-folders. Empty folders are hidden. */
export function CoursivCertificates() {
  const { lang, t } = useLang();
  const bg = lang === "bg";
  const folders = coursivFolders.filter((f) => f.items.length > 0);
  if (!folders.length) return null;
  // A course that also has its own "Master of …" certificate links to it.
  const certByCourse = new Map(
    coursivFolders
      .flatMap((f) => f.items)
      .filter((i) => i.name.startsWith("Master of "))
      .map((i) => [i.name.slice("Master of ".length), i.pdf] as const),
  );
  const total = folders.reduce((n, f) => n + f.items.length, 0);
  const date = (d: string) => {
    const [y, m, day] = d.split("-").map(Number);
    return bg ? `${day} ${monthsBg[m! - 1]} ${y}` : `${day} ${monthsEn[m! - 1]} ${y}`;
  };

  return (
    <section id="coursiv" className="scroll-mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="label-mono text-primary-soft">
          <span aria-hidden>▣ </span>Coursiv
        </h2>
        <p className="font-mono text-xs text-muted-foreground">
          {total} {bg ? "сертификата" : total === 1 ? "certificate" : "certificates"}
        </p>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {bg
          ? "Кратки онлайн програми и курсове в приложението Coursiv, подредени по папки."
          : "Short online programs and courses on the Coursiv app, sorted into folders."}
      </p>
      <div className="mt-4 space-y-3">
        {folders.map((f) => (
          <details
            key={f.key}
            className="group rounded-lg border border-border bg-surface open:border-primary/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-3 text-sm font-medium text-foreground">
                <span
                  aria-hidden
                  className="text-primary-soft transition-transform group-open:rotate-90"
                >
                  ▸
                </span>
                {f.title[lang]}
              </span>
              <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                {f.items.length}
              </span>
            </summary>
            <ul className="divide-y divide-border/70 border-t border-border/70">
              {f.items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="mt-0.5 text-xs break-all text-muted-foreground">
                      Coursiv · {date(item.issued)}
                      {item.length ? ` · ${item.length[lang]}` : ""} · ID {item.id}
                    </p>
                  </div>
                  <ButtonLink href={item.pdf} variant="ghost">
                    {t.certifications.verify} →
                  </ButtonLink>
                  {item.courses?.length ? (
                    <details className="group/c w-full">
                      <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-medium text-primary-soft [&::-webkit-details-marker]:hidden">
                        <span aria-hidden className="transition-transform group-open/c:rotate-90">
                          ▸
                        </span>
                        {bg
                          ? `${item.courses.length} курса в програмата`
                          : `${item.courses.length} courses in this program`}
                      </summary>
                      <ol className="mt-2 space-y-1.5 border-l border-border pl-4">
                        {item.courses.map((c) => {
                          const own = certByCourse.get(c.name);
                          return (
                            <li
                              key={c.name}
                              className="flex flex-wrap items-baseline gap-x-2 text-xs text-muted-foreground"
                            >
                              <span className="text-foreground/90">{c.name}</span>
                              {c.lessons || c.hours ? (
                                <span>
                                  ·{" "}
                                  {[
                                    c.lessons ? `${c.lessons} ${bg ? "урока" : "lessons"}` : "",
                                    c.hours ? `${c.hours} ${bg ? "часа" : "hours"}` : "",
                                  ]
                                    .filter(Boolean)
                                    .join(" · ")}
                                </span>
                              ) : null}
                              {own ? (
                                <a
                                  href={own}
                                  className="rounded-full border border-primary/40 px-2 py-0.5 text-[10px] text-primary-soft hover:bg-primary/10"
                                >
                                  {bg ? "✓ отделен сертификат" : "✓ own certificate"}
                                </a>
                              ) : null}
                            </li>
                          );
                        })}
                      </ol>
                    </details>
                  ) : null}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
