import { Link } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageContext";
import { Container } from "@/components/primitives";
import { site } from "@/content/site";

export function SiteFooter() {
  const { t } = useLang();
  const year = 2026;

  return (
    <footer className="border-t border-border/70 py-12">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-sm font-semibold">Presiyan Nedev</p>
          <p className="mt-1 text-xs text-muted-foreground">{t.footer.built}</p>
          <p className="mt-4 text-xs text-muted-foreground">
            © {year} Presiyan Nedev. {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
          <Link to="/case-studies" className="hover:text-foreground">
            {t.nav.caseStudies}
          </Link>
          <Link to="/certifications" className="hover:text-foreground">
            {t.nav.certifications}
          </Link>
          <Link to="/cv" className="hover:text-foreground">
            {t.nav.cv}
          </Link>
          <a href={`mailto:${site.email}`} className="hover:text-foreground">
            {site.email}
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
          {site.github ? (
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
