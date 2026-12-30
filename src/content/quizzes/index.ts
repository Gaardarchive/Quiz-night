import type {
  PlayableQuiz,
  QuizCategory,
  QuizDifficulty,
  QuizSummary,
} from "@/types/quiz";
import { CURATED_QUIZZES } from "./data";
import { BRAVO_BADMINTON_BRANDS_QUIZ } from "./playable/bravo-badminton-brands";
import { NEW_YEARS_2026_QUIZ } from "./playable/new-years-2026";
import { THE_FRIDAY_REGULAR_QUIZ } from "./playable/the-friday-regular";

const PLAYABLE_QUIZZES: Record<string, PlayableQuiz> = {
  [BRAVO_BADMINTON_BRANDS_QUIZ.slug]: BRAVO_BADMINTON_BRANDS_QUIZ,
  [NEW_YEARS_2026_QUIZ.slug]: NEW_YEARS_2026_QUIZ,
  [THE_FRIDAY_REGULAR_QUIZ.slug]: THE_FRIDAY_REGULAR_QUIZ,
};

export function getAllQuizzes(): QuizSummary[] {
  return CURATED_QUIZZES;
}

export function getFeaturedQuizzes(): QuizSummary[] {
  return CURATED_QUIZZES.filter((quiz) => quiz.featured);
}

export function getQuizBySlug(slug: string): QuizSummary | undefined {
  return CURATED_QUIZZES.find((quiz) => quiz.slug === slug);
}

export function getPlayableQuizBySlug(slug: string): PlayableQuiz | undefined {
  return PLAYABLE_QUIZZES[slug];
}

export function getPlayableQuizSlugs(): string[] {
  return Object.keys(PLAYABLE_QUIZZES);
}

export function isQuizPlayable(slug: string): boolean {
  return slug in PLAYABLE_QUIZZES;
}

export function getAvailableCategories(): QuizCategory[] {
  return Array.from(new Set(CURATED_QUIZZES.map((quiz) => quiz.category)));
}

export function getAvailableDifficulties(): QuizDifficulty[] {
  const order: QuizDifficulty[] = ["casual", "balanced", "fiendish"];
  return order.filter((level) =>
    CURATED_QUIZZES.some((quiz) => quiz.difficulty === level),
  );
}

export function getQuizTotalQuestions(quiz: QuizSummary): number {
  return quiz.rounds.reduce((sum, round) => sum + round.questionCount, 0);
}
