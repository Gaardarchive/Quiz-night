import type { Locale } from "@/types/quizmaster";

export const DEFAULT_DK_BRAND = "gaardarchive.dk";
export const DEFAULT_INTL_BRAND = "gaardarchive.com";

/**
 * Returns the canonical public brand label for a given HTTP Host header or
 * browser hostname.
 */
export function getBrandFromHost(host?: string | null): string {
  const clean = (host ?? "").toLowerCase().split(":")[0];
  if (clean === "gaardarchive.com" || clean.endsWith(".gaardarchive.com")) {
    return "gaardarchive.com";
  }
  if (clean === "gaardarchive.eu" || clean.endsWith(".gaardarchive.eu")) {
    return "gaardarchive.eu";
  }
  if (clean === "gaardarchive.dk" || clean.endsWith(".gaardarchive.dk")) {
    return "gaardarchive.dk";
  }
  return DEFAULT_DK_BRAND;
}

/**
 * Maps production domains to their default locale.
 * Returns `null` on localhost / Vercel preview hosts so Accept-Language decides.
 */
export function getLocaleFromHost(host?: string | null): Locale | null {
  const clean = (host ?? "").toLowerCase().split(":")[0];
  if (clean === "gaardarchive.dk" || clean.endsWith(".gaardarchive.dk")) {
    return "da";
  }
  if (
    clean === "gaardarchive.com" ||
    clean.endsWith(".gaardarchive.com") ||
    clean === "gaardarchive.eu" ||
    clean.endsWith(".gaardarchive.eu")
  ) {
    return "en";
  }
  return null;
}

/**
 * Picks the preferred locale from host first, then Accept-Language, then fallback.
 */
export function resolvePreferredLocale(
  host: string | null,
  acceptLanguage: string | null,
  fallback: Locale,
): Locale {
  const hostLocale = getLocaleFromHost(host);
  if (hostLocale) return hostLocale;

  const lang = (acceptLanguage ?? "").toLowerCase();
  if (lang.startsWith("da") || lang.includes(",da")) return "da";
  if (lang.startsWith("en") || lang.includes(",en")) return "en";
  return fallback;
}
