import { notFound } from "next/navigation";
import { PhoneTvPairClient } from "@/components/tv/PhoneTvPairClient";
import { getAllQuizzes, isQuizPlayable } from "@/content/quizzes";
import { isLocale } from "@/i18n/config";

export default async function PhoneTvPairPage({
  params,
}: {
  params: Promise<{ locale: string; pairCode: string }>;
}) {
  const { locale, pairCode } = await params;
  if (!isLocale(locale)) notFound();

  const normalized = pairCode.replace(/\D/g, "").slice(0, 6);
  if (!normalized) notFound();

  const readyQuizzes = getAllQuizzes()
    .filter((q) => isQuizPlayable(q.slug))
    .map((q) => ({
      slug: q.slug,
      title: q.title[locale],
      questionCount: q.rounds.reduce((sum, r) => sum + r.questionCount, 0),
    }));

  return (
    <PhoneTvPairClient
      pairCode={normalized}
      locale={locale}
      readyQuizzes={readyQuizzes}
    />
  );
}
