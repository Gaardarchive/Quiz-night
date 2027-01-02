"use client";

import Link from "next/link";
import { openCookieSettings } from "@/lib/analytics";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types/quizmaster";

interface SiteFooterProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteFooter({ locale, dictionary }: SiteFooterProps) {
  return (
    <footer className="mt-16 border-t border-cream/8">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-3 px-5 py-7 text-center text-sm text-cream-muted/75 sm:flex-row sm:px-8 lg:px-12">
        <p>{dictionary.footer.builtFor}</p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <Link
            href={`/${locale}/privacy`}
            className="transition hover:text-brass-soft"
          >
            {locale === "da" ? "Privatliv & cookies" : "Privacy & Cookies"}
          </Link>
          <button
            type="button"
            onClick={openCookieSettings}
            className="transition hover:text-brass-soft"
          >
            {locale === "da" ? "Cookie-indstillinger" : "Cookie settings"}
          </button>
        </div>
      </div>
    </footer>
  );
}
