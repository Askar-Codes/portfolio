"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { sectionIds, site } from "@/content/site";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id={sectionIds.top} className="relative overflow-hidden">
      {/* One faint radial light — the only decorative gradient on the page. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(94,185,174,0.10),transparent_72%)]"
      />

      <Container className="relative pb-20 pt-20 sm:pb-28 sm:pt-28 lg:pb-32 lg:pt-36">
        <motion.div
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          variants={container}
          className="max-w-3xl"
        >
          {site.availability.visible ? (
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {t.hero.availability}
            </motion.p>
          ) : null}

          <motion.h1
            variants={item}
            className="mt-7 text-balance text-[clamp(2.6rem,8.5vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.04em] text-ink"
          >
            {t.meta.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted sm:text-[11px]"
          >
            {t.hero.role}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-muted sm:text-base"
          >
            {t.hero.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`#${sectionIds.projects}`}
              className="group inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors duration-200 hover:bg-accent"
            >
              {t.hero.ctaProjects}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={`#${sectionIds.contact}`}
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm text-ink transition-colors duration-200 hover:border-line-strong hover:bg-surface"
            >
              {t.hero.ctaContact}
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
