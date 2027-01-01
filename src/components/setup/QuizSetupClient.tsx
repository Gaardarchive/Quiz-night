"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Check,
  NotebookPen,
  Play,
  Plus,
  Smartphone,
  Trash2,
  Volume2,
} from "lucide-react";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import type { Dictionary } from "@/i18n";
import { playSoundCheckChime } from "@/lib/audio";
import { createRoom } from "@/lib/rooms";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { buildVoiceClipKey } from "@/lib/voice";
import { saveQuizSetup } from "@/lib/quizSession";
import { TIMER_SECONDS, type QuizSummary, type TimerPreset } from "@/types/quiz";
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
  const [creatingRoom, setCreatingRoom] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const supabaseReady = isSupabaseConfigured();

  const handleStartLiveRoom = async () => {
    setLiveError(null);
    if (!supabaseReady) {
      setLiveError(
        locale === "da"
          ? "Indsæt NEXT_PUBLIC_SUPABASE_URL og NEXT_PUBLIC_SUPABASE_ANON_KEY i .env.local og genstart serveren for at starte live-rum."
          : "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local and restart the server to start live rooms.",
      );
      return;
    }
    setCreatingRoom(true);
    try {
      const room = await createRoom({
        quizSlug: quiz.slug,
        locale,
        henrikId: henrik.id,
        timerSeconds: TIMER_SECONDS[timerPreset],
      });
      router.push(`/${locale}/room/${room.code}/tv`);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null && "message" in err
            ? String((err as { message: unknown }).message)
            : locale === "da"
              ? "Kunne ikke oprette live-rum."
              : "Could not create live room.";
      setLiveError(msg);
      setCreatingRoom(false);
    }
  };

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
      {/* Pace */}
      <div>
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
        <div className="space-y-6 border-t border-cream/8 pt-7">
          {/* Primary mode: Live with phones (QR + auto scoring) */}
          <div className="space-y-2.5">
            <button
              type="button"
              disabled={creatingRoom}
              onClick={() => void handleStartLiveRoom()}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-8 py-4 text-lg font-bold text-pub-bg shadow-xl transition hover:scale-[1.01] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass disabled:opacity-50"
            >
              <Smartphone className="h-5 w-5" aria-hidden="true" />
              <span>
                {creatingRoom
                  ? locale === "da"
                    ? "Opretter live-rum…"
                    : "Creating live room…"
                  : locale === "da"
                    ? "Start live med mobiler"
                    : "Start Live with Phones"}
              </span>
            </button>
            <p className="text-center text-xs text-cream-muted">
              {locale === "da"
                ? "TV'et viser QR-kode · spillerne skriver navn · automatisk pointtælling"
                : "TV shows QR code · players enter names · automatic scoring"}
            </p>
            {liveError ? (
              <p className="rounded-xl bg-magenta/15 px-4 py-2.5 text-center text-xs font-medium text-magenta-soft ring-1 ring-magenta/35">
                {liveError}
              </p>
            ) : null}
          </div>

          {/* Optional secondary mode: Classic Paper & Pen */}
          <details className="rounded-2xl bg-pub-bg/45 p-4 ring-1 ring-cream/10">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-cream-muted hover:text-cream">
              <span className="inline-flex items-center gap-2">
                <NotebookPen className="h-4 w-4 text-brass-soft" aria-hidden="true" />
                {locale === "da"
                  ? "Eller spil klassisk med papir & blyant"
                  : "Or play classic with paper & pen"}
              </span>
              <span className="text-xs text-cream-muted/70">▾</span>
            </summary>

            <div className="mt-4 space-y-4">
              {/* Classic mode teams (only shown when choosing paper & pen) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-cream">
                    {dictionary.setup.teamsLabel}
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddTeam}
                    disabled={teams.length >= 8}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 px-3.5 py-1.5 text-xs font-semibold text-brass-soft transition hover:bg-cream/18 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    {dictionary.setup.addTeam}
                  </button>
                </div>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {teams.map((team, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={team}
                        onChange={(e) => handleTeamChange(index, e.target.value)}
                        placeholder={`${dictionary.setup.teamPlaceholder} ${index + 1}`}
                        aria-label={`${dictionary.setup.teamPlaceholder} ${index + 1}`}
                        className="h-11 flex-1 rounded-xl bg-pub-bg/80 px-3.5 text-sm text-cream ring-1 ring-cream/12 placeholder:text-cream-muted/45 focus:outline-none focus:ring-2 focus:ring-magenta"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveTeam(index)}
                        disabled={teams.length <= 1}
                        aria-label={dictionary.setup.removeTeam}
                        className="flex h-11 w-10 shrink-0 items-center justify-center rounded-xl bg-pub-bg/60 text-cream-muted transition hover:text-magenta disabled:opacity-25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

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
                <span className="block text-sm font-bold text-cream">
                  {locale === "da"
                    ? "Papir og blyant klar!"
                    : "Paper and pen ready!"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleStartQuiz}
                disabled={!paperReady}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream/12 px-6 py-3.5 text-sm font-bold text-cream transition hover:bg-cream/20 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Play className="h-4 w-4 fill-cream" aria-hidden="true" />
                <span>
                  {locale === "da"
                    ? "Start klassisk quiz"
                    : "Start Classic Quiz"}
                </span>
              </button>
            </div>
          </details>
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
