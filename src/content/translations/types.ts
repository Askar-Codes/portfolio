import type { ProjectId } from "@/content/site";

/**
 * Text that belongs to a single project.
 * Project titles stay identical in both languages (project name rule),
 * but keeping them here lets you change wording without touching components.
 */
export type ProjectCopy = {
  title: string;
  description: string;
  /** Describes the card visual for screen readers. */
  visualAlt: string;
};

/**
 * The shape of a full translation.
 *
 * Both `ru.ts` and `en.ts` are typed as `Translation`, so a missing or
 * misspelled key is a compile-time error instead of a broken UI.
 */
export type Translation = {
  meta: {
    /** Localized display name (also used in the page title). */
    name: string;
    /** Used in the browser tab: "<name> — <role>". */
    role: string;
    description: string;
  };

  nav: {
    about: string;
    projects: string;
    skills: string;
    interests: string;
    learning: string;
    contact: string;
    menu: string;
    closeMenu: string;
    language: string;
    skipToContent: string;
  };

  hero: {
    availability: string;
    role: string;
    intro: string;
    ctaProjects: string;
    ctaContact: string;
  };

  about: {
    label: string;
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };

  projects: {
    label: string;
    title: string;
    description: string;
    items: Record<ProjectId, ProjectCopy>;
    viewCode: string;
    viewDemo: string;
    linkNotSet: string;
  };

  skills: {
    label: string;
    title: string;
    description: string;
    groups: { title: string; items: string[] }[];
  };

  interests: {
    label: string;
    title: string;
    description: string;
    items: { title: string; description: string }[];
  };

  learning: {
    label: string;
    title: string;
    description: string;
    goalsLabel: string;
    goals: string[];
  };

  contact: {
    label: string;
    title: string;
    description: string;
    channels: {
      github: string;
      telegram: string;
      email: string;
    };
    linkNotSet: string;
  };

  footer: {
    builtWith: string;
    backToTop: string;
  };
};
