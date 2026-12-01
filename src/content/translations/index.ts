import { en } from "./en";
import { ru } from "./ru";
import type { Translation } from "./types";

/**
 * Central registry of translations.
 * Add a new language by importing its file and adding it to this object —
 * `Language` then includes it automatically.
 */
export const translations = { ru, en } satisfies Record<string, Translation>;

export type Language = keyof typeof translations;

/** Order used by the language switcher in the navigation. */
export const languages: Language[] = ["ru", "en"];

export type { Translation };
