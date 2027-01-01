import type {
  PlayableQuestionFormat,
  PlayableQuiz,
  QuizQuestion,
  TimerPreset,
} from "@/types/quiz";
import type { Locale } from "@/types/quizmaster";

export interface CustomQuestionDraft {
  id: string;
  format: PlayableQuestionFormat;
  prompt: string;
  options: [string, string, string, string];
  correctOptionIndex: 0 | 1 | 2 | 3;
  correctBoolean: boolean;
  correctNumber: string;
  numberUnit: string;
  openAnswer: string;
  explanation: string;
  /** Origin of the question so user questions stay distinct from AI-generated ones. */
  source?: "user" | "ai";
  /** "auto" lets the quiz mix it in anywhere; "fixed" pins it to `fixedPosition` (1-indexed). */
  positionMode?: "auto" | "fixed";
  fixedPosition?: number;
}

export type CustomQuizDifficulty = "easy" | "normal" | "challenging" | "expert";

export interface CustomQuizRecord {
  id: string;
  title: string;
  description: string;
  locale: Locale;
  timerPreset: TimerPreset;
  readQuestionsAloud: boolean;
  /** Target total length when AI fills the remaining slots. */
  targetQuestionCount?: number;
  /** Target difficulty passed to the quiz coach / future AI generator. */
  difficulty?: CustomQuizDifficulty;
  questions: CustomQuestionDraft[];
  updatedAt: string;
}

const STORAGE_KEY = "quiz-night:custom-quizzes-v1";

export function createEmptyQuestion(): CustomQuestionDraft {
  return {
    id: `cq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    format: "multiple_choice",
    prompt: "",
    options: ["", "", "", ""],
    correctOptionIndex: 0,
    correctBoolean: true,
    correctNumber: "",
    numberUnit: "",
    openAnswer: "",
    explanation: "",
    source: "user",
    positionMode: "auto",
  };
}

/**
 * Places every `positionMode: "fixed"` question at its chosen 1-indexed slot
 * (clamped to valid range) and fills the remaining slots with `auto` questions.
 */
export function assembleQuizOrder(
  questions: CustomQuestionDraft[],
): CustomQuestionDraft[] {
  const active = questions.filter((q) => q.prompt.trim().length > 0);
  if (active.length <= 1) return active;

  const total = active.length;
  const slots: Array<CustomQuestionDraft | null> = new Array(total).fill(null);
  const unplaced: CustomQuestionDraft[] = [];

  const fixed = active
    .filter((q) => q.positionMode === "fixed" && typeof q.fixedPosition === "number")
    .sort((a, b) => (a.fixedPosition ?? 1) - (b.fixedPosition ?? 1));

  const auto = active.filter(
    (q) => q.positionMode !== "fixed" || typeof q.fixedPosition !== "number",
  );

  for (const q of fixed) {
    const desiredIdx = Math.max(
      0,
      Math.min(total - 1, Math.round(q.fixedPosition ?? 1) - 1),
    );
    if (slots[desiredIdx] === null) {
      slots[desiredIdx] = q;
    } else {
      unplaced.push(q);
    }
  }

  // Shuffle "auto" questions slightly when mixing user + AI questions together
  const pool = [...unplaced, ...auto];
  let cursor = 0;
  for (let i = 0; i < total; i++) {
    if (slots[i] === null && cursor < pool.length) {
      slots[i] = pool[cursor++];
    }
  }

  return slots.filter((item): item is CustomQuestionDraft => item !== null);
}

export function listCustomQuizzes(): CustomQuizRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CustomQuizRecord[]) : [];
  } catch {
    return [];
  }
}

export function getCustomQuizById(id: string): CustomQuizRecord | null {
  return listCustomQuizzes().find((q) => q.id === id) ?? null;
}

export function saveCustomQuiz(quiz: CustomQuizRecord): CustomQuizRecord[] {
  const existing = listCustomQuizzes();
  const next = [
    { ...quiz, updatedAt: new Date().toISOString() },
    ...existing.filter((item) => item.id !== quiz.id),
  ];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors.
  }
  return next;
}

export function deleteCustomQuiz(id: string): CustomQuizRecord[] {
  const next = listCustomQuizzes().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors.
  }
  return next;
}

/**
 * Converts a user's browser-saved quiz draft into the standard `PlayableQuiz`
 * format so it runs directly inside our existing TV quiz player.
 */
export function customQuizToPlayable(record: CustomQuizRecord): PlayableQuiz {
  const optionIds = ["a", "b", "c", "d"] as const;
  const both = (text: string) => ({ da: text, en: text });

  const orderedQuestions = assembleQuizOrder(record.questions);
  const questions: QuizQuestion[] = orderedQuestions.map((q, idx) => {
      const base = {
        id: q.id,
        roundNumber: 1,
        orderInRound: idx + 1,
        format: q.format,
        points: 1,
        prompt: both(q.prompt.trim()),
        explanation: both(
          q.explanation.trim() ||
            (record.locale === "da"
              ? "Hjemmelavet quizspørgsmål!"
              : "Custom quiz question!"),
        ),
      };

      if (q.format === "multiple_choice") {
        const opts = q.options.map((label, i) => ({
          id: optionIds[i],
          label: both(label.trim() || `${["A", "B", "C", "D"][i]}`),
        }));
        const correctId = optionIds[q.correctOptionIndex];
        const correctLabel = opts[q.correctOptionIndex]?.label.da ?? "";
        return {
          ...base,
          options: opts,
          correctOptionId: correctId,
          answerText: both(correctLabel),
        };
      }

      if (q.format === "true_false") {
        const label = q.correctBoolean
          ? { da: "Sandt", en: "True" }
          : { da: "Falsk", en: "False" };
        return {
          ...base,
          correctBoolean: q.correctBoolean,
          answerText: label,
        };
      }

      if (q.format === "numerical") {
        const num = Number(q.correctNumber.replace(",", "."));
        const validNum = Number.isNaN(num) ? 0 : num;
        const unit = q.numberUnit.trim();
        const text = unit ? `${validNum} ${unit}` : String(validNum);
        return {
          ...base,
          correctNumber: validNum,
          numberUnit: unit ? both(unit) : undefined,
          answerText: both(text),
        };
      }

      return {
        ...base,
        answerText: both(q.openAnswer.trim() || "—"),
      };
    });

  return {
    slug: `custom-${record.id}`,
    title: both(record.title.trim() || "Min quiz"),
    introLine: {
      da: `Velkommen til ${record.title.trim() || "jeres egen quiz"}!`,
      en: `Welcome to ${record.title.trim() || "your custom quiz"}!`,
    },
    partyIntroLine: {
      da: "JA, SKAT! Hæld noget med bobler op — nu er det showtime!",
      en: "YES DARLING! Pour yourself something fizzy — it's showtime!",
    },
    rounds: [
      {
        id: `custom-r1-${record.id}`,
        number: 1,
        title: both(record.title.trim() || "Min quiz"),
        subtitle: both(record.description.trim() || ""),
        introLine: {
          da: `Her kommer ${questions.length} spørgsmål!`,
          en: `Here come ${questions.length} questions!`,
        },
        partyIntroLine: {
          da: "TROMMEHVIRVEL, TAK! Så kører vi jeres egen quiz!",
          en: "DRUMROLL PLEASE! Let's play your very own quiz!",
        },
        questions,
      },
    ],
  };
}
