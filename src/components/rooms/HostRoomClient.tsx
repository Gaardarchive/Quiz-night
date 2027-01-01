"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Pause,
  Play,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { getPlayableQuizBySlug } from "@/content/quizzes";
import {
  gradeOpenAnswer,
  scoreQuestionAnswers,
  updateRoomState,
} from "@/lib/rooms";
import { useRoomRealtime } from "@/lib/rooms/useRoomRealtime";
import type { Locale } from "@/types/quizmaster";

interface HostRoomClientProps {
  code: string;
  locale: Locale;
}

/**
 * Mobile-friendly host remote control for steering the TV room from an iPhone.
 */
export function HostRoomClient({ code, locale }: HostRoomClientProps) {
  const { configured, loading, error, room, players, answers } =
    useRoomRealtime(code);
  const [busy, setBusy] = useState(false);

  const quiz = room
    ? room.custom_quiz_json ?? getPlayableQuizBySlug(room.quiz_slug)
    : undefined;
  const currentRound = quiz?.rounds[room?.round_idx ?? 0];
  const currentQuestion = currentRound?.questions[room?.question_idx ?? 0];

  const currentAnswers = useMemo(() => {
    if (!currentQuestion) return [];
    return answers.filter((a) => a.question_id === currentQuestion.id);
  }, [answers, currentQuestion]);

  const playerMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of players) map[p.id] = p.name;
    return map;
  }, [players]);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  };

  if (!configured) {
    return (
      <div className="mx-auto max-w-sm rounded-3xl bg-pub-panel/85 p-6 text-center text-sm text-cream-muted ring-1 ring-cream/12">
        {locale === "da"
          ? "Supabase er ikke sat op endnu."
          : "Supabase is not configured yet."}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-cream-muted">
        {locale === "da" ? "Indlæser styring…" : "Loading remote…"}
      </div>
    );
  }

  if (error || !room || !quiz) {
    return (
      <div className="mx-auto max-w-sm rounded-3xl bg-pub-panel/85 p-7 text-center ring-1 ring-cream/12">
        <p className="font-display text-2xl font-semibold text-cream">
          {locale === "da" ? "Rum ikke fundet" : "Room not found"}
        </p>
        <Link
          href={`/${locale}/quizzes`}
          className="mt-5 inline-flex rounded-full bg-brass px-6 py-3 text-sm font-bold text-pub-bg"
        >
          {locale === "da" ? "Alle quizzer" : "All quizzes"}
        </Link>
      </div>
    );
  }

  const startRound = (roundIdx: number) =>
    run(() =>
      updateRoomState(code, {
        status: "round_intro",
        round_idx: roundIdx,
        question_idx: 0,
        is_paused: false,
        question_started_at: null,
      }),
    );

  const startQuestion = (roundIdx: number, questionIdx: number) =>
    run(() =>
      updateRoomState(code, {
        status: "question",
        round_idx: roundIdx,
        question_idx: questionIdx,
        is_paused: false,
        question_started_at: new Date().toISOString(),
      }),
    );

  const revealNow = () => {
    if (!currentQuestion) return;
    void run(async () => {
      await scoreQuestionAnswers(code, currentQuestion);
      await updateRoomState(code, { status: "reveal", is_paused: true });
    });
  };

  const togglePause = () =>
    run(() =>
      updateRoomState(code, {
        is_paused: !room.is_paused,
        question_started_at: room.is_paused
          ? new Date().toISOString()
          : room.question_started_at,
      }),
    );

  const nextAfterReveal = () => {
    if (!currentRound) return;
    if (room.question_idx < currentRound.questions.length - 1) {
      void startQuestion(room.round_idx, room.question_idx + 1);
    } else if (room.round_idx < quiz.rounds.length - 1) {
      void run(() =>
        updateRoomState(code, { status: "round_summary", is_paused: true }),
      );
    } else {
      void run(() => updateRoomState(code, { status: "final", is_paused: true }));
    }
  };

  const goPreviousQuestion = () => {
    if (room.question_idx > 0) {
      void startQuestion(room.round_idx, room.question_idx - 1);
    } else if (room.round_idx > 0) {
      const prevRound = quiz.rounds[room.round_idx - 1];
      void startQuestion(room.round_idx - 1, prevRound.questions.length - 1);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md space-y-5">
      <div className="flex items-center justify-between rounded-2xl bg-pub-panel/85 px-4 py-3 ring-1 ring-cream/12">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-brass-soft">
            {locale === "da" ? `Vært-styring · Rum ${code}` : `Host · Room ${code}`}
          </p>
          <p className="font-display text-lg font-semibold text-cream">
            {quiz.title[locale]}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-cream/10 px-3 py-1 text-xs font-semibold text-cream tabular-nums">
          <Users className="h-3.5 w-3.5 text-brass-soft" />
          {players.length}
        </span>
      </div>

      {/* Primary Action Card */}
      <div className="space-y-4 rounded-[2rem] bg-pub-panel/90 p-6 shadow-xl ring-1 ring-cream/15">
        {room.status === "lobby" ? (
          <>
            <p className="text-center text-sm text-cream-muted">
              {locale === "da"
                ? `${players.length} spillere er inde. Start når alle er klar!`
                : `${players.length} players joined. Start when everyone's ready!`}
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={() => void startRound(0)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta py-4 text-lg font-bold text-pub-bg shadow-xl disabled:opacity-50"
            >
              <Play className="h-5 w-5 fill-pub-bg" />
              <span>{locale === "da" ? "Start Runde 1" : "Start Round 1"}</span>
            </button>
          </>
        ) : null}

        {room.status === "round_intro" && currentRound ? (
          <>
            <p className="text-center text-xs font-bold uppercase tracking-widest text-brass-soft">
              {locale === "da"
                ? `Runde ${currentRound.number}`
                : `Round ${currentRound.number}`}
            </p>
            <h2 className="text-center font-display text-2xl font-semibold text-cream">
              {currentRound.title[locale]}
            </h2>
            <button
              type="button"
              disabled={busy}
              onClick={() => void startQuestion(room.round_idx, 0)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta py-4 text-lg font-bold text-pub-bg shadow-xl disabled:opacity-50"
            >
              <span>
                {locale === "da" ? "Første spørgsmål" : "First Question"}
              </span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </>
        ) : null}

        {room.status === "question" && currentQuestion && currentRound ? (
          <>
            <div className="flex items-center justify-between text-xs font-semibold text-cream-muted tabular-nums">
              <span>
                R{currentRound.number} · {room.question_idx + 1}/
                {currentRound.questions.length}
              </span>
              <span className="text-emerald-300">
                {currentAnswers.length}/{players.length}{" "}
                {locale === "da" ? "svar" : "answers"}
              </span>
            </div>
            <p className="text-base font-medium text-cream">
              {currentQuestion.prompt[locale]}
            </p>

            <button
              type="button"
              disabled={busy}
              onClick={revealNow}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta py-4 text-base font-bold text-pub-bg shadow-lg disabled:opacity-50"
            >
              <Eye className="h-5 w-5" />
              <span>{locale === "da" ? "Vis svar nu" : "Reveal Answer"}</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={busy}
                onClick={() => void togglePause()}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-cream/10 py-3 text-sm font-semibold text-cream"
              >
                {room.is_paused ? (
                  <>
                    <Play className="h-4 w-4 text-brass" />
                    <span>{locale === "da" ? "Fortsæt" : "Resume"}</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4 text-brass" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={busy || (room.round_idx === 0 && room.question_idx === 0)}
                onClick={goPreviousQuestion}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-cream/10 py-3 text-sm font-semibold text-cream disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{locale === "da" ? "Forrige" : "Previous"}</span>
              </button>
            </div>
          </>
        ) : null}

        {room.status === "reveal" && currentQuestion && currentRound ? (
          <>
            <div className="rounded-2xl bg-emerald-500/15 p-4 ring-1 ring-emerald-300/40">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                {locale === "da" ? "Rigtigt svar" : "Correct answer"}
              </p>
              <p className="mt-1 font-display text-xl font-bold text-cream">
                {currentQuestion.answerText[locale]}
              </p>
            </div>

            {/* Host grading for open-answer questions */}
            {currentQuestion.format === "open_answer" ? (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-brass-soft">
                  {locale === "da"
                    ? "Godkend åbne svar:"
                    : "Grade open answers:"}
                </p>
                {currentAnswers.length === 0 ? (
                  <p className="text-xs text-cream-muted">
                    {locale === "da" ? "Ingen svar modtaget." : "No answers."}
                  </p>
                ) : (
                  currentAnswers.map((ans) => (
                    <div
                      key={ans.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-pub-bg/75 px-3.5 py-2.5 ring-1 ring-cream/10"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-cream-muted">
                          {playerMap[ans.player_id] ?? "—"}
                        </p>
                        <p className="truncate text-sm font-bold text-cream">
                          {ans.answer_text}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            void gradeOpenAnswer({
                              roomCode: code,
                              answerId: ans.id,
                              isCorrect: true,
                              points: currentQuestion.points,
                            })
                          }
                          aria-label="Correct"
                          className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                            ans.is_correct === true
                              ? "bg-emerald-400 text-pub-bg"
                              : "bg-cream/10 text-emerald-300"
                          }`}
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void gradeOpenAnswer({
                              roomCode: code,
                              answerId: ans.id,
                              isCorrect: false,
                              points: currentQuestion.points,
                            })
                          }
                          aria-label="Wrong"
                          className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                            ans.is_correct === false
                              ? "bg-rose-500 text-white"
                              : "bg-cream/10 text-rose-300"
                          }`}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : null}

            <button
              type="button"
              disabled={busy}
              onClick={nextAfterReveal}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta py-4 text-base font-bold text-pub-bg shadow-lg disabled:opacity-50"
            >
              <span>
                {room.question_idx < currentRound.questions.length - 1
                  ? locale === "da"
                    ? "Næste spørgsmål"
                    : "Next Question"
                  : room.round_idx < quiz.rounds.length - 1
                    ? locale === "da"
                      ? "Se stilling"
                      : "Round Scoreboard"
                    : locale === "da"
                      ? "Endeligt resultat"
                      : "Final Results"}
              </span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </>
        ) : null}

        {room.status === "round_summary" ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => void startRound(room.round_idx + 1)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta py-4 text-lg font-bold text-pub-bg shadow-xl disabled:opacity-50"
          >
            <span>
              {locale === "da"
                ? `Start Runde ${room.round_idx + 2}`
                : `Start Round ${room.round_idx + 2}`}
            </span>
            <ArrowRight className="h-5 w-5" />
          </button>
        ) : null}

        {room.status === "final" ? (
          <div className="space-y-4 text-center">
            <Trophy className="mx-auto h-12 w-12 text-brass" />
            <p className="font-display text-2xl font-semibold text-cream">
              {locale === "da" ? "Quizzen er slut!" : "Quiz complete!"}
            </p>
            <Link
              href={`/${locale}/quizzes`}
              className="inline-flex w-full items-center justify-center rounded-full bg-cream/12 py-3.5 text-sm font-semibold text-cream"
            >
              {locale === "da" ? "Alle quizzer" : "All Quizzes"}
            </Link>
          </div>
        ) : null}
      </div>

      {/* Live fixed-order scoreboard */}
      {players.length > 0 ? (
        <div className="rounded-3xl bg-pub-panel/75 p-4 ring-1 ring-cream/10">
          <p className="text-[11px] font-bold uppercase tracking-widest text-brass-soft">
            {locale === "da" ? "Pointtavle (fast rækkefølge)" : "Scoreboard"}
          </p>
          <div className="mt-2.5 space-y-1.5">
            {players.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl bg-pub-bg/60 px-3.5 py-2 text-sm"
              >
                <span className="truncate font-medium text-cream">{p.name}</span>
                <span className="font-bold tabular-nums text-brass-soft">
                  {p.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
