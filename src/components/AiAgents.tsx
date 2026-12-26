import { useLang } from "@/components/LanguageContext";
import { ButtonLink } from "@/components/primitives";

/** The live AI agents in ai-agents/ (static pages outside the React app). */
const agents = [
  {
    hash: "case-study",
    en: {
      title: "Case Study Improver",
      summary:
        "Scores a case study PDF like a strict editor, rewrites and redesigns it, then scores it again until it reaches 9.5 out of 10 or the rounds run out. Missing facts are marked for the author, never invented.",
      steps: ["Reads the PDF", "Scores", "Rewrites", "Repeats", "New PDF"],
    },
    bg: {
      title: "Подобряване на кейс стъди",
      summary:
        "Оценява кейс стъди в PDF като строг редактор, пренаписва го и го оформя наново, после пак го оценява, докато стигне 9.5 от 10 или свършат рундовете. Липсващите факти се маркират за автора, не се измислят.",
      steps: ["Чете PDF-а", "Оценява", "Пренаписва", "Повтаря", "Нов PDF"],
    },
  },
  {
    hash: "softuni",
    en: {
      title: "Daily Marketing News Post",
      summary:
        "Searches the web for a fresh story about AI and marketing, writes a community post for SoftUni Digital in Bulgarian with the source linked, and makes a thumbnail with its headline.",
      steps: ["Searches the web", "Picks a story", "Writes the post", "Thumbnail"],
    },
    bg: {
      title: "Дневен пост с маркетинг новина",
      summary:
        "Търси в интернет прясна новина за AI и маркетинг, пише пост на български за общността на SoftUni Digital с линк към източника и прави тъмбнейл със заглавието.",
      steps: ["Търси в интернет", "Избира новина", "Пише поста", "Тъмбнейл"],
    },
  },
  {
    hash: "linkedin",
    en: {
      title: "LinkedIn Post Writer",
      summary:
        "Turns a case study PDF into a LinkedIn post in the author's voice, using only the facts in the document. Suggests two more openings and rewrites the post on request.",
      steps: ["Reads the PDF", "Writes the post", "Two more openings", "Revises"],
    },
    bg: {
      title: "LinkedIn пост от кейс стъди",
      summary:
        "Превръща кейс стъди в PDF в LinkedIn пост от името на автора, само с фактите от документа. Предлага още две начала и променя поста по желание.",
      steps: ["Чете PDF-а", "Пише поста", "Още две начала", "Променя"],
    },
  },
];

export function AiAgents({ title }: { title: string }) {
  const { lang } = useLang();
  const isBg = lang === "bg";
  const base = `${import.meta.env.BASE_URL}ai-agents/`;
  return (
    <section id="agents" className="mb-16 scroll-mt-24">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {isBg
          ? "Три агента, които направих за собствената си работа: първо като процеси в n8n, после като самостоятелни инструменти с Claude API. Всеки има готов пример, а за пускане е нужен собствен Claude API ключ."
          : "Three agents I built for my own work, first as n8n workflows and then as standalone tools on the Claude API. Each one has an example to read. Running one needs your own Claude API key."}
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((a) => (
          <article
            key={a.hash}
            className="flex flex-col rounded-lg border border-border bg-surface p-6"
          >
            <h3 className="text-lg font-semibold">{a[lang].title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a[lang].summary}</p>
            <ol className="mt-5 flex flex-wrap gap-2">
              {a[lang].steps.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-border px-2.5 py-0.5 text-xs text-foreground/90"
                >
                  {s}
                </li>
              ))}
            </ol>
            <div className="mt-auto pt-6">
              <ButtonLink href={`${base}tools/#${a.hash}`}>
                {isBg ? "Отвори агента" : "Open Agent"} →
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
