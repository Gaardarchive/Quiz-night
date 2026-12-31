import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n";
import type { QuizSummary } from "@/types/quiz";
import type { Locale } from "@/types/quizmaster";

interface QuizCardProps {
  quiz: QuizSummary;
  locale: Locale;
  dictionary: Dictionary;
  playable?: boolean;
}

export function QuizCard({
  quiz,
  locale,
  dictionary,
  playable = true,
}: QuizCardProps) {
  const questionCount = quiz.rounds.reduce(
    (sum, round) => sum + round.questionCount,
    0,
  );

  if (!playable) {
    return (
      <div className="flex h-full flex-col justify-between rounded-[1.75rem] bg-pub-panel/45 p-6 ring-1 ring-cream/8">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-cream-muted/70 uppercase">
            {locale === "da" ? "Kommer snart" : "Coming soon"}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-cream/85">
            {quiz.title[locale]}
          </h3>
          <p className="mt-1.5 text-sm text-cream-muted/80">
            {quiz.subtitle[locale]}
          </p>
        </div>

        <p className="mt-5 text-xs font-medium text-cream-muted/65 tabular-nums">
          {quiz.rounds.length} {dictionary.quizzes.roundsUnit} ·{" "}
          {quiz.estimatedMinutes} {dictionary.quizzes.minutesUnit}
        </p>
      </div>
    );
  }

  return (
    <Link
      href={`/${locale}/quizzes/${quiz.slug}/setup`}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-pub-surface via-pub-panel to-pub-bg p-7 shadow-[0_24px_60px_rgba(0,0,0,0.36)] ring-1 ring-cream/12 transition duration-300 hover:-translate-y-1 hover:ring-brass/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-magenta/20 blur-2xl transition duration-500 group-hover:scale-125"
      />

      <div className="relative min-w-0">
        <p className="text-xs font-semibold tracking-[0.16em] text-brass-soft uppercase">
          {quiz.vibeTag[locale]}
        </p>

        <h3
          lang={locale}
          className="mt-2.5 break-words font-display text-[1.4rem] font-semibold leading-tight tracking-tight text-cream sm:text-[1.55rem] xl:text-[1.7rem]"
        >
          {quiz.title[locale].replace(
            "Fredagsstamgæsten",
            "Fredags\u00ADstamgæsten",
          )}
        </h3>

        <p className="mt-2.5 text-base leading-relaxed text-cream-muted">
          {quiz.subtitle[locale]}
        </p>
      </div>

      <div className="relative mt-8 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-cream-muted/90 tabular-nums">
          {questionCount} {dictionary.setup.questionsUnit} ·{" "}
          {quiz.estimatedMinutes} {dictionary.quizzes.minutesUnit}
        </p>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brass to-magenta px-5 py-2.5 text-sm font-bold text-pub-bg shadow-lg transition group-hover:scale-105">
          <span>{dictionary.quizzes.configureCta}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
