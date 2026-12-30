import { notFound } from "next/navigation";
import { QuizPlayerClient } from "@/components/play/QuizPlayerClient";
import { getPlayableQuizBySlug, getPlayableQuizSlugs } from "@/content/quizzes";
import { isLocale, locales } from "@/i18n/config";

export function generateStaticParams() {
  const slugs = getPlayableQuizSlugs();
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export default async function QuizPlayPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const playableQuiz = getPlayableQuizBySlug(slug);
  if (!playableQuiz) notFound();

  return <QuizPlayerClient quiz={playableQuiz} locale={locale} />;
}
