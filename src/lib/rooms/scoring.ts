import type { QuizQuestion } from "@/types/quiz";
import type { RoomAnswerRow } from "./types";

export interface ScoredAnswerResult {
  answerId: string;
  playerId: string;
  isCorrect: boolean;
  pointsAwarded: number;
}

function normalizeOpenText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ") // Strip hints in parentheses like "(play well)"
    .replace(/[^a-z0-9æøåéüö\s]/gi, " ")
    .replace(/\b(a|an|the|en|et|det|den|captain)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isOpenAnswerMatch(submitted: string, question: QuizQuestion): boolean {
  const userNorm = normalizeOpenText(submitted);
  if (!userNorm) return false;

  const candidates = [question.answerText.da, question.answerText.en]
    .map(normalizeOpenText)
    .filter(Boolean);

  for (const target of candidates) {
    if (userNorm === target) return true;
    // Allow matching full surname / multi-word core (e.g. "Axelsen" for "Viktor Axelsen", "Lee" for "Captain Lee Rosbach")
    const targetWords = target.split(" ").filter((w) => w.length >= 3);
    if (targetWords.length >= 2 && targetWords[targetWords.length - 1] === userNorm) {
      return true;
    }
    if (target.length >= 4 && (userNorm.includes(target) || target.includes(userNorm))) {
      // Only accept substring match if user wrote a substantial portion (>= 4 chars)
      if (userNorm.length >= 4) return true;
    }
  }

  return false;
}

/**
 * Automatically scores ALL four question formats so Henrik can host hands-free:
 * - multiple_choice: exact option id
 * - true_false: exact boolean
 * - numerical: closest guess wins (ties share the point)
 * - open_answer: smart normalized match (host can still override manually)
 */
export function computeAutoScores(
  question: QuizQuestion,
  answers: RoomAnswerRow[],
): ScoredAnswerResult[] {
  if (question.format === "open_answer") {
    return answers.map((ans) => {
      const ok = isOpenAnswerMatch(ans.answer_text, question);
      return {
        answerId: ans.id,
        playerId: ans.player_id,
        isCorrect: ok,
        pointsAwarded: ok ? question.points : 0,
      };
    });
  }

  if (question.format === "multiple_choice") {
    return answers.map((ans) => {
      const ok = ans.selected_option_id === question.correctOptionId;
      return {
        answerId: ans.id,
        playerId: ans.player_id,
        isCorrect: ok,
        pointsAwarded: ok ? question.points : 0,
      };
    });
  }

  if (question.format === "true_false") {
    return answers.map((ans) => {
      const ok = ans.selected_boolean === question.correctBoolean;
      return {
        answerId: ans.id,
        playerId: ans.player_id,
        isCorrect: ok,
        pointsAwarded: ok ? question.points : 0,
      };
    });
  }

  // Numerical (closest-number wins; ties share the point!)
  if (
    question.format === "numerical" &&
    typeof question.correctNumber === "number"
  ) {
    const valid = answers.filter((ans) => typeof ans.numeric_value === "number");
    if (valid.length === 0) {
      return answers.map((ans) => ({
        answerId: ans.id,
        playerId: ans.player_id,
        isCorrect: false,
        pointsAwarded: 0,
      }));
    }

    const target = question.correctNumber;
    const minDiff = Math.min(
      ...valid.map((ans) => Math.abs((ans.numeric_value as number) - target)),
    );

    return answers.map((ans) => {
      const ok =
        typeof ans.numeric_value === "number" &&
        Math.abs(ans.numeric_value - target) === minDiff;
      return {
        answerId: ans.id,
        playerId: ans.player_id,
        isCorrect: ok,
        pointsAwarded: ok ? question.points : 0,
      };
    });
  }

  return [];
}
