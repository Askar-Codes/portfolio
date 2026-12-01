import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ru } from "@/content/translations/ru";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

/**
 * Metadata is generated once at build time and therefore uses the default
 * language (Russian). Language switching happens on the client.
 */
export const metadata: Metadata = {
  title: `${ru.meta.name} — ${ru.meta.role}`,
  description: ru.meta.description,
  openGraph: {
    title: `${ru.meta.name} — ${ru.meta.role}`,
    description: ru.meta.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={cn(geistSans.variable, geistMono.variable)}>
      <body className="min-h-dvh bg-canvas font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
        >
          {ru.nav.skipToContent}
        </a>

        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
