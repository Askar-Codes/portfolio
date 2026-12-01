"use client";

import { sectionIds } from "@/content/site";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

export function Skills() {
  const { t } = useTranslation();

  return (
    <Section id={sectionIds.skills} labelledBy="skills-title">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <Reveal>
          <SectionHeading
            index="03"
            label={t.skills.label}
            title={t.skills.title}
            description={t.skills.description}
            id="skills-title"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="space-y-10">
            {t.skills.groups.map((group) => (
              <div key={group.title} className="border-t border-line pt-6">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((technology) => (
                    <li key={technology}>
                      <Tag className="px-2.5 py-1.5">{technology}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
