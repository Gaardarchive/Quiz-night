"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Check,
  NotebookPen,
  Play,
  Plus,
  Trash2,
  Volume2,
} from "lucide-react";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import type { Dictionary } from "@/i18n";
import { playSoundCheckChime } from "@/lib/audio";
import { buildVoiceClipKey } from "@/lib/voice";
import { saveQuizSetup } from "@/lib/quizSession";
import type { QuizSummary, TimerPreset } from "@/types/quiz";
import type { Locale } from "@/types/quizmaster";
import { useQuizmaster } from "@/components/quizmaster";

interface QuizSetupClientProps {
  quiz: QuizSummary;
  locale: Locale;
  dictionary: Dictionary;
  isPlayable: boolean;
}

const DEFAULT_TEAMS: Record<Locale, string[]> = {
  en: ["Team 1", "Team 2", "Team 3"],
  da: ["Hold 1", "Hold 2", "Hold 3"],
};

const TIMER_OPTIONS: TimerPreset[] = ["relaxed", "standard", "pub_speed"];

export function QuizSetupClient({
  quiz,
  locale,
  dictionary,
  isPlayable,
}: QuizSetupClientProps) {
  const router = useRouter();
  const { henrik } = useHenrik();
  const {
    setDialogueCue,
    speakText,
    volume,
    setVolume,
    isMuted,
    voiceAvailability,
  } = useQuizmaster();

  const [teams, setTeams] = useState<string[]>(DEFAULT_TEAMS[locale]);
  const [timerPreset, setTimerPreset] = useState<TimerPreset>(
    quiz.recommendedTimer,
  );
  const [voiceTested, setVoiceTested] = useState(false);
  const [paperReady, setPaperReady] = useState(false);

  const handleTeamChange = (index: number, value: string) => {
    setTeams((prev) => prev.map((name, i) => (i === index ? value : name)));
  };

  const handleAddTeam = () => {
    if (teams.length >= 8) return;
    setTeams((prev) => [
      ...prev,
      `${dictionary.setup.teamPlaceholder} ${prev.length + 1}`,
    ]);
  };

  const handleRemoveTeam = (index: number) => {
    if (teams.length <= 1) return;
    setTeams((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVoiceCheck = () => {
    setVoiceTested(true);
    playSoundCheckChime(henrik.audioProfile);
    const clipKey = buildVoiceClipKey(henrik.id, locale, "host", "soundCheck");
    if (!isMuted && volume > 0) {
      speakText(henrik.dialogue.soundCheck[locale], "amused", { clipKey });
    } else {
      setDialogueCue("soundCheck", "amused", { clipKey });
    }
  };

  const handleStartQuiz = () => {
    if (!paperReady) return;
    const cleanTeams = teams.map((t) => t.trim()).filter(Boolean);
    const finalTeams =
      cleanTeams.length > 0 ? cleanTeams : DEFAULT_TEAMS[locale];

    saveQuizSetup(quiz.slug, {
      locale,
      teamNames: finalTeams,
      timerPreset,
      subtitlesEnabled: true,
      voicePreviewEnabled: true,
      volume,
    });

    if (isPlayable) {
      router.push(`/${locale}/quizzes/${quiz.slug}/play`);
    } else {
      setDialogueCue("curtainUp", "impressed");
    }
  };

  const showUnavailableNote =
    !voiceAvailability.supported && !voiceAvailability.prerecordedReady;

  return (
    <section className="space-y-8 rounded-[2rem] bg-pub-panel/80 p-7 shadow-[0_24px_60px_rgba(0,0,0,0.35)] ring-1 ring-cream/12 sm:p-9">
      {/* Teams */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-cream">
            {dictionary.setup.teamsLabel}
          </h2>
          <button
            type="button"
            onClick={handleAddTeam}
            disabled={teams.length >= 8}
            className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 px-4 py-2 text-xs font-semibold text-brass-soft transition hover:bg-cream/18 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {dictionary.setup.addTeam}
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {teams.map((team, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                value={team}
                onChange={(e) => handleTeamChange(index, e.target.value)}
                placeholder={`${dictionary.setup.teamPlaceholder} ${index + 1}`}
                aria-label={`${dictionary.setup.teamPlaceholder} ${index + 1}`}
                className="h-12 flex-1 rounded-2xl bg-pub-bg/75 px-4 text-base text-cream ring-1 ring-cream/12 placeholder:text-cream-muted/45 focus:outline-none focus:ring-2 focus:ring-magenta"
              />
              <button
                type="button"
                onClick={() => handleRemoveTeam(index)}
                disabled={teams.length <= 1}
                aria-label={dictionary.setup.removeTeam}
                className="flex h-12 w-11 shrink-0 items-center justify-center rounded-2xl bg-pub-bg/55 text-cream-muted transition hover:text-magenta disabled:opacity-25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Pace */}
      <div className="border-t border-cream/8 pt-7">
        <h3 className="font-display text-2xl font-semibold text-cream">
          {dictionary.setup.timerLabel}
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {TIMER_OPTIONS.map((preset) => {
            const active = timerPreset === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setTimerPreset(preset)}
                className={`rounded-2xl p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                  active
                    ? "bg-gradient-to-br from-magenta/35 to-violet/35 text-cream ring-2 ring-magenta-soft"
                    : "bg-pub-bg/60 text-cream-muted ring-1 ring-cream/10 hover:text-cream"
                }`}
              >
                <p className="text-base font-bold text-cream">
                  {dictionary.setup.timers[preset].label}
                </p>
                <p className="mt-1 text-xs text-cream-muted">
                  {dictionary.setup.timers[preset].detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sound & captions row */}
      <div className="flex flex-wrap items-center gap-3 border-t border-cream/8 pt-7">
        <button
          type="button"
          onClick={handleVoiceCheck}
          className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-5 py-2.5 text-sm font-semibold text-brass-soft transition hover:bg-cream/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
        >
          <Volume2 className="h-4 w-4" aria-hidden="true" />
          {voiceTested
            ? locale === "da"
              ? "Afspil igen"
              : "Test again"
            : locale === "da"
              ? "Test lyd"
              : "Test sound"}
        </button>

        <div className="flex min-w-[140px] max-w-[190px] flex-1 items-center gap-2 pl-1">
          <Volume2 className="h-3.5 w-3.5 shrink-0 text-cream-muted/70" aria-hidden="true" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label={locale === "da" ? "Lydstyrke" : "Volume"}
            className="h-1.5 w-full cursor-pointer accent-brass"
          />
        </div>

        {showUnavailableNote ? (
          <p className="w-full text-xs text-cream-muted/75">
            {locale === "da"
              ? "Tale er ikke tilgængelig i denne browser — undertekster er aktive."
              : "Voice isn't available in this browser — captions stay active."}
          </p>
        ) : null}
      </div>

      {isPlayable ? (
        <div className="space-y-4 border-t border-cream/8 pt-7">
          <button
            type="button"
            role="checkbox"
            aria-checked={paperReady}
            onClick={() => setPaperReady((prev) => !prev)}
            className={`flex w-full items-center gap-4 rounded-2xl p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              paperReady
                ? "bg-emerald-500/20 ring-2 ring-emerald-300/80"
                : "border border-dashed border-brass/50 bg-brass/10 hover:bg-brass/15"
            }`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition ${
                paperReady
                  ? "bg-emerald-300 text-pub-bg shadow-sm"
                  : "bg-pub-bg/70 ring-2 ring-brass/60"
              }`}
            >
              {paperReady ? (
                <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
              ) : null}
            </span>

            <span className="flex min-w-0 flex-1 items-center gap-3">
              <NotebookPen
                className={`h-5 w-5 shrink-0 ${
                  paperReady ? "text-emerald-200" : "text-brass-soft"
                }`}
                aria-hidden="true"
              />
              <span>
                <span className="block text-base font-bold text-cream">
                  {locale === "da"
                    ? "Papir og blyant klar!"
                    : "Paper and pen ready!"}
                </span>
                <span className="block text-xs text-cream-muted">
                  {locale === "da"
                    ? "Sæt flueben for at starte — svarene skrives ned på papir."
                    : "Tick to start — answers are written down on paper."}
                </span>
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={handleStartQuiz}
            disabled={!paperReady}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-8 py-4 text-lg font-bold text-pub-bg shadow-xl transition hover:scale-[1.01] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 disabled:hover:brightness-100"
          >
            <Play className="h-5 w-5 fill-pub-bg" aria-hidden="true" />
            <span>{locale === "da" ? "Start Quizzen!" : "Start Quiz!"}</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-pub-bg/65 px-5 py-4 ring-1 ring-cream/10">
          <p className="text-sm text-cream-muted">
            {locale === "da" ? "Kommer snart." : "Coming soon."}
          </p>
          <Link
            href={`/${locale}/quizzes`}
            className="rounded-full bg-cream/10 px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-cream/18"
          >
            {locale === "da" ? "Se spilbare quizzer" : "View playable quizzes"}
          </Link>
        </div>
      )}
    </section>
  );
}
