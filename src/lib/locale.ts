import { notFound } from "next/navigation";

export const locales = ["sq", "en"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function assertLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

export async function readLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  return assertLocale(locale);
}

export function languageAlternates(path = "") {
  const suffix = path === "/" ? "" : path;
  return {
    languages: {
      sq: `/sq${suffix}`,
      en: `/en${suffix}`,
    },
  };
}

export function swapLocale(pathname: string, next: Locale) {
  const segments = pathname.split("/");
  if (segments[1] === "sq" || segments[1] === "en") {
    segments[1] = next;
  } else {
    segments.splice(1, 0, next);
  }
  const href = segments.join("/");
  return href || `/${next}`;
}
