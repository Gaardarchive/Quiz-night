import { notFound } from "next/navigation";
import { QuizmasterCueTrigger } from "@/components/quizmaster";
import { QuizCard } from "@/components/quizzes/QuizCard";
import { getAllQuizzes, isQuizPlayable } from "@/content/quizzes";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";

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

      <section className="grid gap-6 md:grid-cols-2">
        {playableQuizzes.map((quiz) => (
          <QuizCard
            key={quiz.slug}
            quiz={quiz}
            locale={locale}
            dictionary={dictionary}
            playable
          />
        ))}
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
