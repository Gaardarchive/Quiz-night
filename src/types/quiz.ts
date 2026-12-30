import type { Locale, LocalizedText, QuizmasterCue, QuizmasterMood } from "./quizmaster";

export type QuizCategory =
  | "general"
  | "nordic"
  | "music"
  | "film_tv"
  | "science";

export type QuizDifficulty = "casual" | "balanced" | "fiendish";

export type QuestionType =
  | "multiple_choice"
  | "true_false"
  | "image"
  | "audio"
  | "closest_number"
  | "open_answer"
  | "ordering";

export type PlayableQuestionFormat =
  | "multiple_choice"
  | "true_false"
  | "open_answer"
  | "numerical";

export type TimerPreset = "relaxed" | "standard" | "pub_speed";

export const TIMER_SECONDS: Record<TimerPreset, number> = {
  relaxed: 45,
  standard: 30,
  pub_speed: 20,
};

export interface QuizQuestionOption {
  id: string;
  label: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  roundNumber: number;
  orderInRound: number;
  format: PlayableQuestionFormat;
  points: number;
  prompt: LocalizedText;
  /** Used for `multiple_choice` questions. */
  options?: QuizQuestionOption[];
  /** Matching option id for `multiple_choice`. */
  correctOptionId?: string;
  /** Used for `true_false` questions. */
  correctBoolean?: boolean;
  /** Exact numeric answer for `numerical` (closest-number) questions. */
  correctNumber?: number;
  /** Optional unit shown after the numeric answer (e.g. "m", "km", "år"). */
  numberUnit?: LocalizedText;
  /** Canonical text answer shown on reveal (required for every format). */
  answerText: LocalizedText;
  /** Entertaining, verified explanation displayed after revealing the answer. */
  explanation: LocalizedText;
  /** Optional Party Henrik contextual reaction after the reveal. */
  hostReaction?: LocalizedText;
  /** Optional mood for Henrik when reacting to this specific question. */
  reactionMood?: QuizmasterMood;
}

export interface PlayableQuizRound {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  introLine: LocalizedText;
  partyIntroLine?: LocalizedText;
  questions: QuizQuestion[];
}

export interface PlayableQuiz {
  slug: string;
  title: LocalizedText;
  introLine: LocalizedText;
  partyIntroLine?: LocalizedText;
  rounds: PlayableQuizRound[];
}

export interface QuizRoundSummary {
  id: string;
  number: number;
  title: LocalizedText;
  description: LocalizedText;
  questionCount: number;
  questionTypes: QuestionType[];
  hostNote: LocalizedText;
}

export interface QuizSummary {
  slug: string;
  category: QuizCategory;
  difficulty: QuizDifficulty;
  featured: boolean;
  estimatedMinutes: number;
  totalPoints: number;
  /** Warm accent tone key used for visual distinction on TV cards. */
  accentTone: "brass" | "emerald" | "coral" | "slate";
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  vibeTag: LocalizedText;
  idealTeamSize: LocalizedText;
  recommendedTimer: TimerPreset;
  hostPitch: QuizmasterCue;
  rounds: QuizRoundSummary[];
}

export interface QuizHostSetup {
  locale: Locale;
  teamNames: string[];
  timerPreset: TimerPreset;
  subtitlesEnabled: boolean;
  voicePreviewEnabled: boolean;
  volume?: number;
}
