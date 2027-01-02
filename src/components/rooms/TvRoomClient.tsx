"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Pause,
  Play,
  Smartphone,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { HenrikArtwork } from "@/components/henrik/HenrikArtwork";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import { useQuizmaster } from "@/components/quizmaster";
import { getPlayableQuizBySlug } from "@/content/quizzes";
import { trackEvent } from "@/lib/analytics";
import { playSoundCheckChime } from "@/lib/audio";
import { scoreQuestionAnswers, updateRoomState } from "@/lib/rooms";
import { useRoomRealtime } from "@/lib/rooms/useRoomRealtime";
import { buildVoiceClipKey, getVoiceProvider } from "@/lib/voice";
import { getRevealReaction } from "@/lib/voice/reactions";
import type { Locale, QuizmasterMood } from "@/types/quizmaster";
import { AdBreakCard } from "./AdBreakCard";

interface TvRoomClientProps {
  code: string;
  locale: Locale;
}

const ROUND_INTRO_SECONDS = 6;
const REVEAL_SECONDS = 8;
const SUMMARY_SECONDS = 10;
const AD_BREAK_INTERVAL = 10;
const AD_BREAK_SECONDS = 12;

/**
 * Self-hosted, no-scroll 16:9 TV presentation stage driven by Supabase Realtime.
 * Press "Start Show" once — Henrik automatically paces every round, question,
 * reveal, and scoreboard. Pause anytime via the top bar, P, or Space.
 */
export function TvRoomClient({ code, locale }: TvRoomClientProps) {
  const { henrik } = useHenrik();
  const { speakText, stopSpeech, isMuted, toggleMute, animation } =
    useQuizmaster();
  const { configured, loading, error, room, players, answers } =
    useRoomRealtime(code);

  const [joinUrl, setJoinUrl] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [autoCountdown, setAutoCountdown] = useState<number | null>(null);
  const [caption, setCaption] = useState("");
  const [hostMood, setHostMood] = useState<QuizmasterMood>("welcoming");
  const [starting, setStarting] = useState(false);
  const [adBreak, setAdBreak] = useState<{
    questionsCompleted: number;
    secondsLeft: number;
  } | null>(null);

  const announcedKeyRef = useRef<string>("");
  const revealingRef = useRef<boolean>(false);
  const shownAdMarksRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const id = window.setTimeout(() => {
      setJoinUrl(`${window.location.origin}/${locale}/room/${code}/play`);
    }, 0);
    return () => window.clearTimeout(id);
  }, [code, locale]);

  const quiz = room
    ? room.custom_quiz_json ?? getPlayableQuizBySlug(room.quiz_slug)
    : undefined;
  const isCustomQuiz = Boolean(
    room?.custom_quiz_json || room?.quiz_slug.startsWith("custom-"),
  );
  const currentRound = quiz?.rounds[room?.round_idx ?? 0];
  const currentQuestion = currentRound?.questions[room?.question_idx ?? 0];

  const currentQuestionAnswers = useMemo(() => {
    if (!currentQuestion) return [];
    return answers.filter((a) => a.question_id === currentQuestion.id);
  }, [answers, currentQuestion]);

  const sortedPlayers = useMemo(
    () => [...players].sort((a, b) => b.score - a.score),
    [players],
  );

  const triggerReveal = useCallback(async () => {
    if (!currentQuestion || revealingRef.current) return;
    revealingRef.current = true;
    try {
      await scoreQuestionAnswers(code, currentQuestion);
      await updateRoomState(code, { status: "reveal", is_paused: false });
    } finally {
      window.setTimeout(() => {
        revealingRef.current = false;
      }, 600);
    }
  }, [code, currentQuestion]);

  const togglePause = useCallback(async () => {
    if (!room || room.status === "lobby" || room.status === "final") return;
    const nextPaused = !room.is_paused;
    await updateRoomState(code, {
      is_paused: nextPaused,
      // Reset question start timestamp on resume using remaining seconds so timer stays accurate.
      question_started_at:
        !nextPaused && room.status === "question"
          ? new Date(
              Date.now() - Math.max(0, room.timer_seconds - secondsLeft) * 1000,
            ).toISOString()
          : room.question_started_at,
    });
  }, [code, room, secondsLeft]);

  const handleStartShow = async () => {
    setStarting(true);
    try {
      shownAdMarksRef.current.clear();
      setAdBreak(null);
      trackEvent("tv_room_started", {
        is_ai_quiz: isCustomQuiz,
        locale,
      });
      await updateRoomState(code, {
        status: "round_intro",
        round_idx: 0,
        question_idx: 0,
        is_paused: false,
        question_started_at: null,
      });
    } finally {
      setStarting(false);
    }
  };

  const advanceAfterReveal = useCallback(() => {
    if (!room || !quiz || !currentRound) return;
    setAdBreak(null);
    if (room.question_idx < currentRound.questions.length - 1) {
      void updateRoomState(code, {
        status: "question",
        round_idx: room.round_idx,
        question_idx: room.question_idx + 1,
        is_paused: false,
        question_started_at: new Date().toISOString(),
      });
    } else if (room.round_idx < quiz.rounds.length - 1) {
      void updateRoomState(code, {
        status: "round_summary",
        is_paused: false,
      });
    } else {
      trackEvent("quiz_completed", {
        is_ai_quiz: isCustomQuiz,
        player_count: players.length,
        locale,
      });
      void updateRoomState(code, { status: "final", is_paused: false });
    }
  }, [code, currentRound, isCustomQuiz, locale, players.length, quiz, room]);

  // Keyboard pause shortcut (P or Space)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "p" || event.key === "P" || event.key === " ") {
        if (room && room.status !== "lobby" && room.status !== "final") {
          event.preventDefault();
          void togglePause();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [room, togglePause]);

  // Sync Henrik voice cues cleanly whenever the room state/question advances.
  useEffect(() => {
    if (!room || !quiz) return;
    const stateKey = `${room.status}:${room.round_idx}:${room.question_idx}`;
    if (announcedKeyRef.current === stateKey) return;
    announcedKeyRef.current = stateKey;

    const trigger = window.setTimeout(() => {
      if (room.status === "lobby") {
        setCaption(
          locale === "da"
            ? `Scan QR-koden med mobilen — så kører jeg hele showet, når I trykker Start!`
            : `Scan the QR code with your phone — I'll run the whole show once you press Start!`,
        );
        setHostMood("welcoming");
        return;
      }

      if (room.status === "round_intro" && currentRound) {
        const line =
          henrik.id === "party" && currentRound.partyIntroLine
            ? currentRound.partyIntroLine[locale]
            : currentRound.introLine[locale];
        setCaption(line);
        setHostMood("speaking");
        playSoundCheckChime(henrik.audioProfile);
        speakText(line, "speaking", {
          updateCaption: false,
          clipKey: isCustomQuiz
            ? buildVoiceClipKey(henrik.id, locale, "host", "roundIntro")
            : buildVoiceClipKey(
                henrik.id,
                locale,
                quiz.slug,
                `r${currentRound.number}-intro`,
              ),
        });
        return;
      }

      if (room.status === "question" && currentQuestion) {
        const base = currentQuestion.prompt[locale];
        const speech =
          currentQuestion.format === "multiple_choice" && currentQuestion.options
            ? `${base} ${currentQuestion.options
                .map((o, i) => `${["A", "B", "C", "D"][i]}: ${o.label[locale]}`)
                .join(". ")}.`
            : base;
        setCaption(base);
        setHostMood("speaking");
        if (!isCustomQuiz) {
          speakText(speech, "speaking", {
            updateCaption: false,
            clipKey: buildVoiceClipKey(
              henrik.id,
              locale,
              quiz.slug,
              `${currentQuestion.id}-prompt`,
            ),
          });
        }
        return;
      }

      if (room.status === "reveal" && currentQuestion) {
        const reaction = getRevealReaction(
          henrik,
          locale,
          (room.question_idx ?? 0) + (room.round_idx ?? 0) * 6,
          currentQuestion.hostReaction?.[locale],
          currentQuestion.reactionMood,
        );
        const line = `${
          locale === "da" ? "Det rigtige svar er" : "The correct answer is"
        }: ${currentQuestion.answerText[locale]}. ${reaction.text}`;
        setCaption(line);
        setHostMood(reaction.mood);
        playSoundCheckChime(henrik.audioProfile);
        speakText(isCustomQuiz ? reaction.text : line, reaction.mood, {
          updateCaption: false,
          clipKey: isCustomQuiz
            ? buildVoiceClipKey(henrik.id, locale, "host", "correctAnswer")
            : buildVoiceClipKey(
                henrik.id,
                locale,
                quiz.slug,
                `${currentQuestion.id}-reveal`,
              ),
        });
        return;
      }

      if (room.status === "round_summary" && currentRound) {
        const line =
          locale === "da"
            ? `Sådan ser stillingen ud efter runde ${currentRound.number}! Næste runde starter om et øjeblik.`
            : `Here are the standings after Round ${currentRound.number}! Next round starts in a moment.`;
        setCaption(line);
        setHostMood("amused");
        return;
      }

      if (room.status === "final") {
        stopSpeech();
        playSoundCheckChime(henrik.audioProfile);
        const winner = sortedPlayers[0]?.name ?? "";
        const line =
          locale === "da"
            ? `Og vinderen er ${winner}! Tillykke, skattebasser!`
            : `And the winner is ${winner}! Congratulations, darlings!`;
        const finalClip = buildVoiceClipKey(henrik.id, locale, quiz.slug, "final");
        setCaption(line);
        setHostMood("impressed");
        speakText(line, "impressed", {
          updateCaption: false,
          clipKey: getVoiceProvider().hasClip?.(finalClip)
            ? finalClip
            : undefined,
        });
      }
    }, 0);

    return () => window.clearTimeout(trigger);
  }, [
    code,
    currentQuestion,
    currentRound,
    henrik,
    isCustomQuiz,
    locale,
    quiz,
    room,
    sortedPlayers,
    speakText,
    stopSpeech,
  ]);

  // Question countdown timer — auto-scores and reveals at 0s!
  useEffect(() => {
    if (!room || room.status !== "question" || room.is_paused || !currentQuestion) {
      return undefined;
    }

    const computeRemaining = () => {
      if (!room.question_started_at) return room.timer_seconds;
      const elapsed =
        (Date.now() - new Date(room.question_started_at).getTime()) / 1000;
      return Math.max(0, Math.ceil(room.timer_seconds - elapsed));
    };

    const initId = window.setTimeout(() => {
      setSecondsLeft(computeRemaining());
      setAutoCountdown(null);
    }, 0);

    const id = window.setInterval(() => {
      const rem = computeRemaining();
      setSecondsLeft(rem);
      if (rem <= 0) {
        window.clearInterval(id);
        void triggerReveal();
      }
    }, 500);

    return () => {
      window.clearTimeout(initId);
      window.clearInterval(id);
    };
  }, [currentQuestion, room, triggerReveal]);

  // Fast-forward: as soon as ALL players have answered, Henrik reveals after 1.2s!
  useEffect(() => {
    if (
      !room ||
      room.status !== "question" ||
      room.is_paused ||
      !currentQuestion ||
      players.length === 0 ||
      currentQuestionAnswers.length < players.length
    ) {
      return undefined;
    }

    const id = window.setTimeout(() => {
      void triggerReveal();
    }, 1200);
    return () => window.clearTimeout(id);
  }, [currentQuestion, currentQuestionAnswers.length, players.length, room, triggerReveal]);

  // Hands-free auto-advance through round_intro, reveal, and round_summary!
  useEffect(() => {
    if (!room || !quiz || !currentRound || room.is_paused || adBreak) {
      const clearId = window.setTimeout(() => setAutoCountdown(null), 0);
      return () => window.clearTimeout(clearId);
    }

    let duration: number | null = null;
    let onDone: (() => void) | null = null;

    if (room.status === "round_intro") {
      duration = ROUND_INTRO_SECONDS;
      onDone = () => {
        void updateRoomState(code, {
          status: "question",
          round_idx: room.round_idx,
          question_idx: 0,
          is_paused: false,
          question_started_at: new Date().toISOString(),
        });
      };
    } else if (room.status === "reveal") {
      duration = REVEAL_SECONDS;
      onDone = () => {
        const prevCount = quiz.rounds
          .slice(0, room.round_idx)
          .reduce((sum, r) => sum + r.questions.length, 0);
        const completedTotal = prevCount + room.question_idx + 1;
        const hasMore =
          room.question_idx < currentRound.questions.length - 1 ||
          room.round_idx < quiz.rounds.length - 1;

        if (
          hasMore &&
          completedTotal % AD_BREAK_INTERVAL === 0 &&
          !shownAdMarksRef.current.has(completedTotal)
        ) {
          shownAdMarksRef.current.add(completedTotal);
          trackEvent("ad_break_shown", {
            after_question: completedTotal,
            locale,
          });
          setAdBreak({
            questionsCompleted: completedTotal,
            secondsLeft: AD_BREAK_SECONDS,
          });
          return;
        }
        advanceAfterReveal();
      };
    } else if (room.status === "round_summary") {
      duration = SUMMARY_SECONDS;
      onDone = () => {
        void updateRoomState(code, {
          status: "round_intro",
          round_idx: room.round_idx + 1,
          question_idx: 0,
          is_paused: false,
          question_started_at: null,
        });
      };
    }

    if (duration === null || !onDone) {
      const clearId = window.setTimeout(() => setAutoCountdown(null), 0);
      return () => window.clearTimeout(clearId);
    }

    let remaining = duration;
    const initId = window.setTimeout(() => setAutoCountdown(remaining), 0);
    const id = window.setInterval(() => {
      remaining -= 1;
      setAutoCountdown(Math.max(0, remaining));
      if (remaining <= 0) {
        window.clearInterval(id);
        onDone?.();
      }
    }, 1000);

    return () => {
      window.clearTimeout(initId);
      window.clearInterval(id);
    };
  }, [adBreak, advanceAfterReveal, code, currentRound, locale, quiz, room]);

  // Countdown for the halftime sponsor / ad break after every 10th question.
  useEffect(() => {
    if (!adBreak) return undefined;
    const id = window.setInterval(() => {
      setAdBreak((prev) => {
        if (!prev) return null;
        if (prev.secondsLeft <= 1) {
          window.clearInterval(id);
          window.setTimeout(() => advanceAfterReveal(), 0);
          return null;
        }
        return { ...prev, secondsLeft: prev.secondsLeft - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [adBreak, advanceAfterReveal]);

  if (!configured) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-pub-panel/85 p-8 text-center ring-1 ring-cream/12">
        <p className="font-display text-2xl font-semibold text-cream">
          {locale === "da"
            ? "Supabase mangler at blive sat op"
            : "Supabase setup required"}
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex h-[75vh] items-center justify-center text-cream-muted">
        {locale === "da" ? "Åbner TV-rum…" : "Opening TV room…"}
      </div>
    );
  }

  if (error || !room || !quiz) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-pub-panel/85 p-8 text-center ring-1 ring-cream/12">
        <p className="font-display text-2xl font-semibold text-cream">
          {locale === "da" ? "Rum ikke fundet" : "Room not found"}
        </p>
        <Link
          href={`/${locale}/quizzes`}
          className="mt-5 inline-flex rounded-full bg-brass px-6 py-3 text-sm font-bold text-pub-bg"
        >
          {locale === "da" ? "Tilbage til quizzer" : "Back to quizzes"}
        </Link>
      </div>
    );
  }

  const timerProgress = Math.max(
    0,
    Math.min(100, (secondsLeft / Math.max(1, room.timer_seconds)) * 100),
  );
  const timerUrgent = room.status === "question" && secondsLeft <= 5 && secondsLeft > 0;
  const canPause = room.status !== "lobby" && room.status !== "final";

  return (
    <div className="flex h-[calc(100vh-104px)] min-h-[520px] flex-col gap-3 overflow-hidden">
      {/* Ultra-slim TV status bar */}
      <div className="flex items-center justify-between gap-4 rounded-full bg-pub-panel/80 px-5 py-2 ring-1 ring-cream/10">
        <div className="flex items-center gap-4">
          <span className="font-display text-lg font-semibold text-cream">
            {quiz.title[locale]}
          </span>
          <span className="rounded-full bg-brass/20 px-3 py-0.5 text-xs font-extrabold tracking-[0.18em] text-brass-soft tabular-nums">
            {locale === "da" ? "KODE" : "CODE"} {code}
          </span>
          {room.is_paused ? (
            <span className="rounded-full bg-magenta/25 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-magenta-soft">
              Pause
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream-muted tabular-nums">
            <Users className="h-3.5 w-3.5 text-brass-soft" />
            {players.length}
          </span>

          {canPause ? (
            <button
              type="button"
              onClick={() => void togglePause()}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition ${
                room.is_paused
                  ? "bg-brass text-pub-bg"
                  : "bg-cream/10 text-cream hover:bg-cream/20"
              }`}
              title={locale === "da" ? "Pause / Fortsæt (Mellemrum)" : "Pause / Resume (Space)"}
            >
              {room.is_paused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-pub-bg" />
                  <span>{locale === "da" ? "Fortsæt" : "Resume"}</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
          ) : null}

          <Link
            href={`/${locale}/room/${code}/host`}
            target="_blank"
            title={
              locale === "da"
                ? "Valgfri fjernbetjening (fx pause eller ret point)"
                : "Optional remote (pause or adjust scores)"
            }
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-cream/8 px-3 text-xs font-semibold text-cream-muted hover:bg-cream/18 hover:text-cream"
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {locale === "da" ? "Fjernbetjening" : "Remote"}
            </span>
          </Link>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-pub-surface text-brass ring-1 ring-cream/12"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Main No-Scroll 16:9 Grid */}
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-12">
        <section className="flex min-h-0 flex-col justify-center rounded-[2rem] bg-gradient-to-br from-pub-panel/95 via-pub-surface/80 to-pub-bg/95 p-5 shadow-2xl ring-1 ring-cream/12 lg:col-span-8 xl:p-7">
          {/* AD / HALFTIME BREAK (after every 10th question) */}
          {adBreak ? (
            <AdBreakCard
              locale={locale}
              secondsLeft={adBreak.secondsLeft}
              questionsCompleted={adBreak.questionsCompleted}
              onContinue={advanceAfterReveal}
            />
          ) : null}

          {/* LOBBY: QR + Code + Live Players + One "Start showet" button */}
          {!adBreak && room.status === "lobby" ? (
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div className="flex flex-col items-center text-center">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-brass-soft">
                  {locale === "da"
                    ? "Scan med mobilen"
                    : "Scan with your phone"}
                </p>
                <div className="mt-3 rounded-3xl bg-white p-3 shadow-2xl">
                  {joinUrl ? (
                    <QRCodeSVG value={joinUrl} size={172} />
                  ) : (
                    <div className="h-[172px] w-[172px]" />
                  )}
                </div>
                <p className="mt-4 text-sm text-cream-muted">
                  {joinUrl
                    ? `${new URL(joinUrl).host}/join`
                    : locale === "en"
                      ? "gaardarchive.com/join"
                      : "gaardarchive.dk/join"}
                </p>
                <p className="mt-1 font-display text-5xl font-bold tracking-[0.2em] text-brass tabular-nums">
                  {code}
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-magenta-soft">
                    {locale === "da"
                      ? `Spillere klar (${players.length})`
                      : `Players ready (${players.length})`}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    {players.length === 0 ? (
                      <p className="text-base text-cream-muted">
                        {locale === "da"
                          ? "Venter på at den første hopper ind…"
                          : "Waiting for the first player to join…"}
                      </p>
                    ) : (
                      players.map((p) => (
                        <span
                          key={p.id}
                          className="rounded-full bg-cream/12 px-4 py-2 text-lg font-semibold text-cream ring-1 ring-cream/15"
                        >
                          {p.name}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    disabled={starting}
                    onClick={() => void handleStartShow()}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-8 py-4 text-lg font-bold text-pub-bg shadow-xl transition hover:scale-[1.01] hover:brightness-105 disabled:opacity-50"
                  >
                    <Play className="h-5 w-5 fill-pub-bg" />
                    <span>
                      {locale === "da"
                        ? "Start showet!"
                        : "Start the Show!"}
                    </span>
                  </button>
                  <p className="mt-2.5 text-center text-xs text-cream-muted">
                    {locale === "da"
                      ? "Henrik kører hele quizzen automatisk — du kan pause når som helst."
                      : "Henrik runs the whole show automatically — pause anytime."}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* ROUND INTRO */}
          {!adBreak && room.status === "round_intro" && currentRound ? (
            <div className="text-center">
              <p className="font-display text-2xl font-semibold text-brass">
                {locale === "da"
                  ? `Runde ${currentRound.number}`
                  : `Round ${currentRound.number}`}
              </p>
              <h1 className="mt-3 font-display text-5xl font-semibold text-cream xl:text-6xl">
                {currentRound.title[locale]}
              </h1>
              <p className="mt-3 text-xl text-cream-muted">
                {currentRound.subtitle[locale]}
              </p>
              {autoCountdown !== null && !room.is_paused ? (
                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-brass-soft tabular-nums">
                  {locale === "da"
                    ? `Starter om ${autoCountdown}s…`
                    : `Starting in ${autoCountdown}s…`}
                </p>
              ) : null}
            </div>
          ) : null}

          {/* QUESTION & REVEAL */}
          {!adBreak &&
          (room.status === "question" || room.status === "reveal") &&
          currentQuestion &&
          currentRound ? (
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-cream-muted tabular-nums">
                    {locale === "da"
                      ? `Runde ${currentRound.number} · Spørgsmål ${room.question_idx + 1}/${currentRound.questions.length}`
                      : `Round ${currentRound.number} · Q${room.question_idx + 1}/${currentRound.questions.length}`}
                  </span>

                  {room.status === "question" ? (
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 px-3.5 py-1 text-xs font-semibold text-cream tabular-nums">
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                        {currentQuestionAnswers.length}/{players.length}{" "}
                        {locale === "da" ? "har svaret" : "answered"}
                      </span>
                      <span
                        className={`min-w-[64px] rounded-full px-3.5 py-1 text-center font-display text-2xl font-bold tabular-nums ${
                          timerUrgent
                            ? "animate-pulse bg-magenta text-cream"
                            : "bg-pub-bg/80 text-brass-soft"
                        }`}
                      >
                        {secondsLeft}s
                      </span>
                    </div>
                  ) : (
                    <span className="rounded-full bg-emerald-400/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200 tabular-nums">
                      {autoCountdown !== null && !room.is_paused
                        ? locale === "da"
                          ? `Næste om ${autoCountdown}s`
                          : `Next in ${autoCountdown}s`
                        : locale === "da"
                          ? "Svar afsløret"
                          : "Answer Revealed"}
                    </span>
                  )}
                </div>

                {room.status === "question" ? (
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-pub-bg/80">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ease-linear ${
                        timerUrgent
                          ? "bg-magenta"
                          : "bg-gradient-to-r from-brass via-violet to-magenta"
                      }`}
                      style={{ width: `${timerProgress}%` }}
                    />
                  </div>
                ) : null}

                <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-cream sm:text-3xl xl:text-[2.25rem]">
                  {currentQuestion.prompt[locale]}
                </h2>

                {currentQuestion.format === "numerical" ? (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-brass/18 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brass-soft ring-1 ring-brass/35">
                    {locale === "da"
                      ? "Tal-gæt · Tættest på får point"
                      : "Number guess · Closest wins"}
                  </p>
                ) : null}

                {currentQuestion.format === "multiple_choice" &&
                currentQuestion.options ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {currentQuestion.options.map((opt, idx) => {
                      const letter = ["A", "B", "C", "D"][idx];
                      const isCorrect =
                        room.status === "reveal" &&
                        opt.id === currentQuestion.correctOptionId;
                      const dimmed = room.status === "reveal" && !isCorrect;
                      return (
                        <div
                          key={opt.id}
                          className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 ${
                            isCorrect
                              ? "bg-emerald-500/25 ring-2 ring-emerald-300 text-cream"
                              : dimmed
                                ? "bg-pub-bg/40 text-cream-muted/50 ring-1 ring-cream/8"
                                : "bg-pub-bg/70 text-cream ring-1 ring-cream/12"
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                              isCorrect
                                ? "bg-emerald-300 text-pub-bg"
                                : "bg-cream/10 text-brass-soft"
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-lg font-medium xl:text-xl">
                            {opt.label[locale]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {currentQuestion.format === "true_false" ? (
                  <div className="mt-5 grid grid-cols-2 gap-4">
                    {[
                      { val: true, label: locale === "da" ? "Sandt" : "True" },
                      { val: false, label: locale === "da" ? "Falsk" : "False" },
                    ].map((c) => {
                      const isCorrect =
                        room.status === "reveal" &&
                        currentQuestion.correctBoolean === c.val;
                      const dimmed = room.status === "reveal" && !isCorrect;
                      return (
                        <div
                          key={String(c.val)}
                          className={`rounded-2xl py-5 text-center font-display text-3xl font-semibold ${
                            isCorrect
                              ? "bg-emerald-500/25 text-cream ring-2 ring-emerald-300"
                              : dimmed
                                ? "bg-pub-bg/40 text-cream-muted/50 ring-1 ring-cream/8"
                                : "bg-pub-bg/70 text-cream ring-1 ring-cream/12"
                          }`}
                        >
                          {c.label}
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {room.status === "reveal" ? (
                  <div className="mt-5 rounded-2xl bg-emerald-500/15 px-5 py-4 ring-1 ring-emerald-300/40">
                    <p className="font-display text-2xl font-bold text-cream xl:text-3xl">
                      {currentQuestion.answerText[locale]}
                    </p>
                    <p className="mt-1 text-sm text-cream/90 xl:text-base">
                      {currentQuestion.explanation[locale]}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* ROUND SUMMARY */}
          {!adBreak && room.status === "round_summary" ? (
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-4xl font-semibold text-cream">
                  {locale === "da" ? "Stillingen lige nu" : "Current Standings"}
                </h2>
                {autoCountdown !== null && !room.is_paused ? (
                  <span className="text-xs font-bold uppercase tracking-widest text-brass-soft tabular-nums">
                    {locale === "da"
                      ? `Næste runde om ${autoCountdown}s`
                      : `Next round in ${autoCountdown}s`}
                  </span>
                ) : null}
              </div>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {sortedPlayers.map((p, idx) => (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between rounded-2xl px-5 py-3.5 ring-1 ${
                      idx === 0
                        ? "bg-brass/20 ring-brass/50"
                        : "bg-pub-bg/70 ring-cream/10"
                    }`}
                  >
                    <span className="text-lg font-semibold text-cream">
                      <span className="mr-2.5 font-display text-brass tabular-nums">
                        {idx + 1}.
                      </span>
                      {p.name}
                    </span>
                    <span className="font-display text-2xl font-bold tabular-nums text-cream">
                      {p.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* FINAL */}
          {!adBreak && room.status === "final" ? (
            <div className="text-center">
              <Trophy className="mx-auto h-16 w-16 text-brass" />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-brass-soft">
                {locale === "da" ? "Endelig stilling" : "Final Results"}
              </p>
              <h2 className="mt-1 font-display text-5xl font-bold text-cream">
                {sortedPlayers[0]?.name ?? "—"}
              </h2>
              <div className="mx-auto mt-6 grid max-w-xl gap-2 text-left">
                {sortedPlayers.slice(0, 6).map((p, idx) => (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between rounded-2xl px-5 py-3 ring-1 ${
                      idx === 0
                        ? "bg-brass/20 ring-brass/50"
                        : "bg-pub-bg/70 ring-cream/10"
                    }`}
                  >
                    <span className="text-lg font-semibold text-cream">
                      #{idx + 1} {p.name}
                    </span>
                    <span className="font-display text-2xl font-bold tabular-nums text-cream">
                      {p.score}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                href={`/${locale}/quizzes`}
                className="mt-7 inline-flex rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-8 py-3.5 text-sm font-bold text-pub-bg shadow-lg"
              >
                {locale === "da" ? "Vælg en ny quiz" : "Pick another quiz"}
              </Link>
            </div>
          ) : null}
        </section>

        {/* Right Column: Henrik + Fixed-order Scoreboard */}
        <aside className="flex min-h-0 flex-col gap-3 lg:col-span-4">
          <div className="rounded-[2rem] bg-gradient-to-b from-pub-panel/95 to-pub-bg/95 p-3.5 ring-1 ring-cream/12">
            <div className="mx-auto max-w-[184px]">
              <HenrikArtwork
                henrik={henrik}
                mood={hostMood}
                isSpeaking={animation.isSpeaking}
                placement="compact"
                label={henrik.name[locale]}
              />
            </div>
            <p className="mt-2.5 text-center font-display text-xl font-semibold text-cream">
              {henrik.name[locale]}
            </p>
            {caption ? (
              <p className="mt-1.5 line-clamp-3 text-center text-sm leading-snug text-cream/90">
                &ldquo;{caption}&rdquo;
              </p>
            ) : null}
          </div>

          {room.status !== "lobby" &&
          room.status !== "final" &&
          room.status !== "round_summary" ? (
            <div className="min-h-0 flex-1 overflow-y-auto rounded-3xl bg-pub-panel/80 p-4 ring-1 ring-cream/10">
              <p className="text-[11px] font-bold uppercase tracking-widest text-brass-soft">
                {locale === "da" ? "Pointtavle" : "Scoreboard"}
              </p>
              <div className="mt-2.5 space-y-1.5">
                {players.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-xl bg-pub-bg/60 px-3 py-1.5 text-sm"
                  >
                    <span className="truncate font-medium text-cream">
                      {p.name}
                    </span>
                    <span className="font-bold tabular-nums text-brass-soft">
                      {p.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
