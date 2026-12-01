"use client";

import { Brain, Code2, Dumbbell } from "lucide-react";
import { sectionIds } from "@/content/site";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Icons follow the order of `interests.items` in the translations. */
const icons = [Brain, Code2, Dumbbell];

export function Interests() {
  const { t } = useTranslation();

  return (
    <Section id={sectionIds.interests} labelledBy="interests-title">
      <Container>
        <Reveal>
          <SectionHeading
            index="04"
            label={t.interests.label}
            title={t.interests.title}
            description={t.interests.description}
            id="interests-title"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {t.interests.items.map((interest, index) => {
              const Icon = icons[index % icons.length];

              return (
                <li
                  key={interest.title}
                  className="group bg-canvas p-6 transition-colors duration-300 hover:bg-surface sm:p-8"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[15px] font-medium text-ink">
                    {interest.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {interest.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
