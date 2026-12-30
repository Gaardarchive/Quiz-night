"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { localeLabels, locales, switchLocalePath } from "@/i18n/config";
import type { Locale } from "@/types/quizmaster";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  label: string;
}

export function LanguageSwitcher({
  currentLocale,
  label,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${currentLocale}`;

  return (
    <nav
      aria-label={label}
      className="inline-flex items-center gap-0.5 rounded-full bg-pub-panel/80 p-1 ring-1 ring-cream/12"
    >
      <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-brass/90" aria-hidden="true" />
      {locales.map((locale) => {
        const isActive = locale === currentLocale;
        const href = switchLocalePath(pathname, locale);

        return (
          <Link
            key={locale}
            href={href}
            hrefLang={locale}
            aria-current={isActive ? "true" : undefined}
            className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wider transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              isActive
                ? "bg-gradient-to-r from-magenta to-violet text-cream shadow-sm"
                : "text-cream-muted hover:text-cream"
            }`}
          >
            {localeLabels[locale].short}
          </Link>
        );
      })}
    </nav>
  );
}
