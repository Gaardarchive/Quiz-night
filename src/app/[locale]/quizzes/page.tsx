import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { QuizmasterCueTrigger } from "@/components/quizmaster";
import { QuizCard } from "@/components/quizzes/QuizCard";
import { getAllQuizzes, isQuizPlayable } from "@/content/quizzes";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";

const EXAMPLE_TOPICS = {
  da: ["Fodbold", "Biologi", "90'er-musik", "Teamdag"],
  en: ["Football", "Biology", "90s Music", "Team Day"],
};

export default async function QuizzesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const allQuizzes = getAllQuizzes();
  const playableQuizzes = allQuizzes.filter((quiz) =>
    isQuizPlayable(quiz.slug),
  );
  const comingSoonQuizzes = allQuizzes.filter(
    (quiz) => !isQuizPlayable(quiz.slug),
  );

  return (
    <div className="space-y-12">
      <QuizmasterCueTrigger dialogueKey="libraryIntro" mood="amused" />

      <header>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-cream sm:text-6xl">
          {dictionary.quizzes.title}
        </h1>
        <p className="mt-3 max-w-xl text-lg text-cream-muted">
          {dictionary.quizzes.subtitle}
        </p>
      </header>

      {/* Core product — always the #1 first choice */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-pub-elevated via-pub-panel to-pub-bg p-7 shadow-2xl ring-1 ring-brass/40 sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-magenta/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-brass/15 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-300/35">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "da"
                  ? "Første valg · Fair play"
                  : "Top pick · Fair play"}
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              {locale === "da"
                ? "Lav en blind AI-quiz om hvad som helst"
                : "Create a blind AI quiz on anything"}
            </h2>

            <p className="text-base leading-relaxed text-cream-muted">
              {locale === "da"
                ? "Vælg emne, antal og sværhedsgrad. Spørgsmålene forsegles — så du selv kan spille med på helt fair vilkår."
                : "Pick a topic, length, and difficulty. Questions stay sealed so you can play along fairly too."}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {EXAMPLE_TOPICS[locale].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-pub-bg/70 px-3 py-1 text-xs font-medium text-brass-soft ring-1 ring-cream/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <Link
            href={`/${locale}/create`}
            className="inline-flex h-16 shrink-0 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-brass via-violet to-magenta px-8 text-lg font-bold text-pub-bg shadow-xl transition hover:scale-[1.02] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <span>
              {locale === "da" ? "Lav AI-quiz nu" : "Create AI Quiz"}
            </span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-xs font-semibold tracking-[0.2em] text-cream-muted uppercase">
          {locale === "da"
            ? "Eller vælg en færdig quiz"
            : "Or pick a ready-made quiz"}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {playableQuizzes.map((quiz) => (
            <QuizCard
              key={quiz.slug}
              quiz={quiz}
              locale={locale}
              dictionary={dictionary}
              playable
            />
          ))}
        </div>
      </section>

      {comingSoonQuizzes.length > 0 ? (
        <section className="border-t border-cream/10 pt-8">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-cream-muted uppercase">
            {locale === "da" ? "Kommer snart" : "Coming soon"}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {comingSoonQuizzes.map((quiz) => (
              <QuizCard
                key={quiz.slug}
                quiz={quiz}
                locale={locale}
                dictionary={dictionary}
                playable={false}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
