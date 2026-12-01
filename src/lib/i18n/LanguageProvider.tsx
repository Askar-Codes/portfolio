"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  translations,
  type Language,
  type Translation,
} from "@/content/translations";

/** localStorage key — change it only if you want to reset saved choices. */
const STORAGE_KEY = "portfolio-language";

/** Russian is shown on the first visit. */
const DEFAULT_LANGUAGE: Language = "ru";

/** Custom event used to notify React when the language changes in this tab. */
const CHANGE_EVENT = "portfolio-language-change";

/** Fallback for browsers where localStorage is blocked. */
let memoryLanguage: Language | null = null;

function isLanguage(value: string | null): value is Language {
  return value === "ru" || value === "en";
}

/**
 * Reads the saved language from the browser.
 * The returned value must stay stable between notifications, which is true
 * because it is a plain string.
 */
function getSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) {
      return saved;
    }
  } catch {
    // localStorage can be unavailable (e.g. strict privacy settings).
  }

  return memoryLanguage ?? DEFAULT_LANGUAGE;
}

/** The server (and the first hydration render) always uses Russian. */
function getServerSnapshot(): Language {
  return DEFAULT_LANGUAGE;
}

function subscribe(onChange: () => void) {
  // "storage" fires when another tab changes the value.
  window.addEventListener("storage", onChange);
  // This custom event covers the tab that made the change.
  window.addEventListener(CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  /** The full dictionary for the active language. */
  t: Translation;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  /**
   * `useSyncExternalStore` is the React-approved way to read a value from an
   * external system (here: localStorage) without hydration mismatches.
   * During hydration React uses the server snapshot ("ru"), so the markup
   * matches; right after hydration it re-reads the saved value.
   */
  const language = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  // Keep <html lang> in sync for screen readers and browsers.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    memoryLanguage = next;

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Saving is a nice-to-have; switching still works in this tab.
    }

    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t: translations[language] }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

/**
 * Read the active language and its translations.
 *
 * const { t, language, setLanguage } = useTranslation();
 */
export function useTranslation() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useTranslation must be used inside <LanguageProvider>");
  }

  return context;
}
