"use client";

import Link from "next/link";
import { Play, Sparkles } from "lucide-react";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types/quizmaster";
import { HowItWorksPanels } from "./HowItWorksPanels";

interface HomeHeroClientProps {
  locale: Locale;
  dictionary: Dictionary;
}

/**
 * Hero headline block that adapts its subtitle dynamically to the currently
 * selected Henrik and features a 3-panel illustrated Party-Henrik storyboard.
 */
export function HomeHeroClient({ locale, dictionary }: HomeHeroClientProps) {
  const { henrik } = useHenrik();

  return (
    <section className="pt-2 lg:pt-8">
      <h1 className="max-w-2xl font-display text-5xl font-semibold leading-[1.03] tracking-tight text-cream sm:text-6xl xl:text-7xl">
        {dictionary.home.headline}
      </h1>

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream-muted sm:text-xl">
        {henrik.tagline[locale]}
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <Link
          href={`/${locale}/quizzes`}
          className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-8 py-4 text-base font-bold text-pub-bg shadow-xl transition hover:scale-[1.02] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass sm:text-lg"
        >
          <Play className="h-5 w-5 fill-pub-bg" aria-hidden="true" />
          <span>{dictionary.home.primaryCta}</span>
        </Link>

        <Link
          href={`/${locale}/henriks`}
          className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-6 py-4 text-base font-semibold text-cream ring-1 ring-cream/15 transition hover:bg-cream/18 hover:text-brass-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
        >
          <Sparkles className="h-4 w-4 text-brass" aria-hidden="true" />
          <span>{dictionary.home.secondaryCta}</span>
        </Link>
      </div>

      <HowItWorksPanels locale={locale} />
    </section>
  );
}
