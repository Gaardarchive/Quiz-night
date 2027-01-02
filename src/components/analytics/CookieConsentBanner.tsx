"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import {
  CONSENT_OPEN_EVENT,
  readCookieConsent,
  writeCookieConsent,
  type CookieConsentValue,
} from "@/lib/analytics";
import type { Locale } from "@/types/quizmaster";

interface CookieConsentBannerProps {
  locale: Locale;
}

/**
 * Compact EU/GDPR cookie banner in the Quiz Night aesthetic.
 * Equal-weight "Accept all" and "Only necessary" choices; blocks GA4/ad scripts
 * until the visitor opts in. Can be reopened anytime from the footer.
 */
export function CookieConsentBanner({ locale }: CookieConsentBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (readCookieConsent() === null) {
        setVisible(true);
      }
    }, 0);

    const onOpen = () => setVisible(true);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
    };
  }, []);

  const choose = (value: CookieConsentValue) => {
    writeCookieConsent(value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={locale === "da" ? "Cookie-indstillinger" : "Cookie settings"}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl bg-pub-elevated/95 p-4 shadow-2xl ring-1 ring-brass/35 backdrop-blur-md sm:inset-x-6 sm:bottom-5 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brass/18 text-brass-soft">
            <Cookie className="h-4 w-4" aria-hidden="true" />
          </span>
          <p className="text-xs leading-relaxed text-cream/90 sm:text-sm">
            {locale === "da" ? (
              <>
                Vi bruger nødvendig lagring for at spillet virker. Med dit
                samtykke bruger vi også statistik (GA4) og fremtidige sponsor-
                eller annoncepauser for at holde quizzen gratis.{" "}
                <Link
                  href={`/${locale}/privacy`}
                  className="whitespace-nowrap font-semibold text-brass-soft underline underline-offset-2 hover:text-brass"
                >
                  Læs mere
                </Link>
                .
              </>
            ) : (
              <>
                We use essential storage to keep the game running. With your
                consent, we also use analytics (GA4) and future sponsor/ad
                breaks to keep quizzes free.{" "}
                <Link
                  href={`/${locale}/privacy`}
                  className="whitespace-nowrap font-semibold text-brass-soft underline underline-offset-2 hover:text-brass"
                >
                  Learn more
                </Link>
                .
              </>
            )}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => choose("necessary")}
            className="h-10 flex-1 rounded-full bg-cream/10 px-4 text-xs font-bold text-cream ring-1 ring-cream/20 transition hover:bg-cream/18 sm:flex-none"
          >
            {locale === "da" ? "Kun nødvendige" : "Only necessary"}
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="h-10 flex-1 rounded-full bg-brass px-5 text-xs font-bold text-pub-bg transition hover:brightness-105 sm:flex-none"
          >
            {locale === "da" ? "Acceptér alle" : "Accept all"}
          </button>
        </div>
      </div>
    </div>
  );
}
