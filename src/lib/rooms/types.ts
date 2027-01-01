import type { HenrikId } from "@/types/henrik";
import type { PlayableQuiz } from "@/types/quiz";
import type { Locale } from "@/types/quizmaster";

export type RoomStatus =
  | "lobby"
  | "round_intro"
  | "question"
  | "reveal"
  | "round_summary"
  | "final";

export interface RoomRow {
  code: string;
  quiz_slug: string;
  /** Optional inline quiz payload for sealed AI / custom quizzes played live. */
  custom_quiz_json?: PlayableQuiz | null;
  locale: Locale;
  henrik_id: HenrikId;
  status: RoomStatus;
  round_idx: number;
  question_idx: number;
  timer_seconds: number;
  is_paused: boolean;
  question_started_at: string | null;
  host_secret: string;
  created_at: string;
}

export interface RoomPlayerRow {
  id: string;
  room_code: string;
  name: string;
  score: number;
  joined_at: string;
}

export interface RoomAnswerRow {
  id: string;
  room_code: string;
  player_id: string;
  question_id: string;
  answer_text: string;
  selected_option_id: string | null;
  selected_boolean: boolean | null;
  numeric_value: number | null;
  is_correct: boolean | null;
  points_awarded: number;
  submitted_at: string;
}

export interface PlayerSession {
  playerId: string;
  name: string;
  roomCode: string;
}
