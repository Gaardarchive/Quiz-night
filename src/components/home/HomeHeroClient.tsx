"use client";

import Link from "next/link";
import { Play, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types/quizmaster";
import { HowItWorksPanels } from "./HowItWorksPanels";

interface HomeHeroClientProps {
  locale: Locale;
  dictionary: Dictionary;
}

/**
 * Hero headline block putting the blind AI quiz front and center,
 * with quick access to ready-made quizzes and live mobile joining.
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

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={`/${locale}/create`}
          className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-8 py-4 text-base font-bold text-pub-bg shadow-xl transition hover:scale-[1.02] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass sm:text-lg"
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span>{locale === "da" ? "Lav en AI-quiz" : "Create an AI Quiz"}</span>
        </Link>

        <Link
          href={`/${locale}/quizzes`}
          className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-6 py-4 text-base font-semibold text-cream ring-1 ring-cream/15 transition hover:bg-cream/18 hover:text-brass-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
        >
          <Play className="h-4 w-4 text-brass" aria-hidden="true" />
          <span>{locale === "da" ? "Færdige quizzer" : "Ready Quizzes"}</span>
        </Link>

        <Link
          href={`/${locale}/join`}
          className="inline-flex items-center gap-2 rounded-full bg-pub-panel/70 px-5 py-4 text-base font-semibold text-cream-muted ring-1 ring-cream/10 transition hover:bg-cream/12 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
        >
          <Smartphone className="h-4 w-4 text-brass-soft" aria-hidden="true" />
          <span>{locale === "da" ? "Deltag med kode" : "Join with Code"}</span>
        </Link>
      </div>

      <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-cream-muted sm:text-sm">
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
        <span>
          {locale === "da"
            ? "Spørgsmålene forsegles — så du selv kan spille med på fair vilkår."
            : "Questions stay sealed — so you can play along fairly too."}
        </span>
      </p>

      <HowItWorksPanels locale={locale} />
    </section>
  );
}
