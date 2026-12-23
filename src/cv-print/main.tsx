// Printable CV, rendered from the same content as the website.
// scripts/build-cv.mjs opens cv-print.html?lang=en|bg after the build and saves it as PDF,
// so the CV updates itself whenever certificates, case studies or experience change.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { en } from "@/content/en";
import { bg } from "@/content/bg";
import { programs } from "@/content/education";
import { site } from "@/content/site";
import "./cv-print.css";

const lang = new URLSearchParams(location.search).get("lang") === "bg" ? "bg" : "en";
const t = lang === "bg" ? bg : en;
document.documentElement.lang = lang;

const L = {
  en: {
    contact: "Contact",
    website: "Portfolio",
    programs: "Education & programs",
    inProgress: "In progress",
    caseStudies: "Case studies",
    caseNote: "Full case studies with PDFs on the portfolio website.",
    certs: "Certifications",
    updated: "Updated",
    skipCerts: ["Languages"],
  },
  bg: {
    contact: "Контакт",
    website: "Портфолио",
    programs: "Образование и програми",
    inProgress: "В процес",
    caseStudies: "Кейс стъдита",
    caseNote: "Пълните кейс стъдита и PDF-и са в сайта с портфолиото.",
    certs: "Сертификати",
    updated: "Обновено",
    skipCerts: ["Езици"],
  },
}[lang];

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const today = new Date().toLocaleDateString(lang === "bg" ? "bg-BG" : "en-GB", {
  month: "long",
  year: "numeric",
});

function CV() {
  const c = t.cv;
  // Skip the languages list (shown separately) and groups without dated certificates.
  // A certificate listed in several groups on the site (e.g. "New Earned" and a folder) is printed
  // once, in its last group.
  const allCats = t.certifications.categories.filter(
    (cat) => !L.skipCerts.includes(cat.title) && cat.items.some((it) => /\d{4}/.test(it.meta)),
  );
  const certCategories = allCats
    .map((cat, ci) => ({
      ...cat,
      items: cat.items.filter(
        (it) => !allCats.slice(ci + 1).some((later) => later.items.some((x) => x.name === it.name)),
      ),
    }))
    .filter((cat) => cat.items.length > 0);
  return (
    <main className="cv">
      <header className="head">
        <div>
          <h1>{lang === "bg" ? "Пресиян Недев" : site.name}</h1>
          <p className="role">{c.role}</p>
          <p className="contact">
            {c.location} · <a href={`mailto:${site.email}`}>{site.email}</a> · {site.phone}
          </p>
          <p className="contact">
            <a href={site.url}>{host(site.url)}</a> · <a href={site.linkedin}>LinkedIn</a> ·{" "}
            <a href={site.youtube}>YouTube</a>
          </p>
        </div>
        <img src={site.portraitUrl} alt="" className="photo" />
      </header>

      <section>
        <h2>{c.summaryTitle}</h2>
        <p>{c.summary}</p>
      </section>

      <section>
        <h2>{c.experienceTitle}</h2>
        {c.experience.map((e) => (
          <div className="item" key={`${e.org}-${e.period}`}>
            <div className="row">
              <h3>
                {e.role} · <span className="org">{e.org}</span>
              </h3>
              <span className="date">{e.period}</span>
            </div>
            <p className="place">{e.place}</p>
            <p>{e.hard}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>{L.caseStudies}</h2>
        <ul className="list">
          {t.studies.map((s) => (
            <li key={s.slug}>
              <a href={`${site.url}case-studies/${s.slug}`}>
                <b>{s.title}</b>
              </a>{" "}
              <span className="date">· {s.date}</span> — {s.oneLiner}
            </li>
          ))}
        </ul>
        <p className="muted small">{L.caseNote}</p>
      </section>

      <section>
        <h2>{c.projectsTitle}</h2>
        <ul className="list">
          {c.projects.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{c.skillsTitle}</h2>
        <div className="skills">
          {c.skillGroups.map((g) => (
            <p key={g.title}>
              <b>{g.title}:</b> {g.items.join(", ")}
            </p>
          ))}
          <p>
            <b>{c.softSkillsLabel}:</b> {c.softSkills.join(", ")}
          </p>
        </div>
      </section>

      <section>
        <h2>{L.programs}</h2>
        {programs.map((p) => (
          <div className="item" key={p.id}>
            <div className="row">
              <h3>
                {lang === "bg" ? p.bg : p.en} · <span className="org">{p.org}</span>
                {p.status === "in-progress" && <span className="badge">{L.inProgress}</span>}
              </h3>
              <span className="date">{lang === "bg" ? p.periodBg : p.period}</span>
            </div>
          </div>
        ))}
        {c.education.map((e) => (
          <div className="item" key={e.title}>
            <div className="row">
              <h3>
                {e.title} · <span className="org">{e.org}</span>
              </h3>
              <span className="date">{e.period}</span>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2>{L.certs}</h2>
        {certCategories.map((cat) => (
          <p className="cert" key={cat.title}>
            <b>{cat.title}:</b>{" "}
            {cat.items.map((it, i) => (
              <span key={it.name}>
                {it.url ? <a href={it.url}>{it.name}</a> : it.name}
                <span className="muted">
                  {" "}
                  ({it.meta.split(" · ").slice(-1)[0]}
                  {it.note ? ` — ${it.note}` : ""})
                </span>
                {i < cat.items.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        ))}
      </section>

      <section className="cols">
        <div>
          <h2>{c.languagesTitle}</h2>
          {c.languages.map((l) => (
            <p key={l.name}>
              <b>{l.name}</b> — {l.level}
            </p>
          ))}
        </div>
        <div>
          <h2>{c.extrasTitle}</h2>
          {c.extras.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
      </section>

      <p className="foot">
        {L.updated}: {today} · {host(site.url)}
      </p>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CV />
  </StrictMode>,
);

// Signal to the PDF script that fonts and the photo have loaded.
Promise.all([
  document.fonts.ready,
  ...Array.from(document.images).map((img) =>
    img.complete ? null : new Promise((r) => (img.onload = img.onerror = r)),
  ),
]).then(() => document.body.setAttribute("data-ready", "1"));
