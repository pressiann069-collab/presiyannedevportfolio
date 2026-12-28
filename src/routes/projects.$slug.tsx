import { createFileRoute, notFound } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { ButtonLink, PageHeader, Section } from "@/components/primitives";
import { isDbtPart, portfolioProjects } from "@/content/portfolio";
import { VideoCaseStudy } from "@/components/VideoCaseStudy";
import { StudyProject } from "@/components/StudyProject";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    if (!portfolioProjects.some((p) => p.slug === params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const p = portfolioProjects.find((p) => p.slug === params.slug);
    const title = `${p?.en.title ?? "Project not found"} | Presiyan Nedev`;
    const description =
      p?.metaDescription ?? p?.en.summary ?? "Presiyan Nedev's learning portfolio.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { slug } = Route.useLoaderData();
  const { lang } = useLang();
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) return null;
  const bg = lang === "bg";
  if (project.video) {
    return (
      <VideoCaseStudy
        c={project.video[lang]}
        eyebrow={bg ? "Видео монтаж" : "Video Editing"}
        title={project[lang].title}
        backLabel={bg ? "Всички проекти" : "All Projects"}
        pdf={project.pdf}
      />
    );
  }
  if (project.study) {
    return (
      <StudyProject
        c={project.study[lang]}
        title={project[lang].title}
        backLabel={bg ? "Всички проекти" : "All Projects"}
        pdf={project.pdf}
      />
    );
  }
  const p = project[lang];
  return (
    <>
      <PageHeader
        eyebrow={
          project.category === "Copywriting"
            ? bg
              ? "Копирайтинг и креативни кампании"
              : "Copywriting & Creative Campaigns"
            : isDbtPart(project.slug)
              ? bg
                ? "Портфолио анализ на данни · dbt серия"
                : "Data Analysis Portfolio · dbt Series"
              : project.slug.startsWith("power-bi-")
                ? bg
                  ? "Портфолио анализ на данни · Power BI серия"
                  : "Data Analysis Portfolio · Power BI Series"
                : bg
                  ? "Портфолио анализ на данни · Excel серия"
                  : "Data Analysis Portfolio · Excel Series"
        }
        title={p.title}
        intro={p.summary}
      />
      <Section>
        <p className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">
          {p.type}
        </p>
        <div className="mt-10 space-y-10">
          {[
            [bg ? "Предизвикателство" : "Challenge", p.challenge],
            [bg ? "Инсайт и стратегия" : "Creative Insight & Strategy", p.strategy],
            [bg ? "Моят принос" : "My Contribution", p.contribution],
          ].map(([title, text]) => (
            <section key={title}>
              <h2 className="text-2xl font-semibold">{title}</h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
                {text}
              </p>
            </section>
          ))}
          <section>
            <h2 className="text-2xl font-semibold">{bg ? "Материали" : "Deliverables"}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              {p.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">
              {bg ? "Оценяване и ограничения" : "Evaluation & Limitations"}
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{p.evaluation}</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">
              {bg ? "Подкрепящи материали" : "Supporting Evidence"}
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{p.evidence}</p>
            <div className="mt-6">
              {project.pdf ? <ButtonLink href={project.pdf}>{p.cta}</ButtonLink> : null}
            </div>
          </section>
        </div>
        <div className="mt-12">
          <ButtonLink to="/projects" variant="ghost">
            ← {bg ? "Всички проекти" : "All Projects"}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
