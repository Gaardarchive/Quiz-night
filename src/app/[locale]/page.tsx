import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeHeroClient } from "@/components/home/HomeHeroClient";
import { QuizmasterCueTrigger } from "@/components/quizmaster";
import { QuizCard } from "@/components/quizzes/QuizCard";
import { getAllQuizzes, isQuizPlayable } from "@/content/quizzes";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const playableQuizzes = getAllQuizzes().filter((quiz) =>
    isQuizPlayable(quiz.slug),
  );

  return (
    <div className="space-y-14 lg:space-y-16">
      <QuizmasterCueTrigger dialogueKey="greeting" mood="welcoming" />

      <HomeHeroClient locale={locale} dictionary={dictionary} />

      {/* Ready to play right now */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            {dictionary.home.featuredTitle}
          </h2>
          <Link
            href={`/${locale}/quizzes`}
            className="text-sm font-semibold text-magenta-soft transition hover:text-brass-soft"
          >
            {dictionary.home.viewAllCta} →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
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
    </div>
  );
}
