import type { QuizQuestion } from "@/types/quiz";
import type { RoomAnswerRow } from "./types";

export interface ScoredAnswerResult {
  answerId: string;
  playerId: string;
  isCorrect: boolean;
  pointsAwarded: number;
}

const ROMAN_NUMERALS: Record<string, string> = {
  ii: "2",
  iii: "3",
  iv: "4",
  v: "5",
  vi: "6",
  vii: "7",
  viii: "8",
  ix: "9",
  x: "10",
  xi: "11",
  xii: "12",
  xiii: "13",
  xiv: "14",
  xv: "15",
};

/**
 * Strips diacritics (e.g. "Pogačar" -> "pogacar", "é" -> "e"), removes hints
 * in parentheses, drops filler articles, and turns Roman numerals into digits
 * (e.g. "Artemis II" -> "artemis 2").
 */
export function normalizeOpenText(raw: string): string {
  const folded = raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents/carons/tildes (č -> c, é -> e, å -> a)
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/\([^)]*\)/g, " ") // Strip hints in parentheses like "(play well)"
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\b(a|an|the|en|et|det|den|captain)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!folded) return "";

  const tokens = folded.split(" ").map((token, idx) => {
    if (ROMAN_NUMERALS[token]) return ROMAN_NUMERALS[token];
    // Convert standalone trailing/mid "i" to "1" (e.g. "World War I" -> "world war 1")
    if (token === "i" && idx > 0) return "1";
    return token;
  });

  return tokens.join(" ");
}

function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }

  return prev[b.length];
}

function similarityRatio(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshteinDistance(a, b) / maxLen;
}

function extractDigits(text: string): string {
  return (text.match(/\d+/g) ?? []).join(",");
}

const FUZZY_MATCH_THRESHOLD = 0.85;

function isFuzzyMatch(userNorm: string, target: string): boolean {
  if (target.length < 4) return false;
  // Never fuzzy-match across different numbers (e.g. "Artemis 3" != "Artemis 2").
  if (extractDigits(userNorm) !== extractDigits(target)) return false;
  return similarityRatio(userNorm, target) >= FUZZY_MATCH_THRESHOLD;
}

export function isOpenAnswerMatch(
  submitted: string,
  question: QuizQuestion,
): boolean {
  const userNorm = normalizeOpenText(submitted);
  if (!userNorm) return false;

  const candidates = [question.answerText.da, question.answerText.en]
    .map(normalizeOpenText)
    .filter(Boolean);

  for (const target of candidates) {
    if (userNorm === target) return true;

    // Fuzzy ~85%+ similarity match (absorbs minor typos & foreign spellings)
    if (isFuzzyMatch(userNorm, target)) {
      return true;
    }

    // Allow matching full surname / multi-word core (e.g. "Pogacar" for "Tadej Pogačar")
    const targetWords = target.split(" ").filter((w) => w.length >= 3);
    if (targetWords.length >= 2) {
      const surname = targetWords[targetWords.length - 1];
      if (userNorm === surname || isFuzzyMatch(userNorm, surname)) {
        return true;
      }
    }

    if (
      target.length >= 4 &&
      userNorm.length >= 4 &&
      extractDigits(userNorm) === extractDigits(target) &&
      (userNorm.includes(target) || target.includes(userNorm))
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Automatically scores ALL four question formats so Henrik can host hands-free:
 * - multiple_choice: exact option id
 * - true_false: exact boolean
 * - numerical: closest guess wins (ties share the point)
 * - open_answer: diacritic-free, Roman-numeral & fuzzy (~86%) match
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
