"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site, sectionIds } from "@/content/site";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";

const navItems = [
  { id: sectionIds.about, key: "about" },
  { id: sectionIds.projects, key: "projects" },
  { id: sectionIds.skills, key: "skills" },
  { id: sectionIds.interests, key: "interests" },
  { id: sectionIds.learning, key: "learning" },
  { id: sectionIds.contact, key: "contact" },
] as const;

export function Navbar() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Solid background only after the page has been scrolled a little.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, close on Escape.
  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        isScrolled || isMenuOpen
          ? "border-line/80 bg-canvas/90 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <a
          href={`#${sectionIds.top}`}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface font-mono text-[11px] tracking-wider text-ink transition-colors duration-200 group-hover:border-accent/50">
            {site.initials}
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-ink sm:block">
            {t.meta.name}
          </span>
          {/* Keeps the accessible name usable when the name is hidden on mobile. */}
          <span className="sr-only sm:hidden">{t.meta.name}</span>
        </a>

        <nav aria-label={t.nav.menu} className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="block rounded-md px-2.5 py-2 text-[13px] text-muted transition-colors duration-200 hover:text-ink"
                >
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.menu}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink transition-colors duration-200 hover:border-line-strong hover:bg-surface lg:hidden"
          >
            {isMenuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-line bg-canvas lg:hidden"
          >
            <Container className="py-3">
              <nav aria-label={t.nav.menu}>
                <ul className="flex flex-col">
                  {navItems.map((item) => (
                    <li
                      key={item.id}
                      className="border-b border-line/60 last:border-b-0"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={() => setIsMenuOpen(false)}
                        className="block py-3 text-[15px] text-muted transition-colors hover:text-ink"
                      >
                        {t.nav[item.key]}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
