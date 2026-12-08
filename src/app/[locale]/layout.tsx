import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { ui } from "@/content/ui";
import { languageAlternates, locales, readLocale } from "@/lib/locale";

export const instant = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await readLocale(params);
  return {
    description: ui[locale].meta.description,
    alternates: languageAlternates(),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await readLocale(params);
  const copy = ui[locale];

  return (
    <>
      <a className="skip" href="#content">
        {copy.skip}
      </a>
      <Motion />
      <Header locale={locale} />
      <main id="content">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
