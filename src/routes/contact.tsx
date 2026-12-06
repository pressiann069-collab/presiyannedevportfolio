import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useLang } from "@/components/LanguageContext";
import { PageHeader, Section, buttonPrimary } from "@/components/primitives";
import { en } from "@/content/en";
import { site } from "@/content/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: en.meta.contact.title },
      { name: "description", content: en.meta.contact.description },
      { property: "og:title", content: en.meta.contact.title },
      { property: "og:description", content: en.meta.contact.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: site.portraitUrl },
      { name: "twitter:image", content: site.portraitUrl },
    ],
  }),
  component: Contact,
});

const inputCls =
  "mt-2 w-full rounded-md border border-border bg-surface px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

function Contact() {
  const { t } = useLang();
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; email?: string; message?: string } = {};
    if (!values.name.trim()) next.name = t.contact.validation.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = t.contact.validation.email;
    if (values.message.trim().length < 10) next.message = t.contact.validation.message;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = encodeURIComponent(`Website enquiry — ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <PageHeader title={t.contact.title} intro={t.contact.intro} />

      <Section>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:gap-14">
          <form onSubmit={onSubmit} noValidate className="max-w-xl">
            <div>
              <label htmlFor="name" className="label-mono">
                {t.contact.name}
              </label>
              <input
                id="name"
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                className={inputCls}
              />
              {errors.name ? <p className="mt-2 text-xs text-destructive">{errors.name}</p> : null}
            </div>

            <div className="mt-6">
              <label htmlFor="email" className="label-mono">
                {t.contact.email}
              </label>
              <input
                id="email"
                type="email"
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                className={inputCls}
              />
              {errors.email ? (
                <p className="mt-2 text-xs text-destructive">{errors.email}</p>
              ) : null}
            </div>

            <div className="mt-6">
              <label htmlFor="message" className="label-mono">
                {t.contact.message}
              </label>
              <textarea
                id="message"
                rows={6}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                className={inputCls}
              />
              {errors.message ? (
                <p className="mt-2 text-xs text-destructive">{errors.message}</p>
              ) : null}
            </div>

            <button type="submit" className={`${buttonPrimary} mt-8`}>
              {t.contact.send}
            </button>
            <p className="mt-3 text-xs text-muted-foreground">
              {sent ? t.contact.success : t.contact.note}
            </p>
          </form>

          <aside className="order-first md:order-last">
            <img
              src={site.portraitUrl}
              alt={t.contact.photoAlt}
              className="w-full max-w-[280px] rounded-xl border border-border object-cover"
              width={520}
              height={650}
            />
            <div className="mt-6">
              <p className="label-mono">{t.contact.directTitle}</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    LinkedIn
                  </a>
                </li>
                {site.github ? (
                  <li>
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      GitHub
                    </a>
                  </li>
                ) : null}
                <li className="text-muted-foreground">{site.location}</li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
