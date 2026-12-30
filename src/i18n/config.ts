import type { Locale } from "@/types/quizmaster";

export const locales: readonly Locale[] = ["en", "da"] as const;

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, { short: string; native: string }> = {
  en: { short: "EN", native: "English" },
  da: { short: "DA", native: "Dansk" },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

/**
 * Replaces the leading locale segment in an App Router pathname while keeping
 * the rest of the current route intact (e.g. /en/quizzes -> /da/quizzes).
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split("/");
  if (segments.length > 1 && isLocale(segments[1])) {
    segments[1] = targetLocale;
    return segments.join("/") || `/${targetLocale}`;
  }
  return `/${targetLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
