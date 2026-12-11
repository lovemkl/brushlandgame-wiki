import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

function localizePath(path: string, locale: string): string {
  return locale === routing.defaultLocale && true ? path : `/${locale}${path}`;
}

function languageAlternates(path: string): Record<string, string> {
  const base = "https://brushlandgame.wiki";
  return { ...Object.fromEntries(routing.locales.map((locale) => [locale, base + localizePath(path, locale)])), "x-default": base + localizePath(path, routing.defaultLocale) };
} 

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const canonical = localizePath("/about", locale);
  return {
    title: "About | Brushland Game Wiki",
    description: "Learn about this independent fan wiki, its community contributors, and its informational game guides.",
    alternates: {
      canonical,
      languages: languageAlternates("/about"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>Brushland Game Wiki is an independent fan-built wiki covering the fairytale kingdom-builder from Transhuman Design — paint mechanics, villager AI, the reveal trailer and the release watch, written from the reveal onward and updated as the game approaches Steam.</p>
      <p>From the first brushstroke to the release day, this wiki follows Brushland so every painter's first kingdom thrives.</p>
    </LegalPage>
  );
}
