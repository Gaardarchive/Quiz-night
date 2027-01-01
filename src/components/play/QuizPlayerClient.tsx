"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Minus,
  NotebookPen,
  Pause,
  PenLine,
  Play,
  Plus,
  RotateCcw,
  Trophy,
  Tv,
  Volume2,
  VolumeX,
} from "lucide-react";
import { HenrikArtwork } from "@/components/henrik/HenrikArtwork";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import { useQuizmaster } from "@/components/quizmaster";
import { playSoundCheckChime } from "@/lib/audio";
import { loadQuizSetup } from "@/lib/quizSession";
import { buildVoiceClipKey, getVoiceProvider } from "@/lib/voice";
import { getRevealReaction } from "@/lib/voice/reactions";
import { TIMER_SECONDS, type PlayableQuiz, type TimerPreset } from "@/types/quiz";
import type { Locale, QuizmasterMood } from "@/types/quizmaster";

interface QuizPlayerClientProps {
  quiz: PlayableQuiz;
  locale: Locale;
  /** True for user-created local quizzes: reuses Henrik's classic host MP3s and keeps prompt TTS off by default. */
  isCustomQuiz?: boolean;
  defaultReadQuestionsAloud?: boolean;
}

type GamePhase =
  | "intro"
  | "round_intro"
  | "question"
  | "reveal"
  | "round_summary"
  | "final";

interface TeamScore {
  id: string;
  name: string;
  score: number;
}

const FALLBACK_TEAMS: Record<Locale, string[]> = {
  en: ["Table 1", "Table 2", "Table 3"],
  da: ["Bord 1", "Bord 2", "Bord 3"],
};

function readInitialSetup(slug: string, locale: Locale) {
  const saved = loadQuizSetup(slug);
  const teamNames =
    saved && saved.teamNames.length > 0
      ? saved.teamNames
      : FALLBACK_TEAMS[locale];
  const timerPreset: TimerPreset = saved?.timerPreset ?? "standard";
  return {
    teams: teamNames.map((name, i) => ({
      id: `team-${i}`,
      name,
      score: 0,
    })),
    timerPreset,
    subtitlesEnabled: saved?.subtitlesEnabled,
    volume: saved?.volume,
  };
}

export function QuizPlayerClient({
  quiz,
  locale,
  isCustomQuiz = false,
  defaultReadQuestionsAloud = true,
}: QuizPlayerClientProps) {
  const { henrik } = useHenrik();
  const [readPrompts, setReadPrompts] = useState(
    isCustomQuiz ? defaultReadQuestionsAloud : true,
  );
  const {
    speakText,
    stopSpeech,
    isMuted,
    toggleMute,
    volume,
    setVolume,
    animation,
    voiceAvailability,
  } = useQuizmaster();

  // Lazily read saved setup on client only while keeping SSR output deterministic.
  const [phase, setPhase] = useState<GamePhase>("intro");
  const [roundIdx, setRoundIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [timerPreset, setTimerPreset] = useState<TimerPreset>("standard");
  const [secondsLeft, setSecondsLeft] = useState(TIMER_SECONDS.standard);
  const [isPaused, setIsPaused] = useState(false);
  const [teams, setTeams] = useState<TeamScore[]>(() =>
    FALLBACK_TEAMS[locale].map((name, i) => ({
      id: `team-${i}`,
      name,
      score: 0,
    })),
  );
  const [setupApplied, setSetupApplied] = useState(false);
  const [hostMood, setHostMood] = useState<QuizmasterMood>("welcoming");
  const [customCaption, setCustomCaption] = useState<string | null>(null);
  const [awardedThisQuestion, setAwardedThisQuestion] = useState<
    Record<string, boolean>
  >({});
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeSpokenRef = useRef<{ text: string; clipKey?: string }>({
    text: "",
  });

  const currentRound = quiz.rounds[roundIdx] ?? quiz.rounds[0];
  const currentQuestion =
    currentRound.questions[questionIdx] ?? currentRound.questions[0];

  const introLine = useMemo(() => {
    return henrik.id === "party" && quiz.partyIntroLine
      ? quiz.partyIntroLine[locale]
      : `${henrik.dialogue.greeting[locale]} ${quiz.introLine[locale]}`;
  }, [henrik.dialogue.greeting, henrik.id, locale, quiz.introLine, quiz.partyIntroLine]);

  const captionText = customCaption ?? introLine;

  const totalQuestions = useMemo(
    () => quiz.rounds.reduce((sum, round) => sum + round.questions.length, 0),
    [quiz.rounds],
  );

  const globalQuestionNumber = useMemo(() => {
    let count = 0;
    for (let r = 0; r < roundIdx; r++) {
      count += quiz.rounds[r].questions.length;
    }
    return count + questionIdx + 1;
  }, [questionIdx, quiz.rounds, roundIdx]);

  const durationSeconds = TIMER_SECONDS[timerPreset];

  // Respect prefers-reduced-motion.
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Hydrate saved setup asynchronously via microtask/timeout so React avoids
  // synchronous cascading setState inside the effect body.
  useEffect(() => {
    if (setupApplied) return undefined;
    const saved = readInitialSetup(quiz.slug, locale);
    const id = window.setTimeout(() => {
      setTeams(saved.teams);
      setTimerPreset(saved.timerPreset);
      setSecondsLeft(TIMER_SECONDS[saved.timerPreset]);
      if (typeof saved.volume === "number") {
        setVolume(saved.volume);
      }
      setSetupApplied(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [locale, quiz.slug, setVolume, setupApplied]);

  // Keep activeSpokenRef pointing at introLine while on the intro screen,
  // and silently preload the opening clip & Round 1 intro so playback starts instantaneously.
  useEffect(() => {
    const provider = getVoiceProvider();
    if (phase === "intro") {
      if (customCaption === null) {
        activeSpokenRef.current = {
          text: introLine,
          clipKey: buildVoiceClipKey(henrik.id, locale, quiz.slug, "intro"),
        };
      }
      provider.preloadClip(buildVoiceClipKey(henrik.id, locale, quiz.slug, "intro"));
      provider.preloadClip(buildVoiceClipKey(henrik.id, locale, quiz.slug, "r1-intro"));
    } else if (phase === "round_intro") {
      const firstQ = currentRound.questions[0];
      if (firstQ) {
        provider.preloadClip(
          buildVoiceClipKey(henrik.id, locale, quiz.slug, `${firstQ.id}-prompt`),
        );
      }
    } else if (phase === "question") {
      provider.preloadClip(
        buildVoiceClipKey(henrik.id, locale, quiz.slug, `${currentQuestion.id}-reveal`),
      );
      provider.preloadClip(buildVoiceClipKey(henrik.id, locale, "host", "timeUp"));
    } else if (phase === "reveal") {
      const nextQ = currentRound.questions[questionIdx + 1];
      if (nextQ) {
        provider.preloadClip(
          buildVoiceClipKey(henrik.id, locale, quiz.slug, `${nextQ.id}-prompt`),
        );
      } else if (roundIdx < quiz.rounds.length - 1) {
        provider.preloadClip(
          buildVoiceClipKey(henrik.id, locale, quiz.slug, `r${currentRound.number}-summary`),
        );
        provider.preloadClip(
          buildVoiceClipKey(henrik.id, locale, quiz.slug, `r${currentRound.number + 1}-intro`),
        );
      } else {
        provider.preloadClip(buildVoiceClipKey(henrik.id, locale, quiz.slug, "final"));
      }
    }
  }, [
    currentQuestion.id,
    currentRound.number,
    currentRound.questions,
    customCaption,
    henrik.id,
    introLine,
    locale,
    phase,
    questionIdx,
    quiz.rounds.length,
    quiz.slug,
    roundIdx,
  ]);

  // Stop speech when unmounting the quiz player.
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  const say = useCallback(
    (text: string, mood: QuizmasterMood, clipKey?: string) => {
      activeSpokenRef.current = { text, clipKey };
      setCustomCaption(text);
      setHostMood(mood);
      speakText(text, mood, { updateCaption: false, clipKey });
    },
    [speakText],
  );

  const replayCurrentLine = useCallback(() => {
    const line = activeSpokenRef.current.text || captionText;
    if (!line) return;
    speakText(line, hostMood, {
      updateCaption: false,
      clipKey: activeSpokenRef.current.clipKey,
    });
  }, [captionText, hostMood, speakText]);

  const revealAnswer = useCallback(() => {
    stopSpeech();
    setIsPaused(true);
    setPhase("reveal");
    playSoundCheckChime(henrik.audioProfile);

    const reaction = getRevealReaction(
      henrik,
      locale,
      globalQuestionNumber - 1,
      currentQuestion.hostReaction?.[locale],
      currentQuestion.reactionMood,
    );

    const clipKey = isCustomQuiz
      ? buildVoiceClipKey(henrik.id, locale, "host", "correctAnswer")
      : buildVoiceClipKey(henrik.id, locale, quiz.slug, `${currentQuestion.id}-reveal`);

    const spokenReveal = isCustomQuiz
      ? reaction.text
      : `${
          locale === "da" ? "Det rigtige svar er" : "The correct answer is"
        }: ${currentQuestion.answerText[locale]}. ${reaction.text}`;

    say(spokenReveal, reaction.mood, clipKey);
  }, [
    currentQuestion.answerText,
    currentQuestion.hostReaction,
    currentQuestion.id,
    currentQuestion.reactionMood,
    globalQuestionNumber,
    henrik,
    isCustomQuiz,
    locale,
    quiz.slug,
    say,
    stopSpeech,
  ]);

  // Automatic countdown timer during active questions; reveals the answer automatically at 0s.
  useEffect(() => {
    if (phase !== "question" || isPaused) {
      return undefined;
    }

    if (secondsLeft <= 0) {
      const id = window.setTimeout(() => {
        revealAnswer();
      }, 0);
      return () => window.clearTimeout(id);
    }

    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(id);
  }, [isPaused, phase, revealAnswer, secondsLeft]);

  const enterRoundIntro = useCallback(
    (nextRoundIdx: number) => {
      const round = quiz.rounds[nextRoundIdx];
      if (!round) return;
      stopSpeech();
      setRoundIdx(nextRoundIdx);
      setQuestionIdx(0);
      setPhase("round_intro");
      setIsPaused(false);
      playSoundCheckChime(henrik.audioProfile);
      const line =
        henrik.id === "party" && round.partyIntroLine
          ? round.partyIntroLine[locale]
          : `${henrik.dialogue.roundIntro[locale]} ${round.introLine[locale]}`;
      const clipKey = isCustomQuiz
        ? buildVoiceClipKey(henrik.id, locale, "host", "roundIntro")
        : buildVoiceClipKey(henrik.id, locale, quiz.slug, `r${round.number}-intro`);
      say(line, "speaking", clipKey);
    },
    [
      henrik.audioProfile,
      henrik.dialogue.roundIntro,
      henrik.id,
      isCustomQuiz,
      locale,
      quiz.rounds,
      quiz.slug,
      say,
      stopSpeech,
    ],
  );

  const buildQuestionSpeech = useCallback(
    (q: typeof currentQuestion) => {
      const base = q.prompt[locale];
      if (q.format === "multiple_choice" && q.options) {
        const optionLetters = ["A", "B", "C", "D"];
        const optionsText = q.options
          .map((opt, idx) => `${optionLetters[idx]}: ${opt.label[locale]}`)
          .join(". ");
        return `${base} ${optionsText}.`;
      }
      return base;
    },
    [locale],
  );

  const enterQuestion = useCallback(
    (rIdx: number, qIdx: number) => {
      const round = quiz.rounds[rIdx];
      const q = round?.questions[qIdx];
      if (!q) return;
      stopSpeech();
      setRoundIdx(rIdx);
      setQuestionIdx(qIdx);
      setPhase("question");
      setSecondsLeft(durationSeconds);
      setIsPaused(false);
      setAwardedThisQuestion({});
      const promptText = buildQuestionSpeech(q);
      if (isCustomQuiz && !readPrompts) {
        // Classic-expressions-only mode: show prompt silently without burning TTS.
        activeSpokenRef.current = { text: promptText, clipKey: undefined };
        setCustomCaption(q.prompt[locale]);
        setHostMood("speaking");
      } else {
        say(
          promptText,
          "speaking",
          isCustomQuiz
            ? undefined
            : buildVoiceClipKey(henrik.id, locale, quiz.slug, `${q.id}-prompt`),
        );
      }
    },
    [buildQuestionSpeech, durationSeconds, henrik.id, isCustomQuiz, locale, quiz.rounds, quiz.slug, readPrompts, say, stopSpeech],
  );

  const goPreviousQuestion = useCallback(() => {
    if (questionIdx > 0) {
      enterQuestion(roundIdx, questionIdx - 1);
    } else if (roundIdx > 0) {
      const prevRound = quiz.rounds[roundIdx - 1];
      enterQuestion(roundIdx - 1, prevRound.questions.length - 1);
    }
  }, [enterQuestion, questionIdx, quiz.rounds, roundIdx]);

  const goNextStep = useCallback(() => {
    if (phase === "intro") {
      enterRoundIntro(0);
      return;
    }
    if (phase === "round_intro") {
      enterQuestion(roundIdx, 0);
      return;
    }
    if (phase === "question") {
      revealAnswer();
      return;
    }
    if (phase === "reveal") {
      const isLastInRound = questionIdx >= currentRound.questions.length - 1;
      if (!isLastInRound) {
        enterQuestion(roundIdx, questionIdx + 1);
      } else if (roundIdx < quiz.rounds.length - 1) {
        stopSpeech();
        setPhase("round_summary");
        const line =
          henrik.id === "party"
            ? locale === "da"
              ? `Runde ${currentRound.number} er klaret, skat! Lad os lige tjekke stillingen, før vi fortsætter dramaet!`
              : `Round ${currentRound.number} is in the books, darling! Let's check the scoreboard before the next round of drama!`
            : locale === "da"
              ? `Runde ${currentRound.number} er slut! Tid til en hurtig status på pointtavlen.`
              : `Round ${currentRound.number} complete! Let's check the standings.`;
        say(
          line,
          "amused",
          buildVoiceClipKey(henrik.id, locale, quiz.slug, `r${currentRound.number}-summary`),
        );
      } else {
        stopSpeech();
        setPhase("final");
        playSoundCheckChime(henrik.audioProfile);
        const sorted = [...teams].sort((a, b) => b.score - a.score);
        const leader = sorted[0]?.name ?? "";
        const finalClipKey = buildVoiceClipKey(henrik.id, locale, quiz.slug, "final");
        const hasRecordedFinal = getVoiceProvider().hasClip(finalClipKey);
        const line = hasRecordedFinal
          ? henrik.id === "party"
            ? locale === "da"
              ? `TROMMEHVIRVEL, TAK! Sikke en forrygende aften, skattebasser! Giv et kæmpe bifald til ${leader} — I var helt igennem fabelagtige!`
              : `DRUMROLL PLEASE! What an unforgettable night, darlings! Give a massive round of applause to ${leader} — you were all absolutely fabulous!`
            : locale === "da"
              ? `Quizzen er slut! Tillykke til ${leader} med sejren.`
              : `That's the final bell! Congratulations to ${leader} on taking the win.`
          : henrik.id === "party"
            ? locale === "da"
              ? `TROMMEHVIRVEL, TAK! Sikke en aften! Stort tillykke til ${leader} — I var helt igennem fabelagtige!`
              : `DRUMROLL PLEASE! What a show! Huge applause for ${leader} — you were absolutely fabulous!`
            : locale === "da"
              ? `Quizzen er slut! Tillykke til ${leader} med sejren.`
              : `That's the final bell! Congratulations to ${leader} on taking the win.`;
        say(line, "impressed", hasRecordedFinal ? finalClipKey : undefined);
      }
      return;
    }
    if (phase === "round_summary") {
      enterRoundIntro(roundIdx + 1);
    }
  }, [
    currentRound.number,
    currentRound.questions.length,
    enterQuestion,
    enterRoundIntro,
    henrik.audioProfile,
    henrik.id,
    locale,
    phase,
    questionIdx,
    quiz.rounds.length,
    quiz.slug,
    revealAnswer,
    roundIdx,
    say,
    stopSpeech,
    teams,
  ]);

  const adjustTeamScore = (teamId: string, delta: number) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? { ...team, score: Math.max(0, team.score + delta) }
          : team,
      ),
    );
  };

  const toggleAwardPoint = (teamId: string) => {
    const alreadyAwarded = Boolean(awardedThisQuestion[teamId]);
    const delta = alreadyAwarded ? -currentQuestion.points : currentQuestion.points;
    adjustTeamScore(teamId, delta);
    setAwardedThisQuestion((prev) => ({
      ...prev,
      [teamId]: !alreadyAwarded,
    }));
  };

  const restartQuiz = () => {
    stopSpeech();
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })));
    setRoundIdx(0);
    setQuestionIdx(0);
    setSecondsLeft(durationSeconds);
    setIsPaused(false);
    setAwardedThisQuestion({});
    setCustomCaption(null);
    setPhase("intro");
    setHostMood("welcoming");
    activeSpokenRef.current = {
      text: introLine,
      clipKey: buildVoiceClipKey(henrik.id, locale, quiz.slug, "intro"),
    };
  };

  // Keyboard shortcuts for TV/laptop hosting (Right = next, Left = prev, P = pause, R = replay).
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

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNextStep();
      } else if (
        event.key === "ArrowLeft" &&
        (phase === "question" || phase === "reveal")
      ) {
        event.preventDefault();
        goPreviousQuestion();
      } else if (
        (event.key === "p" || event.key === "P") &&
        phase === "question"
      ) {
        event.preventDefault();
        setIsPaused((prev) => !prev);
      } else if (event.key === "r" || event.key === "R") {
        event.preventDefault();
        replayCurrentLine();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNextStep, goPreviousQuestion, phase, replayCurrentLine]);

  const sortedTeams = useMemo(
    () => [...teams].sort((a, b) => b.score - a.score),
    [teams],
  );

  // Competition rank per team (tied teams share the same rank), so rows stay fixed while ranks update.
  const teamRanks = useMemo(() => {
    const ranks: Record<string, number> = {};
    sortedTeams.forEach((team, idx) => {
      if (idx > 0 && team.score === sortedTeams[idx - 1].score) {
        ranks[team.id] = ranks[sortedTeams[idx - 1].id];
      } else {
        ranks[team.id] = idx + 1;
      }
    });
    return ranks;
  }, [sortedTeams]);

  const timerProgress = Math.max(0, Math.min(100, (secondsLeft / durationSeconds) * 100));
  const timerUrgent = phase === "question" && secondsLeft <= 5 && secondsLeft > 0;
  const isFirstQuestionOverall = roundIdx === 0 && questionIdx === 0;

  const formatLabel = (format: typeof currentQuestion.format) => {
    if (locale === "da") {
      switch (format) {
        case "multiple_choice":
          return "Svarmuligheder";
        case "true_false":
          return "Sandt / Falsk";
        case "numerical":
          return "Gæt tallet";
        case "open_answer":
        default:
          return "Åbent svar";
      }
    }
    switch (format) {
      case "multiple_choice":
        return "Multiple Choice";
      case "true_false":
        return "True / False";
      case "numerical":
        return "Closest Number";
      case "open_answer":
      default:
        return "Open Answer";
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Top TV Show Controls Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-full bg-pub-panel/80 px-4 py-2.5 ring-1 ring-cream/10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Link
            href={`/${locale}/quizzes/${quiz.slug}/setup`}
            onClick={() => stopSpeech()}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-cream/8 px-3.5 text-xs font-semibold text-cream-muted transition hover:bg-cream/16 hover:text-cream"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "da" ? "Afslut" : "Exit"}</span>
          </Link>

          <span className="hidden font-display text-base font-semibold text-cream sm:inline">
            {quiz.title[locale]}
          </span>

          {phase === "question" || phase === "reveal" ? (
            <span className="rounded-full bg-cream/10 px-3 py-1 text-xs font-semibold tabular-nums text-brass-soft">
              {locale === "da"
                ? `R${currentRound.number} · ${globalQuestionNumber}/${totalQuestions}`
                : `R${currentRound.number} · ${globalQuestionNumber}/${totalQuestions}`}
            </span>
          ) : null}
        </div>

        {/* Minimal Voice Controls */}
        <div className="flex items-center gap-2">
          {isCustomQuiz ? (
            <button
              type="button"
              onClick={() => setReadPrompts((prev) => !prev)}
              className={`h-9 rounded-full px-3 text-[11px] font-semibold ring-1 transition ${
                readPrompts
                  ? "bg-brass/20 text-brass-soft ring-brass/45"
                  : "bg-cream/8 text-cream-muted ring-cream/12 hover:text-cream"
              }`}
            >
              {locale === "da"
                ? readPrompts
                  ? "Oplæsning: Til"
                  : "Oplæsning: Fra"
                : readPrompts
                  ? "Read aloud: On"
                  : "Read aloud: Off"}
            </button>
          ) : null}

          <button
            type="button"
            onClick={replayCurrentLine}
            aria-label={locale === "da" ? "Afspil igen" : "Replay"}
            title={locale === "da" ? "Afspil igen (R)" : "Replay (R)"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-pub-surface text-brass ring-1 ring-cream/12 transition hover:bg-pub-elevated"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            title={isMuted ? "Unmute" : "Mute"}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 transition ${
              isMuted
                ? "bg-magenta/25 text-magenta-soft ring-magenta/40"
                : "bg-pub-surface text-brass ring-cream/12"
            }`}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label={locale === "da" ? "Lydstyrke" : "Volume"}
            className="hidden h-1.5 w-16 cursor-pointer accent-brass sm:block"
          />
        </div>
      </div>

      {/* Main 16:9 TV Stage */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Active Game Scene */}
        <section className="flex min-h-[500px] flex-col justify-between rounded-[2.25rem] bg-gradient-to-br from-pub-panel/95 via-pub-surface/85 to-pub-bg/95 p-7 shadow-[0_32px_90px_rgba(0,0,0,0.45)] ring-1 ring-cream/12 sm:p-10 lg:col-span-8">
          {/* ----- INTRO SCREEN ----- */}
          {phase === "intro" ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <h1 className="font-display text-5xl font-semibold leading-tight tracking-tight text-cream sm:text-6xl">
                {quiz.title[locale]}
              </h1>

              <p className="mt-3 text-base font-medium text-cream-muted tabular-nums">
                {quiz.rounds.length} {locale === "da" ? "runder" : "rounds"} ·{" "}
                {totalQuestions} {locale === "da" ? "spørgsmål" : "questions"}
              </p>

              <div className="mx-auto mt-6 grid w-full max-w-xl grid-cols-3 gap-3">
                <div className="flex flex-col items-center gap-2 rounded-2xl bg-pub-bg/55 px-3 py-4 ring-1 ring-cream/10">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-brass-soft">
                    <Tv className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold leading-snug text-cream sm:text-sm">
                    {locale === "da" ? "Følg med" : "Watch"}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2 rounded-2xl bg-brass/15 px-3 py-4 ring-1 ring-brass/40">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brass text-pub-bg">
                    <PenLine className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold leading-snug text-cream sm:text-sm">
                    {locale === "da" ? "Skriv på papir" : "Write on paper"}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2 rounded-2xl bg-pub-bg/55 px-3 py-4 ring-1 ring-cream/10">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-brass-soft">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold leading-snug text-cream sm:text-sm">
                    {locale === "da" ? "Vis svar" : "Reveal answer"}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs font-medium text-cream-muted/85">
                {locale === "da"
                  ? "Intet klik på svarene — find bare papir og blyant frem!"
                  : "No clicking answers — just grab paper and a pen!"}
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-2">
                {teams.map((team) => (
                  <span
                    key={team.id}
                    className="rounded-full bg-cream/10 px-4 py-1.5 text-sm font-semibold text-cream ring-1 ring-cream/12"
                  >
                    {team.name}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => enterRoundIntro(0)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-9 py-4 text-lg font-bold text-pub-bg shadow-xl transition hover:scale-[1.02] hover:brightness-105"
                >
                  <Play className="h-5 w-5 fill-pub-bg" aria-hidden="true" />
                  <span>
                    {locale === "da" ? "Start Runde 1" : "Start Round 1"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    say(
                      introLine,
                      "welcoming",
                      buildVoiceClipKey(henrik.id, locale, quiz.slug, "intro"),
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-5 py-4 text-sm font-semibold text-cream ring-1 ring-cream/12 transition hover:bg-cream/18"
                >
                  <Volume2 className="h-4 w-4 text-brass" aria-hidden="true" />
                  <span>{locale === "da" ? "Hør intro" : "Hear intro"}</span>
                </button>
              </div>
            </div>
          ) : null}

          {/* ----- ROUND INTRO SCREEN ----- */}
          {phase === "round_intro" ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-semibold text-brass">
                {locale === "da"
                  ? `Runde ${currentRound.number}`
                  : `Round ${currentRound.number}`}
              </span>
              <h2 className="mt-3 font-display text-5xl font-semibold leading-tight text-cream sm:text-6xl">
                {currentRound.title[locale]}
              </h2>
              <p className="mt-4 max-w-xl text-xl text-cream-muted">
                {currentRound.subtitle[locale]}
              </p>
              <p className="mt-3 text-sm font-medium text-magenta-soft">
                {currentRound.questions.length}{" "}
                {locale === "da" ? "spørgsmål" : "questions"} ·{" "}
                {durationSeconds}s {locale === "da" ? "pr. spørgsmål" : "per question"}
              </p>

              <button
                type="button"
                onClick={() => enterQuestion(roundIdx, 0)}
                className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-9 py-4 text-lg font-bold text-pub-bg shadow-xl transition hover:scale-[1.02]"
              >
                <span>
                  {locale === "da"
                    ? "Første spørgsmål"
                    : "First Question"}
                </span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          {/* ----- QUESTION & ANSWER REVEAL SCREEN ----- */}
          {phase === "question" || phase === "reveal" ? (
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full bg-magenta/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-magenta-soft">
                      {formatLabel(currentQuestion.format)}
                    </span>
                    <span className="text-sm font-medium text-cream-muted tabular-nums">
                      {locale === "da"
                        ? `Spørgsmål ${questionIdx + 1} af ${currentRound.questions.length}`
                        : `Question ${questionIdx + 1} of ${currentRound.questions.length}`}
                    </span>
                  </div>

                  {phase === "question" ? (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPaused((p) => !p)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full bg-cream/10 px-4 text-xs font-semibold text-cream transition hover:bg-cream/18"
                      >
                        {isPaused ? (
                          <>
                            <Play className="h-3.5 w-3.5 text-brass" />
                            <span>{locale === "da" ? "Fortsæt" : "Resume"}</span>
                          </>
                        ) : (
                          <>
                            <Pause className="h-3.5 w-3.5 text-brass" />
                            <span>{locale === "da" ? "Pause" : "Pause"}</span>
                          </>
                        )}
                      </button>
                      <span
                        className={`min-w-[68px] rounded-full px-4 py-1.5 text-center font-display text-2xl font-semibold tabular-nums transition ${
                          timerUrgent
                            ? "animate-pulse bg-magenta text-cream"
                            : secondsLeft === 0
                              ? "bg-coral/25 text-cream"
                              : "bg-pub-bg/80 text-brass-soft"
                        }`}
                      >
                        {secondsLeft}s
                      </span>
                    </div>
                  ) : (
                    <span className="rounded-full bg-emerald-400/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
                      {locale === "da" ? "Svar afsløret" : "Answer Revealed"}
                    </span>
                  )}
                </div>

                {phase === "question" ? (
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-pub-bg/80">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ease-linear ${
                        timerUrgent
                          ? "bg-magenta"
                          : "bg-gradient-to-r from-brass via-violet to-magenta"
                      }`}
                      style={{ width: `${timerProgress}%` }}
                    />
                  </div>
                ) : null}

                <h2 className="mt-7 font-display text-3xl font-semibold leading-snug tracking-tight text-cream sm:text-4xl xl:text-[2.7rem]">
                  {currentQuestion.prompt[locale]}
                </h2>

                {currentQuestion.format === "multiple_choice" &&
                currentQuestion.options ? (
                  <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                    {currentQuestion.options.map((opt, idx) => {
                      const letter = ["A", "B", "C", "D"][idx];
                      const isCorrect =
                        phase === "reveal" &&
                        opt.id === currentQuestion.correctOptionId;
                      const isDimmed = phase === "reveal" && !isCorrect;

                      return (
                        <div
                          key={opt.id}
                          className={`flex cursor-default select-none items-center gap-4 rounded-2xl px-5 py-4 transition ${
                            isCorrect
                              ? "bg-emerald-500/25 ring-2 ring-emerald-300 text-cream"
                              : isDimmed
                                ? "bg-pub-bg/40 text-cream-muted/55 ring-1 ring-cream/8"
                                : "border border-dashed border-cream/20 bg-pub-bg/50 text-cream"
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
                          <span className="text-lg font-medium sm:text-xl">
                            {opt.label[locale]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {currentQuestion.format === "true_false" ? (
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {[
                      { value: true, label: locale === "da" ? "Sandt" : "True" },
                      { value: false, label: locale === "da" ? "Falsk" : "False" },
                    ].map((choice) => {
                      const isCorrect =
                        phase === "reveal" &&
                        currentQuestion.correctBoolean === choice.value;
                      const isDimmed = phase === "reveal" && !isCorrect;

                      return (
                        <div
                          key={String(choice.value)}
                          className={`cursor-default select-none rounded-2xl px-6 py-5 text-center font-display text-2xl font-semibold transition ${
                            isCorrect
                              ? "bg-emerald-500/25 text-cream ring-2 ring-emerald-300"
                              : isDimmed
                                ? "bg-pub-bg/40 text-cream-muted/50 ring-1 ring-cream/8"
                                : "border border-dashed border-cream/20 bg-pub-bg/50 text-cream"
                          }`}
                        >
                          {choice.label}
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {phase === "question" ? (
                  <div className="mt-7 flex items-center justify-center gap-3 rounded-2xl border border-dashed border-brass/35 bg-brass/10 px-5 py-4 text-center">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass text-pub-bg">
                      <NotebookPen className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold text-cream sm:text-base">
                      {currentQuestion.format === "multiple_choice"
                        ? locale === "da"
                          ? "Skriv A, B, C eller D på papir — ikke klik her"
                          : "Write A, B, C or D on paper — don't click"
                        : currentQuestion.format === "true_false"
                          ? locale === "da"
                            ? "Skriv Sandt eller Falsk på papir"
                            : "Write True or False on paper"
                          : currentQuestion.format === "numerical"
                            ? locale === "da"
                              ? "Skriv jeres bedste gæt på papir"
                              : "Write your closest number on paper"
                            : locale === "da"
                              ? "Skriv jeres svar på papir"
                              : "Write your answer on paper"}
                    </p>
                  </div>
                ) : null}

                {phase === "reveal" ? (
                  <div className="mt-7 space-y-5">
                    <div className="rounded-3xl bg-emerald-500/15 p-6 ring-1 ring-emerald-300/40">
                      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
                        {locale === "da" ? "Rigtigt svar" : "Correct Answer"}
                      </p>
                      <p className="mt-1 font-display text-3xl font-semibold text-cream sm:text-4xl">
                        {currentQuestion.answerText[locale]}
                      </p>
                      <p className="mt-2 text-base leading-relaxed text-cream/90">
                        {currentQuestion.explanation[locale]}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-cream-muted">
                        +1:
                      </span>
                      {teams.map((team) => {
                        const awarded = Boolean(awardedThisQuestion[team.id]);
                        return (
                          <button
                            key={team.id}
                            type="button"
                            onClick={() => toggleAwardPoint(team.id)}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                              awarded
                                ? "bg-brass text-pub-bg shadow-md"
                                : "bg-pub-bg/75 text-cream ring-1 ring-cream/15 hover:bg-pub-elevated"
                            }`}
                          >
                            {awarded ? (
                              <Check className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Plus className="h-4 w-4 text-brass" aria-hidden="true" />
                            )}
                            <span>{team.name}</span>
                            <span className="tabular-nums opacity-75">
                              ({team.score})
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cream/10 pt-5">
                <button
                  type="button"
                  onClick={goPreviousQuestion}
                  disabled={isFirstQuestionOverall}
                  className="inline-flex items-center gap-2 rounded-full bg-cream/8 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-cream/16 disabled:opacity-30"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{locale === "da" ? "Forrige" : "Previous"}</span>
                </button>

                {phase === "question" ? (
                  <button
                    type="button"
                    onClick={revealAnswer}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-7 py-3.5 text-base font-bold text-pub-bg shadow-lg transition hover:scale-[1.02]"
                  >
                    <Eye className="h-5 w-5" aria-hidden="true" />
                    <span>
                      {locale === "da" ? "Vis svar" : "Reveal Answer"}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={goNextStep}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-7 py-3.5 text-base font-bold text-pub-bg shadow-lg transition hover:scale-[1.02]"
                  >
                    <span>
                      {questionIdx < currentRound.questions.length - 1
                        ? locale === "da"
                          ? "Næste spørgsmål"
                          : "Next Question"
                        : roundIdx < quiz.rounds.length - 1
                          ? locale === "da"
                            ? "Se stilling"
                            : "Round Scoreboard"
                          : locale === "da"
                            ? "Endeligt resultat"
                            : "Final Results"}
                    </span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ) : null}

          {/* ----- ROUND SUMMARY SCOREBOARD ----- */}
          {phase === "round_summary" ? (
            <div className="flex flex-1 flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-soft">
                  {locale === "da"
                    ? `Efter runde ${currentRound.number}`
                    : `After Round ${currentRound.number}`}
                </p>
                <h2 className="mt-2 font-display text-4xl font-semibold text-cream sm:text-5xl">
                  {locale === "da" ? "Stillingen lige nu" : "Current Standings"}
                </h2>

                <div className="mt-6 space-y-3">
                  {teams.map((team) => (
                    <div
                      key={team.id}
                      className="flex items-center justify-between gap-4 rounded-2xl bg-pub-bg/75 px-5 py-4 ring-1 ring-cream/12"
                    >
                      <div className="flex items-center gap-4">
                        <span className="min-w-[2.2rem] font-display text-2xl font-semibold text-brass tabular-nums">
                          {teamRanks[team.id]}.
                        </span>
                        <span className="text-xl font-semibold text-cream">
                          {team.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustTeamScore(team.id, -1)}
                          aria-label={`Remove point from ${team.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[42px] text-center font-display text-2xl font-semibold tabular-nums text-cream">
                          {team.score}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustTeamScore(team.id, 1)}
                          aria-label={`Add point to ${team.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end border-t border-cream/10 pt-5">
                <button
                  type="button"
                  onClick={() => enterRoundIntro(roundIdx + 1)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-8 py-4 text-base font-bold text-pub-bg shadow-xl transition hover:scale-[1.02]"
                >
                  <span>
                    {locale === "da"
                      ? `Start Runde ${roundIdx + 2}`
                      : `Start Round ${roundIdx + 2}`}
                  </span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}

          {/* ----- FINAL RESULTS SCREEN ----- */}
          {phase === "final" ? (
            <div className="flex flex-1 flex-col justify-between gap-8 text-center">
              <div>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brass/20 text-brass">
                  <Trophy className="h-9 w-9" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass-soft">
                  {locale === "da" ? "Endelig stilling" : "Final Results"}
                </p>
                <h2 className="mt-2 font-display text-5xl font-semibold text-cream sm:text-6xl">
                  {sortedTeams[0]?.name}
                </h2>
                <p className="mt-2 text-lg text-cream-muted tabular-nums">
                  {sortedTeams[0]?.score} / {totalQuestions}{" "}
                  {locale === "da" ? "point" : "points"}
                </p>

                <div className="mx-auto mt-7 max-w-xl space-y-2.5 text-left">
                  {sortedTeams.map((team, idx) => (
                    <div
                      key={team.id}
                      className={`flex items-center justify-between rounded-2xl px-5 py-3.5 ring-1 ${
                        idx === 0
                          ? "bg-brass/20 ring-brass/50"
                          : "bg-pub-bg/70 ring-cream/10"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="font-display text-xl font-semibold text-brass tabular-nums">
                          #{idx + 1}
                        </span>
                        <span className="text-lg font-semibold text-cream">
                          {team.name}
                        </span>
                      </div>
                      <span className="font-display text-2xl font-semibold tabular-nums text-cream">
                        {team.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 border-t border-cream/10 pt-6">
                <button
                  type="button"
                  onClick={restartQuiz}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-7 py-3.5 text-base font-bold text-pub-bg shadow-lg transition hover:scale-[1.02]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{locale === "da" ? "Spil igen" : "Play Again"}</span>
                </button>
                <Link
                  href={`/${locale}/quizzes`}
                  onClick={() => stopSpeech()}
                  className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-6 py-3.5 text-sm font-semibold text-cream hover:bg-cream/18"
                >
                  <span>
                    {locale === "da" ? "Alle quizzer" : "All Quizzes"}
                  </span>
                </Link>
              </div>
            </div>
          ) : null}
        </section>

        {/* Right: Henrik Host Stage + Live Captions + Compact Scoreboard */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-[2.25rem] bg-gradient-to-b from-pub-panel/95 to-pub-bg/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.4)] ring-1 ring-cream/12">
            <HenrikArtwork
              henrik={henrik}
              mood={hostMood}
              isSpeaking={animation.isSpeaking}
              placement="sidebar"
              reducedMotion={reducedMotion}
              label={henrik.name[locale]}
            />

            <div className="mt-4 text-center">
              <p className="font-display text-2xl font-semibold text-cream">
                {henrik.name[locale]}
              </p>

              {phase === "question" ? (
                <div className="mx-auto mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-brass/18 px-3.5 py-1 text-xs font-bold text-brass-soft ring-1 ring-brass/35">
                  <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {locale === "da"
                      ? "Papir & blyant frem!"
                      : "Paper & pen out!"}
                  </span>
                </div>
              ) : null}

              <p className="mt-2.5 text-base leading-relaxed text-cream/95">
                &ldquo;{captionText}&rdquo;
              </p>

              {!voiceAvailability.supported &&
              !voiceAvailability.prerecordedReady ? (
                <p className="mt-2 text-[11px] text-cream-muted/70">
                  {locale === "da"
                    ? "Tale er ikke tilgængelig i denne browser."
                    : "Voice isn't available in this browser."}
                </p>
              ) : null}
            </div>
          </div>

          {phase !== "final" && phase !== "round_summary" ? (
            <div className="rounded-3xl bg-pub-panel/80 p-5 ring-1 ring-cream/10">
              <p className="text-xs font-semibold uppercase tracking-widest text-brass-soft">
                {locale === "da" ? "Pointtavle" : "Scoreboard"}
              </p>
              <div className="mt-3 space-y-2">
                {teams.map((team) => (
                  <div
                    key={team.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-pub-bg/60 px-3.5 py-2"
                  >
                    <span className="truncate text-sm font-medium text-cream">
                      {team.name}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => adjustTeamScore(team.id, -1)}
                        aria-label={`-1 ${team.name}`}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-[24px] text-center text-sm font-bold tabular-nums text-brass-soft">
                        {team.score}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustTeamScore(team.id, 1)}
                        aria-label={`+1 ${team.name}`}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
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
