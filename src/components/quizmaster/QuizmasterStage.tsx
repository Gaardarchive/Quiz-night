"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Captions,
  CaptionsOff,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import type { Dictionary } from "@/i18n";
import { QuizmasterRenderer } from "./QuizmasterRenderer";
import { useQuizmaster } from "./QuizmasterProvider";

interface QuizmasterStageProps {
  dictionary: Dictionary;
}

/**
 * Persistent showtime stage for the active Henrik.
 * Hides on `/henriks` (selection gallery) and `/play` (full-screen TV quiz stage
 * renders Henrik directly inside the game scene).
 */
export function QuizmasterStage({ dictionary }: QuizmasterStageProps) {
  const pathname = usePathname() || "";
  const { henrik } = useHenrik();
  const isHomePage = /^\/(en|da)\/?$/.test(pathname);
  const isSelectionPage = /^\/(en|da)\/henriks\/?$/.test(pathname);
  const isPlayPage = /^\/(en|da)\/quizzes\/[^/]+\/play\/?$/.test(pathname);

  const {
    locale,
    currentCue,
    animation,
    captionsVisible,
    isMuted,
    voiceAvailability,
    replayCue,
    toggleCaptions,
    toggleMute,
  } = useQuizmaster();

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (isSelectionPage || isPlayPage) {
    return null;
  }

  const line = currentCue.text[locale] ?? henrik.dialogue.greeting[locale];
  const showUnavailableNote =
    !voiceAvailability.supported && !voiceAvailability.prerecordedReady;

  return (
    <aside
      aria-label={`${henrik.name[locale]} — ${henrik.role[locale]}`}
      className={`w-full transition-all duration-500 lg:sticky lg:top-24 lg:shrink-0 ${
        isHomePage
          ? "lg:w-[400px] xl:w-[460px]"
          : "lg:w-[330px] xl:w-[370px]"
      }`}
    >
      <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-b from-pub-panel/95 to-pub-bg/95 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.45)] ring-1 ring-cream/12 backdrop-blur-xl sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full blur-3xl"
          style={{ background: henrik.themeTokens.spotlightA }}
        />

        <QuizmasterRenderer
          animation={animation}
          locale={locale}
          placement={isHomePage ? "stage" : "sidebar"}
          reducedMotion={reducedMotion}
          label={henrik.name[locale]}
        />

        <div className="relative mt-5 text-center">
          <p className="font-display text-2xl font-semibold tracking-tight text-cream">
            {henrik.name[locale]}
          </p>

          {captionsVisible ? (
            <p className="mx-auto mt-2.5 max-w-sm font-display text-lg leading-snug text-cream/95 sm:text-xl">
              &ldquo;{line}&rdquo;
            </p>
          ) : null}
        </div>

        {/* Essential controls only */}
        <div className="relative mt-5 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={replayCue}
            aria-label={dictionary.quizmaster.replay}
            title={dictionary.quizmaster.replay}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pub-surface text-brass ring-1 ring-cream/12 transition hover:scale-105 hover:bg-pub-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleCaptions}
            aria-label={
              captionsVisible
                ? dictionary.quizmaster.captionsOn
                : dictionary.quizmaster.captionsOff
            }
            title={
              captionsVisible
                ? dictionary.quizmaster.captionsOn
                : dictionary.quizmaster.captionsOff
            }
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              captionsVisible
                ? "bg-pub-surface text-brass ring-cream/12 hover:bg-pub-elevated"
                : "bg-pub-bg/70 text-cream-muted ring-cream/10 hover:text-cream"
            }`}
          >
            {captionsVisible ? (
              <Captions className="h-4 w-4" />
            ) : (
              <CaptionsOff className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={
              isMuted ? dictionary.quizmaster.unmute : dictionary.quizmaster.mute
            }
            title={
              isMuted ? dictionary.quizmaster.unmute : dictionary.quizmaster.mute
            }
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              isMuted
                ? "bg-magenta/25 text-magenta-soft ring-magenta/40"
                : "bg-pub-surface text-brass ring-cream/12 hover:bg-pub-elevated"
            }`}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          <Link
            href={`/${locale}/henriks`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-cream/10 px-4 text-xs font-semibold text-cream ring-1 ring-cream/12 transition hover:bg-cream/18 hover:text-brass-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <Sparkles className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
            <span>{locale === "da" ? "Skift" : "Switch"}</span>
          </Link>
        </div>

        {showUnavailableNote ? (
          <p className="mt-3 text-center text-xs text-cream-muted/75">
            {locale === "da"
              ? "Tale er ikke tilgængelig i denne browser."
              : "Voice isn't available in this browser."}
          </p>
        ) : null}
      </div>
    </aside>
  );
}
