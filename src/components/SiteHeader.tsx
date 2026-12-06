import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageContext";
import { Container } from "@/components/primitives";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // "Presiyan Nedev" on the left links home, so there is no separate Home item.
  const links = [
    { to: "/case-studies", label: t.nav.caseStudies },
    { to: "/projects", label: t.nav.projects },
    { to: "/certifications", label: t.nav.certifications },
    { to: "/about", label: t.nav.about },
    { to: "/cv", label: t.nav.cv },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors",
        scrolled || open ? "border-b border-border/70 bg-background/90 backdrop-blur" : "",
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link
          to="/"
          title={t.nav.home}
          className="font-display text-sm font-semibold tracking-tight"
        >
          Presiyan Nedev
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to as never}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-foreground" }}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-md border border-border p-0.5">
            {(["en", "bg"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={cn(
                  "rounded px-2 py-1 font-mono text-[11px] uppercase tracking-widest transition-colors",
                  lang === l
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border border-border px-3 py-1.5 text-xs md:hidden"
          >
            {t.nav.menu}
          </button>
        </div>
      </Container>

      {open ? (
        <nav className="border-t border-border/70 bg-background md:hidden">
          <Container className="flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to as never}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
