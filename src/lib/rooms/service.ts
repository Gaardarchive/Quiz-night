import { getSupabaseClient } from "@/lib/supabase/client";
import type { HenrikId } from "@/types/henrik";
import type { PlayableQuiz, QuizQuestion } from "@/types/quiz";
import type { Locale } from "@/types/quizmaster";
import { computeAutoScores } from "./scoring";
import type {
  PlayerSession,
  RoomAnswerRow,
  RoomPlayerRow,
  RoomRow,
  RoomStatus,
} from "./types";

const HOST_SECRET_PREFIX = "quiz-night:host-secret:";
const PLAYER_SESSION_PREFIX = "quiz-night:player-session:";

function generateRoomCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function generateSecret(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function saveHostSecret(code: string, secret: string) {
  try {
    window.localStorage.setItem(`${HOST_SECRET_PREFIX}${code}`, secret);
  } catch {
    // Ignore storage errors.
  }
}

export function loadHostSecret(code: string): string | null {
  try {
    return window.localStorage.getItem(`${HOST_SECRET_PREFIX}${code}`);
  } catch {
    return null;
  }
}

export function savePlayerSession(session: PlayerSession) {
  try {
    window.localStorage.setItem(
      `${PLAYER_SESSION_PREFIX}${session.roomCode}`,
      JSON.stringify(session),
    );
  } catch {
    // Ignore storage errors.
  }
}

export function loadPlayerSession(code: string): PlayerSession | null {
  try {
    const raw = window.localStorage.getItem(`${PLAYER_SESSION_PREFIX}${code}`);
    if (!raw) return null;
    return JSON.parse(raw) as PlayerSession;
  } catch {
    return null;
  }
}

export async function createRoom(params: {
  quizSlug: string;
  locale: Locale;
  henrikId: HenrikId;
  timerSeconds: number;
  customQuiz?: PlayableQuiz | null;
}): Promise<RoomRow> {
  const supabase = getSupabaseClient();
  const hostSecret = generateSecret();

  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateRoomCode();
    const rowPayload: Record<string, unknown> = {
      code,
      quiz_slug: params.quizSlug,
      locale: params.locale,
      henrik_id: params.henrikId,
      status: "lobby" satisfies RoomStatus,
      round_idx: 0,
      question_idx: 0,
      timer_seconds: params.timerSeconds,
      is_paused: false,
      host_secret: hostSecret,
    };
    if (params.customQuiz) {
      rowPayload.custom_quiz_json = params.customQuiz;
    }

    const { data, error } = await supabase
      .from("rooms")
      .insert(rowPayload)
      .select()
      .single();

    if (!error && data) {
      saveHostSecret(code, hostSecret);
      return data as RoomRow;
    }

    // Retry on duplicate room code (Postgres 23505)
    if (error && error.code !== "23505") {
      throw error;
    }
  }

  throw new Error("Could not allocate a free room code. Please try again.");
}

export async function fetchRoom(code: string): Promise<RoomRow | null> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("code", code)
    .maybeSingle();
  if (error) throw error;
  return (data as RoomRow) ?? null;
}

export async function fetchRoomPlayers(code: string): Promise<RoomPlayerRow[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("room_players")
    .select("*")
    .eq("room_code", code)
    .order("joined_at", { ascending: true });
  if (error) throw error;
  return (data as RoomPlayerRow[]) ?? [];
}

export async function fetchRoomAnswers(
  code: string,
  questionId?: string,
): Promise<RoomAnswerRow[]> {
  const supabase = getSupabaseClient();
  let query = supabase
    .from("room_answers")
    .select("*")
    .eq("room_code", code);

  if (questionId) {
    query = query.eq("question_id", questionId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data as RoomAnswerRow[]) ?? [];
}

export async function joinRoomAsPlayer(
  code: string,
  name: string,
): Promise<RoomPlayerRow> {
  const supabase = getSupabaseClient();
  const trimmed = name.trim().slice(0, 32);
  if (!trimmed) {
    throw new Error("Please enter a name.");
  }

  const { data, error } = await supabase
    .from("room_players")
    .insert({
      room_code: code,
      name: trimmed,
      score: 0,
    })
    .select()
    .single();

  if (error) throw error;
  const player = data as RoomPlayerRow;
  savePlayerSession({ playerId: player.id, name: player.name, roomCode: code });
  return player;
}

export async function removePlayer(playerId: string): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from("room_players")
    .delete()
    .eq("id", playerId);
  if (error) throw error;
}

export async function adjustPlayerScore(
  playerId: string,
  delta: number,
): Promise<void> {
  const supabase = getSupabaseClient();
  const { data: current, error: readError } = await supabase
    .from("room_players")
    .select("score")
    .eq("id", playerId)
    .single();
  if (readError) throw readError;

  const nextScore = Math.max(0, (current?.score ?? 0) + delta);
  const { error } = await supabase
    .from("room_players")
    .update({ score: nextScore })
    .eq("id", playerId);
  if (error) throw error;
}

export async function updateRoomState(
  code: string,
  patch: Partial<
    Pick<
      RoomRow,
      | "status"
      | "round_idx"
      | "question_idx"
      | "timer_seconds"
      | "is_paused"
      | "question_started_at"
    >
  >,
): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from("rooms")
    .update(patch)
    .eq("code", code);
  if (error) throw error;
}

export async function submitAnswer(params: {
  roomCode: string;
  playerId: string;
  questionId: string;
  answerText: string;
  selectedOptionId?: string | null;
  selectedBoolean?: boolean | null;
  numericValue?: number | null;
}): Promise<RoomAnswerRow> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("room_answers")
    .upsert(
      {
        room_code: params.roomCode,
        player_id: params.playerId,
        question_id: params.questionId,
        answer_text: params.answerText.trim().slice(0, 120),
        selected_option_id: params.selectedOptionId ?? null,
        selected_boolean:
          typeof params.selectedBoolean === "boolean"
            ? params.selectedBoolean
            : null,
        numeric_value:
          typeof params.numericValue === "number" ? params.numericValue : null,
        submitted_at: new Date().toISOString(),
      },
      { onConflict: "room_code,player_id,question_id" },
    )
    .select()
    .single();

  if (error) throw error;
  return data as RoomAnswerRow;
}

/**
 * Recomputes every player's total score from all `room_answers` rows.
 * Idempotent: calling reveal or toggling open-answer grading never double-counts points.
 */
export async function recomputeRoomScores(code: string): Promise<void> {
  const supabase = getSupabaseClient();
  const [players, answers] = await Promise.all([
    fetchRoomPlayers(code),
    fetchRoomAnswers(code),
  ]);

  const totals: Record<string, number> = {};
  for (const p of players) totals[p.id] = 0;
  for (const a of answers) {
    if (a.points_awarded) {
      totals[a.player_id] = (totals[a.player_id] ?? 0) + a.points_awarded;
    }
  }

  await Promise.all(
    players.map((p) =>
      supabase
        .from("room_players")
        .update({ score: totals[p.id] ?? 0 })
        .eq("id", p.id),
    ),
  );
}

/**
 * Scores all submitted answers for a question (auto-scored formats) and
 * recomputes player totals atomically.
 */
export async function scoreQuestionAnswers(
  code: string,
  question: QuizQuestion,
): Promise<void> {
  const supabase = getSupabaseClient();
  const answers = await fetchRoomAnswers(code, question.id);
  const scored = computeAutoScores(question, answers);
  if (scored.length === 0) return;

  await Promise.all(
    scored.map((res) =>
      supabase
        .from("room_answers")
        .update({
          is_correct: res.isCorrect,
          points_awarded: res.pointsAwarded,
        })
        .eq("id", res.answerId),
    ),
  );

  await recomputeRoomScores(code);
}

/**
 * Host grades an open-answer submission (✓ correct = +points, ✗ wrong = 0)
 * and recomputes room totals immediately.
 */
export async function gradeOpenAnswer(params: {
  roomCode: string;
  answerId: string;
  isCorrect: boolean;
  points: number;
}): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from("room_answers")
    .update({
      is_correct: params.isCorrect,
      points_awarded: params.isCorrect ? params.points : 0,
    })
    .eq("id", params.answerId);
  if (error) throw error;

  await recomputeRoomScores(params.roomCode);
}
