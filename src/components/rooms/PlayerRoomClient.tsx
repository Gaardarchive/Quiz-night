"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Check, CheckCircle2, Send, Trophy, XCircle } from "lucide-react";
import { getPlayableQuizBySlug } from "@/content/quizzes";
import {
  joinRoomAsPlayer,
  loadPlayerSession,
  submitAnswer,
} from "@/lib/rooms";
import { useRoomRealtime } from "@/lib/rooms/useRoomRealtime";
import type { Locale } from "@/types/quizmaster";

interface PlayerRoomClientProps {
  code: string;
  locale: Locale;
}

export function PlayerRoomClient({ code, locale }: PlayerRoomClientProps) {
  const { configured, loading, error, room, players, answers } =
    useRoomRealtime(code);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionName, setSessionName] = useState<string | null>(null);
  const [checkedSession, setCheckedSession] = useState(false);

  const [joinName, setJoinName] = useState("");
  const [joining, setJoining] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);

  const [draftText, setDraftText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Hydrate player session from localStorage lazily on client.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const saved = loadPlayerSession(code);
      if (saved) {
        setSessionId(saved.playerId);
        setSessionName(saved.name);
      }
      setCheckedSession(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [code]);

  const quiz = room
    ? room.custom_quiz_json ?? getPlayableQuizBySlug(room.quiz_slug)
    : undefined;
  const currentRound = quiz?.rounds[room?.round_idx ?? 0];
  const currentQuestion = currentRound?.questions[room?.question_idx ?? 0];

  const me = useMemo(
    () => players.find((p) => p.id === sessionId) ?? null,
    [players, sessionId],
  );

  const myRank = useMemo(() => {
    if (!me) return null;
    const sorted = [...players].sort((a, b) => b.score - a.score);
    const idx = sorted.findIndex((p) => p.id === me.id);
    return idx >= 0 ? idx + 1 : null;
  }, [me, players]);

  const myAnswer = useMemo(() => {
    if (!me || !currentQuestion) return null;
    return (
      answers.find(
        (a) => a.player_id === me.id && a.question_id === currentQuestion.id,
      ) ?? null
    );
  }, [answers, currentQuestion, me]);

  // Clear local draft input when moving to a new question.
  const currentQKey = currentQuestion?.id ?? "";
  useEffect(() => {
    const id = window.setTimeout(() => setDraftText(""), 0);
    return () => window.clearTimeout(id);
  }, [currentQKey]);

  const handleInlineJoin = async (event: FormEvent) => {
    event.preventDefault();
    const clean = joinName.trim();
    if (!clean) return;
    setJoining(true);
    setJoinError(null);
    try {
      const p = await joinRoomAsPlayer(code, clean);
      setSessionId(p.id);
      setSessionName(p.name);
    } catch (err) {
      setJoinError(err instanceof Error ? err.message : "Could not join.");
    } finally {
      setJoining(false);
    }
  };

  const sendAnswer = async (payload: {
    answerText: string;
    selectedOptionId?: string | null;
    selectedBoolean?: boolean | null;
    numericValue?: number | null;
  }) => {
    if (!me || !currentQuestion || !room || room.status !== "question") return;
    setSubmitting(true);
    try {
      await submitAnswer({
        roomCode: code,
        playerId: me.id,
        questionId: currentQuestion.id,
        ...payload,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleTextSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!currentQuestion) return;
    const raw = draftText.trim();
    if (!raw) return;

    if (currentQuestion.format === "numerical") {
      const num = Number(raw.replace(",", "."));
      if (Number.isNaN(num)) return;
      await sendAnswer({ answerText: raw, numericValue: num });
    } else {
      await sendAnswer({ answerText: raw });
    }
  };

  if (!configured) {
    return (
      <div className="mx-auto max-w-sm rounded-3xl bg-pub-panel/85 p-6 text-center text-sm text-cream-muted ring-1 ring-cream/12">
        {locale === "da"
          ? "Supabase er ikke konfigureret endnu."
          : "Supabase is not configured yet."}
      </div>
    );
  }

  if (loading || !checkedSession) {
    return (
      <div className="mx-auto max-w-sm py-16 text-center text-cream-muted">
        {locale === "da" ? "Indlæser…" : "Loading…"}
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
          href={`/${locale}/join`}
          className="mt-5 inline-flex rounded-full bg-brass px-6 py-3 text-sm font-bold text-pub-bg"
        >
          {locale === "da" ? "Prøv en anden kode" : "Try another code"}
        </Link>
      </div>
    );
  }

  // Player scanned the QR directly and hasn't entered their name yet!
  if (!me) {
    return (
      <div className="mx-auto w-full max-w-sm rounded-[2rem] bg-pub-panel/90 p-7 shadow-2xl ring-1 ring-cream/15">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brass-soft">
          {locale === "da" ? `Rum ${code}` : `Room ${code}`}
        </p>
        <h1 className="mt-2 text-center font-display text-3xl font-semibold text-cream">
          {quiz.title[locale]}
        </h1>
        <form onSubmit={handleInlineJoin} className="mt-6 space-y-4">
          <input
            type="text"
            maxLength={32}
            value={joinName}
            onChange={(e) => setJoinName(e.target.value)}
            placeholder={
              locale === "da" ? "Skriv dit navn / holdnavn" : "Enter your name"
            }
            className="h-14 w-full rounded-2xl bg-pub-bg/85 px-4 text-center text-lg font-semibold text-cream ring-1 ring-cream/15 placeholder:text-cream-muted/40 focus:outline-none focus:ring-2 focus:ring-brass"
          />
          {joinError ? (
            <p className="text-center text-xs text-magenta-soft">{joinError}</p>
          ) : null}
          <button
            type="submit"
            disabled={joining || !joinName.trim()}
            className="w-full rounded-full bg-gradient-to-r from-brass via-violet to-magenta py-4 text-base font-bold text-pub-bg shadow-lg disabled:opacity-40"
          >
            {locale === "da" ? "Hop ind!" : "Join!"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[75vh] w-full max-w-md flex-col gap-5">
      {/* Compact player header */}
      <div className="flex items-center justify-between rounded-2xl bg-pub-panel/85 px-4 py-3 ring-1 ring-cream/12">
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-semibold text-cream">
            {sessionName ?? me.name}
          </p>
          <p className="text-[11px] font-medium text-cream-muted tabular-nums">
            {locale === "da" ? `Rum ${code}` : `Room ${code}`}
            {myRank ? ` · #${myRank}` : ""}
          </p>
        </div>
        <span className="rounded-full bg-brass/20 px-3.5 py-1.5 font-display text-lg font-bold tabular-nums text-brass-soft">
          {me.score} {locale === "da" ? "pt" : "pts"}
        </span>
      </div>

      {/* Main phase body */}
      <div className="flex flex-1 flex-col justify-center rounded-[2rem] bg-pub-panel/85 p-6 shadow-xl ring-1 ring-cream/12">
        {room.status === "lobby" ? (
          <div className="text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-300" />
            <h2 className="mt-4 font-display text-3xl font-semibold text-cream">
              {locale === "da" ? "Du er med!" : "You're in!"}
            </h2>
            <p className="mt-2 text-base text-cream-muted">
              {locale === "da"
                ? "Kig op på TV'et — værten starter quizzen lige om lidt."
                : "Watch the TV — the host will start the quiz shortly."}
            </p>
          </div>
        ) : null}

        {room.status === "round_intro" && currentRound ? (
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-soft">
              {locale === "da"
                ? `Runde ${currentRound.number}`
                : `Round ${currentRound.number}`}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-cream">
              {currentRound.title[locale]}
            </h2>
            <p className="mt-2 text-sm text-cream-muted">
              {locale === "da"
                ? "Gør dig klar på telefonen!"
                : "Get ready on your phone!"}
            </p>
          </div>
        ) : null}

        {room.status === "question" && currentQuestion ? (
          <div className="space-y-5">
            <p className="text-center text-sm font-medium text-cream-muted">
              {currentQuestion.prompt[locale]}
            </p>

            {/* Multiple choice — styled in Quiz Night's signature palette */}
            {currentQuestion.format === "multiple_choice" &&
            currentQuestion.options ? (
              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((opt, idx) => {
                  const letter = ["A", "B", "C", "D"][idx];
                  const chosen = myAnswer?.selected_option_id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitting}
                      onClick={() =>
                        void sendAnswer({
                          answerText: `${letter}: ${opt.label[locale]}`,
                          selectedOptionId: opt.id,
                        })
                      }
                      className={`flex items-center gap-3.5 rounded-2xl px-4 py-4 text-left text-base font-semibold transition active:scale-[0.98] ${
                        chosen
                          ? "bg-gradient-to-r from-brass/28 via-violet/30 to-magenta/28 text-cream shadow-[0_10px_28px_rgba(255,59,148,0.22)] ring-2 ring-brass"
                          : myAnswer
                            ? "bg-pub-bg/45 text-cream-muted/70 ring-1 ring-cream/10 hover:bg-pub-bg/70 hover:text-cream"
                            : "bg-pub-bg/80 text-cream ring-1 ring-cream/15 hover:bg-pub-surface hover:ring-brass/50"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition ${
                          chosen
                            ? "bg-brass text-pub-bg shadow"
                            : "bg-cream/10 text-brass-soft"
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="flex-1 leading-snug">{opt.label[locale]}</span>
                      {chosen ? (
                        <Check className="h-5 w-5 shrink-0 text-brass-soft" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* True / False — refined Quiz Night cards */}
            {currentQuestion.format === "true_false" ? (
              <div className="grid grid-cols-2 gap-3.5">
                {[
                  {
                    val: true,
                    label: locale === "da" ? "Sandt" : "True",
                    badge: "✓",
                  },
                  {
                    val: false,
                    label: locale === "da" ? "Falsk" : "False",
                    badge: "✕",
                  },
                ].map((item) => {
                  const chosen = myAnswer?.selected_boolean === item.val;
                  return (
                    <button
                      key={String(item.val)}
                      type="button"
                      disabled={submitting}
                      onClick={() =>
                        void sendAnswer({
                          answerText: item.label,
                          selectedBoolean: item.val,
                        })
                      }
                      className={`flex h-28 flex-col items-center justify-center gap-1.5 rounded-2xl font-display text-2xl font-semibold transition active:scale-[0.97] ${
                        chosen
                          ? "bg-gradient-to-br from-brass/30 via-violet/30 to-magenta/30 text-cream shadow-[0_10px_28px_rgba(255,59,148,0.22)] ring-2 ring-brass"
                          : myAnswer
                            ? "bg-pub-bg/45 text-cream-muted/70 ring-1 ring-cream/10"
                            : "bg-pub-bg/80 text-cream ring-1 ring-cream/15 hover:bg-pub-surface hover:ring-brass/50"
                      }`}
                    >
                      <span
                        className={`text-sm font-bold ${
                          chosen ? "text-brass" : "text-brass-soft/80"
                        }`}
                      >
                        {item.badge}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Numerical & Open answer */}
            {currentQuestion.format === "numerical" ||
            currentQuestion.format === "open_answer" ? (
              <form onSubmit={handleTextSubmit} className="space-y-3">
                {currentQuestion.format === "numerical" ? (
                  <p className="mx-auto w-fit rounded-full bg-brass/18 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brass-soft ring-1 ring-brass/35">
                    {locale === "da"
                      ? "Tættest på får point"
                      : "Closest guess wins"}
                  </p>
                ) : null}
                <input
                  type={currentQuestion.format === "numerical" ? "number" : "text"}
                  inputMode={
                    currentQuestion.format === "numerical" ? "decimal" : "text"
                  }
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder={
                    currentQuestion.format === "numerical"
                      ? locale === "da"
                        ? "Skriv et tal…"
                        : "Enter a number…"
                      : locale === "da"
                        ? "Skriv dit svar…"
                        : "Type your answer…"
                  }
                  className="h-14 w-full rounded-2xl bg-pub-bg/85 px-4 text-center text-xl font-semibold text-cream ring-1 ring-cream/15 focus:outline-none focus:ring-2 focus:ring-brass"
                />
                <button
                  type="submit"
                  disabled={submitting || !draftText.trim()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brass to-magenta py-4 text-base font-bold text-pub-bg shadow-lg disabled:opacity-40"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {myAnswer
                      ? locale === "da"
                        ? "Opdatér svar"
                        : "Update answer"
                      : locale === "da"
                        ? "Send svar"
                        : "Submit answer"}
                  </span>
                </button>
              </form>
            ) : null}

            {myAnswer ? (
              <p className="text-center text-xs font-semibold text-emerald-300">
                {locale === "da"
                  ? `Svar modtaget: ${myAnswer.answer_text}`
                  : `Answer locked in: ${myAnswer.answer_text}`}
              </p>
            ) : null}
          </div>
        ) : null}

        {room.status === "reveal" && currentQuestion ? (
          <div className="space-y-4 text-center">
            {myAnswer?.is_correct === true ? (
              <>
                <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-300" />
                <h2 className="font-display text-4xl font-bold text-emerald-200">
                  {locale === "da" ? "Rigtigt!" : "Correct!"}
                </h2>
                <p className="text-lg font-bold text-brass-soft">
                  +{myAnswer.points_awarded}{" "}
                  {locale === "da" ? "point" : "pt"}
                </p>
              </>
            ) : myAnswer?.is_correct === false ? (
              <>
                <XCircle className="mx-auto h-16 w-16 text-rose-400" />
                <h2 className="font-display text-3xl font-bold text-rose-200">
                  {locale === "da" ? "Ikke denne gang" : "Not this time"}
                </h2>
                <p className="text-sm text-cream-muted">
                  {locale === "da" ? "Rigtigt svar:" : "Answer:"}{" "}
                  <strong className="text-cream">
                    {currentQuestion.answerText[locale]}
                  </strong>
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-widest text-brass-soft">
                  {locale === "da" ? "Afventer bedømmelse" : "Grading"}
                </p>
                <p className="font-display text-2xl font-semibold text-cream">
                  {currentQuestion.answerText[locale]}
                </p>
                {myAnswer ? (
                  <p className="text-sm text-cream-muted">
                    {locale === "da" ? "Dit svar:" : "Your answer:"}{" "}
                    <strong className="text-cream">
                      {myAnswer.answer_text}
                    </strong>
                  </p>
                ) : null}
              </>
            )}
          </div>
        ) : null}

        {room.status === "round_summary" ? (
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass-soft">
              {locale === "da" ? "Stilling" : "Standings"}
            </p>
            <p className="mt-2 font-display text-6xl font-bold text-brass">
              #{myRank ?? "—"}
            </p>
            <p className="mt-2 text-xl font-semibold text-cream tabular-nums">
              {me.score} {locale === "da" ? "point" : "points"}
            </p>
          </div>
        ) : null}

        {room.status === "final" ? (
          <div className="text-center">
            <Trophy className="mx-auto h-16 w-16 text-brass" />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-brass-soft">
              {locale === "da" ? "Slutresultat" : "Final Result"}
            </p>
            <h2 className="mt-1 font-display text-5xl font-bold text-cream">
              #{myRank ?? "—"}
            </h2>
            <p className="mt-2 text-xl font-semibold text-brass-soft tabular-nums">
              {me.score} {locale === "da" ? "point" : "points"}
            </p>
            <Link
              href={`/${locale}`}
              className="mt-7 inline-flex rounded-full bg-cream/12 px-6 py-3 text-sm font-semibold text-cream"
            >
              {locale === "da" ? "Til forsiden" : "Back home"}
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
