import Image from "next/image";
import { ArrowUpRight, CodeXml } from "lucide-react";
import type { Project } from "@/content/site";
import type { ProjectCopy } from "@/content/translations/types";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Tag } from "@/components/ui/Tag";

type ProjectCardProps = {
  project: Project;
  copy: ProjectCopy;
  index: number;
  labels: {
    viewCode: string;
    viewDemo: string;
    linkNotSet: string;
  };
};

export function ProjectCard({ project, copy, index, labels }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong">
      {/* Visual: a real screenshot when `image` is set, abstract SVG otherwise. */}
      <div className="relative aspect-video overflow-hidden border-b border-line bg-[#111113]">
        {project.image ? (
          <Image
            src={project.image}
            alt={copy.visualAlt}
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            quality={100}
            unoptimized
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div role="img" aria-label={copy.visualAlt} className="h-full w-full">
            <ProjectVisual id={project.id} />
          </div>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[17px] font-medium leading-snug text-ink">
            {copy.title}
          </h3>
          <span
            aria-hidden="true"
            className="mt-1 shrink-0 font-mono text-[11px] text-muted"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {copy.description}
        </p>

        {project.tech.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-5 border-t border-line/70 pt-4">
            <ExternalLink
              href={project.repoUrl}
              label={labels.viewCode}
              unavailableLabel={labels.linkNotSet}
              icon={CodeXml}
            />
            {project.liveUrl ? (
              <ExternalLink
                href={project.liveUrl}
                label={labels.viewDemo}
                unavailableLabel={labels.linkNotSet}
                icon={ArrowUpRight}
              />
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
