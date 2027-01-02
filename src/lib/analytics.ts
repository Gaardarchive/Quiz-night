export type CookieConsentValue = "all" | "necessary";

export const CONSENT_STORAGE_KEY = "quiz-night:cookie-consent-v1";
export const CONSENT_CHANGE_EVENT = "quiz-night:consent-changed";
export const CONSENT_OPEN_EVENT = "quiz-night:open-cookie-banner";

export function readCookieConsent(): CookieConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return val === "all" || val === "necessary" ? val : null;
  } catch {
    return null;
  }
}

export function writeCookieConsent(value: CookieConsentValue): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage errors.
  }
  window.dispatchEvent(
    new CustomEvent<CookieConsentValue>(CONSENT_CHANGE_EVENT, { detail: value }),
  );
}

export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

export type AnalyticsEventName =
  | "ai_quiz_created"
  | "tv_room_started"
  | "player_joined"
  | "quiz_completed"
  | "ad_break_shown";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires a custom GA4 event only when the user has consented to analytics
 * cookies and `NEXT_PUBLIC_GA_MEASUREMENT_ID` is configured.
 */
export function trackEvent(
  name: AnalyticsEventName,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  if (readCookieConsent() !== "all") return;
  if (typeof window.gtag !== "function") return;

  window.gtag("event", name, params ?? {});
}
