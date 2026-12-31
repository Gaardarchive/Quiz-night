"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Maximize2, Minimize2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types/quizmaster";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface SiteHeaderProps {
  locale: Locale;
  dictionary: Dictionary;
}

export function SiteHeader({ locale, dictionary }: SiteHeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const { henrik } = useHenrik();
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if browser denies fullscreen API.
    }
  };

  const homeHref = `/${locale}`;
  const quizzesHref = `/${locale}/quizzes`;
  const henriksHref = `/${locale}/henriks`;
  const isHomeActive = pathname === homeHref || pathname === `${homeHref}/`;
  const isQuizzesActive = pathname.startsWith(quizzesHref);
  const isHenriksActive = pathname.startsWith(henriksHref);

  return (
    <header className="sticky top-0 z-40 border-b border-cream/10 bg-pub-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        <Link
          href={homeHref}
          className="group flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center transition group-hover:scale-105">
            <svg
              viewBox="0 0 48 48"
              className="h-11 w-11 drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="gaard-crest-border" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--theme-gold)" />
                  <stop offset="55%" stopColor="var(--theme-accent)" />
                  <stop offset="100%" stopColor="var(--theme-accent-2)" />
                </linearGradient>
                <linearGradient id="gaard-crest-bg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--theme-elevated)" />
                  <stop offset="100%" stopColor="var(--theme-bg)" />
                </linearGradient>
              </defs>
              {/* Heraldic shield */}
              <path
                d="M24 3 L41 9 V23 C41 33.5 33.6 41.2 24 45 C14.4 41.2 7 33.5 7 23 V9 Z"
                fill="url(#gaard-crest-border)"
              />
              <path
                d="M24 6.2 L38 11.2 V22.8 C38 31.6 31.9 38.2 24 41.6 C16.1 38.2 10 31.6 10 22.8 V11.2 Z"
                fill="url(#gaard-crest-bg)"
              />
              {/* Four-leaf clover crown */}
              <circle cx="22.1" cy="13.2" r="1.9" fill="var(--theme-gold)" />
              <circle cx="25.9" cy="13.2" r="1.9" fill="var(--theme-gold)" />
              <circle cx="22.1" cy="16.4" r="1.9" fill="var(--theme-gold)" />
              <circle cx="25.9" cy="16.4" r="1.9" fill="var(--theme-gold)" />
              <path d="M24 16.8 L24 19.3" stroke="var(--theme-gold)" strokeWidth="1.4" strokeLinecap="round" />
              {/* Playing card angled subtly behind die */}
              <rect
                x="13.5"
                y="20"
                width="12"
                height="15"
                rx="2.2"
                transform="rotate(-14 19.5 27.5)"
                fill="var(--theme-cream)"
                fillOpacity="0.92"
              />
              <path
                d="M18.2 24.4 L20.1 26.8 L18.2 29.2 L16.3 26.8 Z"
                transform="rotate(-14 19.5 27.5)"
                fill="var(--theme-accent)"
              />
              {/* Tilted lucky die */}
              <g transform="rotate(10 28.5 28.5)">
                <rect
                  x="21.5"
                  y="21.5"
                  width="14"
                  height="14"
                  rx="3"
                  fill="var(--theme-gold)"
                  stroke="var(--theme-bg)"
                  strokeWidth="1.2"
                />
                <circle cx="25" cy="25" r="1.3" fill="var(--theme-bg)" />
                <circle cx="32" cy="25" r="1.3" fill="var(--theme-bg)" />
                <circle cx="28.5" cy="28.5" r="1.3" fill="var(--theme-bg)" />
                <circle cx="25" cy="32" r="1.3" fill="var(--theme-bg)" />
                <circle cx="32" cy="32" r="1.3" fill="var(--theme-bg)" />
              </g>
            </svg>
          </span>
          <span className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-cream sm:text-2xl">
            {dictionary.nav.brand}
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          <Link
            href={homeHref}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              isHomeActive
                ? "bg-cream/14 text-cream"
                : "text-cream-muted hover:text-cream"
            }`}
          >
            {dictionary.nav.home}
          </Link>
          <Link
            href={quizzesHref}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              isQuizzesActive
                ? "bg-cream/14 text-cream"
                : "text-cream-muted hover:text-cream"
            }`}
          >
            {dictionary.nav.quizzes}
          </Link>
          <Link
            href={henriksHref}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              isHenriksActive
                ? "bg-cream/14 text-cream"
                : "text-cream-muted hover:text-cream"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: henrik.themeTokens.accent }}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{henrik.shortName[locale]}</span>
            <span className="sm:hidden">Henrik</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen
                ? dictionary.nav.exitFullscreen
                : dictionary.nav.fullscreen
            }
            title={
              isFullscreen
                ? dictionary.nav.exitFullscreen
                : dictionary.nav.fullscreen
            }
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-pub-panel/80 text-cream-muted ring-1 ring-cream/12 transition hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass md:inline-flex"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <LanguageSwitcher
            currentLocale={locale}
            label={dictionary.nav.languageLabel}
          />
        </div>
      </div>
    </header>
  );
}
