"use client";

import { ArrowUp } from "lucide-react";
import { site, sectionIds } from "@/content/site";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface font-mono text-[11px] tracking-wider text-muted">
            {site.initials}
          </span>
          <div>
            <p className="text-sm text-ink">{t.meta.name}</p>
            <p className="mt-0.5 font-mono text-[11px] text-muted">
              © {t.meta.name} · {t.footer.builtWith}
            </p>
          </div>
        </div>

        <a
          href={`#${sectionIds.top}`}
          className="inline-flex w-fit items-center gap-2 rounded-md border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink"
        >
          {t.footer.backToTop}
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </Container>
    </footer>
  );
}
