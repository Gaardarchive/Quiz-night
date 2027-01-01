"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { QuizPlayerClient } from "@/components/play/QuizPlayerClient";
import {
  customQuizToPlayable,
  getCustomQuizById,
  type CustomQuizRecord,
} from "@/lib/customQuizzes";
import type { Locale } from "@/types/quizmaster";

interface CustomQuizPlayerClientProps {
  id: string;
  locale: Locale;
}

export function CustomQuizPlayerClient({
  id,
  locale,
}: CustomQuizPlayerClientProps) {
  const [record, setRecord] = useState<CustomQuizRecord | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setRecord(getCustomQuizById(id));
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [id]);

  if (!loaded) {
    return (
      <div className="py-16 text-center text-cream-muted">
        {locale === "da" ? "Indlæser din quiz…" : "Loading your quiz…"}
      </div>
    );
  }

  if (!record || record.questions.filter((q) => q.prompt.trim()).length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-pub-panel/85 p-8 text-center ring-1 ring-cream/12">
        <p className="font-display text-2xl font-semibold text-cream">
          {locale === "da" ? "Quiz ikke fundet" : "Quiz not found"}
        </p>
        <p className="mt-2 text-sm text-cream-muted">
          {locale === "da"
            ? "Bruger-quizzer gemmes lokalt i denne browser."
            : "Custom quizzes are saved locally in this browser."}
        </p>
        <Link
          href={`/${locale}/create`}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-bold text-pub-bg"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{locale === "da" ? "Til quiz-byggeren" : "Back to builder"}</span>
        </Link>
      </div>
    );
  }

  const playable = customQuizToPlayable(record);

  return (
    <QuizPlayerClient
      quiz={playable}
      locale={locale}
      isCustomQuiz
      defaultReadQuestionsAloud={record.readQuestionsAloud}
    />
  );
}
