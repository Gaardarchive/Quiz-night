"use client";

import { useMemo, useState } from "react";
import type { Dictionary } from "@/i18n";
import type { QuizCategory, QuizDifficulty, QuizSummary } from "@/types/quiz";
import type { Locale } from "@/types/quizmaster";
import { QuizCard } from "./QuizCard";

interface QuizCatalogClientProps {
  quizzes: QuizSummary[];
  categories: QuizCategory[];
  difficulties: QuizDifficulty[];
  locale: Locale;
  dictionary: Dictionary;
}

export function QuizCatalogClient({
  quizzes,
  categories,
  locale,
  dictionary,
}: QuizCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | "all">(
    "all",
  );

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return quizzes;
    return quizzes.filter((quiz) => quiz.category === selectedCategory);
  }, [quizzes, selectedCategory]);

  return (
    <div>
      {/* Single, calm category pill strip */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
            selectedCategory === "all"
              ? "bg-gradient-to-r from-magenta to-violet text-cream shadow-[0_8px_24px_rgba(255,59,148,0.3)]"
              : "bg-pub-panel/80 text-cream-muted ring-1 ring-cream/10 hover:text-cream"
          }`}
        >
          {dictionary.quizzes.allCategories}
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              selectedCategory === category
                ? "bg-gradient-to-r from-magenta to-violet text-cream shadow-[0_8px_24px_rgba(255,59,148,0.3)]"
                : "bg-pub-panel/80 text-cream-muted ring-1 ring-cream/10 hover:text-cream"
            }`}
          >
            {dictionary.categories[category]}
          </button>
        ))}
      </div>

      {/* Poster grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((quiz) => (
            <QuizCard
              key={quiz.slug}
              quiz={quiz}
              locale={locale}
              dictionary={dictionary}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[2rem] bg-pub-panel/70 px-6 py-14 text-center ring-1 ring-cream/10">
          <h3 className="font-display text-2xl font-semibold text-cream">
            {dictionary.quizzes.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-cream-muted">
            {dictionary.quizzes.emptyBody}
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className="mt-6 rounded-full bg-brass px-6 py-2.5 text-sm font-bold text-pub-bg transition hover:bg-brass-soft"
          >
            {dictionary.quizzes.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
}
