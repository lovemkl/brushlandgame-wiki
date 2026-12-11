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
  const canonical = localizePath("/copyright", locale);
  return {
    title: "Copyright | Brushland Game Wiki",
    description: "Read the ownership notice for game content and related media, this wiki's unofficial status, and how to raise a rights concern.",
    alternates: {
      canonical,
      languages: languageAlternates("/copyright"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function CopyrightPage() {
  return (
    <LegalPage title="Copyright">
      <p>Brushland and all related marks are property of Transhuman Design. This independent fan wiki is not affiliated with or endorsed by the developer.</p>
      <p>This wiki is a non-official fan implementation for educational and guide presentation purposes.</p>
      <p>If you own rights to content displayed here and have a concern, please contact the site operator for review.</p>
    </LegalPage>
  );
}
