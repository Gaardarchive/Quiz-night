"use client";

import { ArrowRight, Megaphone, Sparkles } from "lucide-react";
import type { Locale } from "@/types/quizmaster";

interface AdBreakCardProps {
  locale: Locale;
  secondsLeft: number;
  questionsCompleted: number;
  onContinue: () => void;
}

/**
 * Natural TV halftime / sponsor break shown after every 10th question
 * (when the quiz has more than 10 questions).
 *
 * Replace the inner slot box with your Google AdSense `<ins>` unit or a
 * direct sponsor banner once approved — everything else is already wired.
 */
export function AdBreakCard({
  locale,
  secondsLeft,
  questionsCompleted,
  onContinue,
}: AdBreakCardProps) {
  const isDa = locale === "da";

  return (
    <div className="flex flex-col items-center justify-center gap-5 text-center">
      <div className="inline-flex items-center gap-2 rounded-full bg-brass/18 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brass-soft ring-1 ring-brass/35">
        <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
        <span>
          {isDa
            ? `Halvleg · Sponsorpause efter spm. ${questionsCompleted}`
            : `Halftime · Sponsor break after Q${questionsCompleted}`}
        </span>
      </div>

      {/* AdSense-ready / direct sponsor slot */}
      <div
        data-ad-slot="halftime-tv-break"
        className="flex w-full max-w-2xl flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-brass/35 bg-pub-bg/75 px-8 py-10 ring-1 ring-cream/10"
      >
        <Sparkles className="h-8 w-8 text-brass" aria-hidden="true" />
        <p className="font-display text-2xl font-semibold text-cream sm:text-3xl">
          {isDa
            ? "Hold lige en hurtig pause — fyld glassene!"
            : "Quick breather — top up your drinks!"}
        </p>
        <p className="max-w-md text-sm text-cream-muted">
          {isDa
            ? "Sponsorplads klar til fremtidige annoncer eller din egen Pro-opgradering (reklamefri quiz)."
            : "Sponsor slot ready for future ads or your ad-free Pro upgrade."}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-7 text-sm font-bold text-pub-bg shadow-lg transition hover:brightness-105"
        >
          <span>{isDa ? "Fortsæt spillet" : "Continue game"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="text-xs font-semibold uppercase tracking-widest text-cream-muted tabular-nums">
          {isDa
            ? `Fortsætter om ${secondsLeft}s…`
            : `Resuming in ${secondsLeft}s…`}
        </span>
      </div>
    </div>
  );
}
