/**
 * ---------------------------------------------------------------------------
 * Personal data — the only file you need to edit to make this portfolio yours.
 * ---------------------------------------------------------------------------
 * Everything here is language-neutral: names, URLs, technology names.
 * All written copy lives in `src/content/translations/`.
 *
 * An empty URL ("") is never rendered as a broken link — the UI shows a muted
 * "link not set" state instead.
 */

export const site = {
  name: "Askar Balakhazy", // canonical Latin spelling
  initials: "AB",

  email: "andersmaks44@gmail.com",
  github: "https://github.com/Askar-Codes",
  telegram: "https://t.me/defefuzy",

  /**
   * Small badge in the hero section.
   * Set `visible: false` to hide it. Its text is in the translations
   * (`hero.availability`), so edit it there if it changes.
   */
  availability: {
    visible: true,
  },
} as const;

/** Ids connect language-neutral data with translated text. */
export type ProjectId = "weather-nn" | "draw-a-play" | "experience-fitness";

export type Project = {
  id: ProjectId;

  /**
   * Optional real screenshot placed in /public, e.g.
   * "/images/projects/weather-nn.png". While empty, the card shows a
   * built-in abstract visual instead.
   */
  image: string;

  /** Empty string = no link yet (rendered as a disabled state). */
  repoUrl: string;
  liveUrl: string;

  /**
   * Technologies you actually used. While the array is empty the tag row is
   * hidden, so nothing is invented on your behalf.
   */
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "experience-fitness",
    image: "/images/projects/experience-fitness.png",
    repoUrl: "https://github.com/Askar-Codes/experience-fitness",
    liveUrl: "https://askar-codes.github.io/experience-fitness/",
    tech: ["HTML", "CSS", "JavaScript", "jQuery"],
  },
  {
    id: "draw-a-play",
    image: "/images/projects/draw-a-play.png",
    repoUrl: "https://github.com/Askar-Codes/draw",
    liveUrl: "https://askar-codes.github.io/draw/",
    tech: ["JavaScript", "Three.js", "HTML", "CSS"],
  },
  {
    id: "weather-nn",
    image: "",
    repoUrl: "https://github.com/Askar-Codes/Weather_Forecast",
    liveUrl: "",
    tech: ["Python", "Pandas", "NumPy", "LSTM", "GRU", "RNN", "CNN"],
  },
];

/** Section ids used for anchor navigation. Keep them unique. */
export const sectionIds = {
  top: "top",
  about: "about",
  projects: "projects",
  skills: "skills",
  interests: "interests",
  learning: "learning",
  contact: "contact",
} as const;
