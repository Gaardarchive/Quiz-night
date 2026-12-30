"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Maximize2, Minimize2, Sparkles } from "lucide-react";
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
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-magenta via-violet to-brass text-pub-bg shadow-lg transition group-hover:scale-105"
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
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
