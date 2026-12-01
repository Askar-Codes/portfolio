"use client";

import { projects, sectionIds } from "@/content/site";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const { t } = useTranslation();
  const labels = {
    viewCode: t.projects.viewCode,
    viewDemo: t.projects.viewDemo,
    linkNotSet: t.projects.linkNotSet,
  };

  return (
    <Section id={sectionIds.projects} labelledBy="projects-title">
      <Container>
        <Reveal>
          <SectionHeading
            index="02"
            label={t.projects.label}
            title={t.projects.title}
            description={t.projects.description}
            id="projects-title"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <ProjectCard
                project={project}
                copy={t.projects.items[project.id]}
                index={index}
                labels={labels}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
