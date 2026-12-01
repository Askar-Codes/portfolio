"use client";

import { sectionIds } from "@/content/site";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Learning() {
  const { t } = useTranslation();

  return (
    <Section id={sectionIds.learning} labelledBy="learning-title">
      <Container>
        <Reveal>
          <SectionHeading
            index="05"
            label={t.learning.label}
            title={t.learning.title}
            description={t.learning.description}
            id="learning-title"
          />
        </Reveal>

        <div className="mt-12 max-w-3xl">
          <Reveal>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {t.learning.goalsLabel}
            </h3>

            <ol className="mt-5 border-t border-line">
              {t.learning.goals.map((goal, index) => (
                <li
                  key={goal}
                  className="flex gap-4 border-b border-line py-4"
                >
                  <span
                    aria-hidden="true"
                    className="pt-1 font-mono text-[11px] text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-pretty text-[15px] leading-relaxed text-ink sm:text-base">
                    {goal}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
