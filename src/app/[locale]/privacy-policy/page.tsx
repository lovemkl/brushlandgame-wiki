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
  const canonical = localizePath("/privacy-policy", locale);
  return {
    title: "Privacy Policy | Brushland Game Wiki",
    description: "Read how this fan wiki handles account privacy, technical analytics, advertising providers, and external services.",
    alternates: {
      canonical,
      languages: languageAlternates("/privacy-policy"),
    },
  };
}

import { LegalPage } from "@/components/legal-page";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This fan wiki provides informational guides about the Brushland game. We do not request account credentials, passwords, or private payment information, and we host no game files.</p>
      <p>Basic analytics, advertising, and hosting providers may process standard technical information such as device type, browser, approximate region, and visited pages.</p>
      <p>External links may lead to the Steam store, YouTube, or community tools. Those services are governed by their own privacy policies.</p>
    </LegalPage>
  );
}
