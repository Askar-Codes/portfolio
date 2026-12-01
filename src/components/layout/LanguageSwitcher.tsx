"use client";

import { languages } from "@/content/translations";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * RU / EN segmented control.
 * Switching updates the React state immediately (no reload) and stores the
 * choice in localStorage through the provider.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage, t } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-line p-0.5",
        className,
      )}
    >
      {languages.map((code) => {
        const isActive = code === language;

        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={isActive}
            className={cn(
              "rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors duration-200",
              isActive
                ? "bg-ink text-canvas"
                : "text-muted hover:text-ink",
            )}
          >
            {code.toUpperCase()}
            <span className="sr-only">
              {code === "ru" ? " — Русский" : " — English"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
