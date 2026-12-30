import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { QuizmasterCueTrigger } from "@/components/quizmaster";
import { QuizSetupClient } from "@/components/setup/QuizSetupClient";
import { getAllQuizzes, getQuizBySlug, isQuizPlayable } from "@/content/quizzes";
import { getDictionary } from "@/i18n";
import { isLocale, locales } from "@/i18n/config";

export function generateStaticParams() {
  const quizzes = getAllQuizzes();
  return locales.flatMap((locale) =>
    quizzes.map((quiz) => ({ locale, slug: quiz.slug })),
  );
}

export default async function QuizSetupPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const quiz = getQuizBySlug(slug);
  if (!quiz) notFound();

  const dictionary = getDictionary(locale);
  const totalQuestions = quiz.rounds.reduce(
    (sum, round) => sum + round.questionCount,
    0,
  );

  return (
    <div className="space-y-8">
      <QuizmasterCueTrigger dialogueKey="setupIntro" mood="welcoming" />

      <header>
        <Link
          href={`/${locale}/quizzes`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-cream-muted transition hover:text-brass-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {dictionary.setup.backToQuizzes}
        </Link>

        <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
          {quiz.title[locale]}
        </h1>

        <p className="mt-2 text-sm font-medium text-cream-muted tabular-nums">
          {quiz.rounds.length} {dictionary.quizzes.roundsUnit} · {totalQuestions}{" "}
          {dictionary.setup.questionsUnit} · {quiz.estimatedMinutes}{" "}
          {dictionary.quizzes.minutesUnit}
        </p>
      </header>

      <QuizSetupClient
        quiz={quiz}
        locale={locale}
        dictionary={dictionary}
        isPlayable={isQuizPlayable(quiz.slug)}
      />

      {/* Compact running order */}
      <section className="pt-1">
        <h2 className="text-xs font-semibold tracking-[0.2em] text-cream-muted uppercase">
          {dictionary.setup.roundsTitle}
        </h2>

        <ol className="mt-3 divide-y divide-cream/8">
          {quiz.rounds.map((round) => (
            <li
              key={round.id}
              className="flex items-baseline justify-between gap-4 py-3"
            >
              <div className="flex items-baseline gap-3.5">
                <span className="font-display text-base font-semibold text-brass tabular-nums">
                  {String(round.number).padStart(2, "0")}
                </span>
                <span className="font-medium text-cream">
                  {round.title[locale]}
                </span>
              </div>
              <span className="shrink-0 text-xs text-cream-muted/80 tabular-nums">
                {round.questionCount} {dictionary.setup.questionsUnit}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
