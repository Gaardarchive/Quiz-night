"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Check,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  customQuizToPlayable,
  deleteCustomQuiz,
  listCustomQuizzes,
  saveCustomQuiz,
  type CustomQuestionDraft,
  type CustomQuizDifficulty,
  type CustomQuizRecord,
} from "@/lib/customQuizzes";
import { trackEvent } from "@/lib/analytics";
import { createRoom } from "@/lib/rooms";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { Locale } from "@/types/quizmaster";

interface CreateQuizClientProps {
  locale: Locale;
}

const QUESTION_COUNTS = [5, 10, 15, 20] as const;

const DIFFICULTY_OPTIONS: Array<{
  id: CustomQuizDifficulty;
  label: { da: string; en: string };
  example: {
    da: { q: string; a: string };
    en: { q: string; a: string };
  };
}> = [
  {
    id: "easy",
    label: { da: "Let", en: "Easy" },
    example: {
      da: { q: "Hvilket organ pumper blod rundt i kroppen?", a: "Hjertet" },
      en: { q: "Which organ pumps blood around the body?", a: "The heart" },
    },
  },
  {
    id: "normal",
    label: { da: "Normal", en: "Normal" },
    example: {
      da: { q: "Hvilket dyr er verdens største pattedyr?", a: "Blåhvalen" },
      en: { q: "What is the largest mammal on Earth?", a: "The blue whale" },
    },
  },
  {
    id: "challenging",
    label: { da: "Udfordrende", en: "Challenging" },
    example: {
      da: {
        q: "Hvilket organ danner galde til at hjælpe med at nedbryde fedt?",
        a: "Leveren",
      },
      en: {
        q: "Which organ produces bile to help break down fats?",
        a: "The liver",
      },
    },
  },
  {
    id: "expert",
    label: { da: "Ekspert", en: "Expert" },
    example: {
      da: {
        q: "Hvilken celle-organel kaldes cellens kraftværk og har sit eget DNA?",
        a: "Mitokondriet",
      },
      en: {
        q: "Which cell organelle is the powerhouse of the cell and has its own DNA?",
        a: "The mitochondrion",
      },
    },
  },
];

function getDifficultyLabel(id: CustomQuizDifficulty | undefined, locale: Locale) {
  return (
    DIFFICULTY_OPTIONS.find((opt) => opt.id === id)?.label[locale] ??
    DIFFICULTY_OPTIONS[1].label[locale]
  );
}

export function CreateQuizClient({ locale }: CreateQuizClientProps) {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<CustomQuizDifficulty>("normal");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sealedQuiz, setSealedQuiz] = useState<CustomQuizRecord | null>(null);
  const [savedQuizzes, setSavedQuizzes] = useState<CustomQuizRecord[]>([]);
  const [showProNotice, setShowProNotice] = useState(false);
  const [launchingId, setLaunchingId] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setSavedQuizzes(listCustomQuizzes()), 0);
    return () => window.clearTimeout(id);
  }, []);

  const activeDifficulty =
    DIFFICULTY_OPTIONS.find((opt) => opt.id === difficulty) ??
    DIFFICULTY_OPTIONS[1];

  const handleGenerateAndSeal = async () => {
    const cleanTopic =
      topic.trim() || (locale === "da" ? "Blandet almen viden" : "General knowledge");

    setError(null);
    setGenerating(true);

    try {
      const res = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: cleanTopic,
          count: questionCount,
          difficulty,
          locale,
          existingPrompts: [],
        }),
      });

      const payload = (await res.json()) as {
        questions?: CustomQuestionDraft[];
        error?: string;
        message?: string;
      };

      if (!res.ok) {
        if (payload.error === "AI_NOT_CONFIGURED") {
          setError(
            locale === "da"
              ? "AI er ikke aktiveret endnu (GEMINI_API_KEY mangler i .env.local)."
              : "AI is not enabled yet (GEMINI_API_KEY is missing in .env.local).",
          );
        } else {
          setError(
            payload.message ||
              (locale === "da"
                ? "Kunne ikke lave quizzen lige nu — prøv igen."
                : "Could not create the quiz right now — please try again."),
          );
        }
        return;
      }

      const generated = payload.questions ?? [];
      if (generated.length === 0) {
        setError(
          locale === "da"
            ? "AI’en returnerede ingen spørgsmål — prøv igen."
            : "The AI returned no questions — please try again.",
        );
        return;
      }

      // Seal the quiz immediately without ever rendering questions or answers.
      const record: CustomQuizRecord = {
        id: `q-${Date.now()}`,
        title: cleanTopic,
        description: "",
        locale,
        timerPreset: "standard",
        readQuestionsAloud: false,
        targetQuestionCount: generated.length,
        difficulty,
        questions: generated,
        updatedAt: new Date().toISOString(),
      };

      const next = saveCustomQuiz(record);
      setSavedQuizzes(next);
      setSealedQuiz(record);
      trackEvent("ai_quiz_created", {
        question_count: generated.length,
        difficulty,
        locale,
      });
    } catch {
      setError(
        locale === "da"
          ? "Netværksfejl — prøv igen."
          : "Network error — please try again.",
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleDeleteSaved = (id: string) => {
    const next = deleteCustomQuiz(id);
    setSavedQuizzes(next);
    if (sealedQuiz?.id === id) setSealedQuiz(null);
  };

  const handleReset = () => {
    setSealedQuiz(null);
    setTopic("");
    setError(null);
  };

  const launchLiveTvRoom = async (record: CustomQuizRecord) => {
    setError(null);
    if (!isSupabaseConfigured()) {
      setError(
        locale === "da"
          ? "Live TV-rum med QR-kode kræver Supabase-opsætning."
          : "Live TV rooms with QR code require Supabase setup.",
      );
      return;
    }

    setLaunchingId(record.id);
    try {
      const playable = customQuizToPlayable(record);
      const room = await createRoom({
        quizSlug: playable.slug,
        customQuiz: playable,
        locale,
        henrikId: "party",
        timerSeconds: 30,
      });
      router.push(`/${locale}/room/${room.code}/tv`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes("custom_quiz_json") || msg.includes("42703") || msg.includes("PGRST204")) {
        setError(
          locale === "da"
            ? "Mangler én kolonne i Supabase. Kør i SQL Editor: alter table public.rooms add column if not exists custom_quiz_json jsonb;"
            : "Missing one Supabase column. Run in SQL Editor: alter table public.rooms add column if not exists custom_quiz_json jsonb;",
        );
      } else {
        setError(
          locale === "da"
            ? `Kunne ikke åbne Live TV-rum: ${msg}`
            : `Could not open Live TV room: ${msg}`,
        );
      }
    } finally {
      setLaunchingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8 py-2">
      {/* Compact, centered heading */}
      <header className="text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-brass/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brass-soft ring-1 ring-brass/30">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {locale === "da" ? "Fair play · Blinde spørgsmål" : "Fair play · Blind questions"}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
          {locale === "da" ? "Lav en AI-quiz" : "Create an AI Quiz"}
        </h1>
        <p className="mt-2 text-base text-cream-muted">
          {locale === "da"
            ? "Spørgsmålene forsegles — så du selv kan spille med på fair vilkår."
            : "Questions stay sealed so you can play along fairly too."}
        </p>
      </header>

      {/* Main TV-friendly card */}
      {sealedQuiz ? (
        <section className="space-y-6 rounded-[2rem] bg-pub-panel/90 p-8 text-center shadow-2xl ring-1 ring-emerald-300/30 sm:p-10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 ring-2 ring-emerald-300/40">
            <Lock className="h-9 w-9" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              {locale === "da" ? "Forseglet & klar" : "Sealed & ready"}
            </p>
            <h2 className="font-display text-3xl font-semibold text-cream sm:text-4xl">
              {sealedQuiz.questions.length}{" "}
              {locale === "da" ? "spørgsmål om" : "questions on"}{" "}
              {sealedQuiz.title}
            </h2>
            <p className="mx-auto max-w-md text-sm text-cream-muted">
              {locale === "da"
                ? `Sværhedsgrad: ${getDifficultyLabel(sealedQuiz.difficulty, locale)}. Ingen spørgsmål eller svar vises her — alle ser dem først, når spillet starter.`
                : `Difficulty: ${getDifficultyLabel(sealedQuiz.difficulty, locale)}. No questions or answers are shown here — everyone sees them for the first time during the game.`}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              disabled={launchingId === sealedQuiz.id}
              onClick={() => void launchLiveTvRoom(sealedQuiz)}
              className="inline-flex h-16 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-brass via-violet to-magenta px-10 text-lg font-bold text-pub-bg shadow-xl transition hover:scale-[1.02] hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-brass/50 disabled:opacity-60"
            >
              {launchingId === sealedQuiz.id ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  <span>
                    {locale === "da" ? "Åbner TV-rum…" : "Opening TV room…"}
                  </span>
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                  <span>
                    {locale === "da"
                      ? "Start live med QR-kode"
                      : "Start live with QR code"}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-16 items-center justify-center gap-2 rounded-2xl bg-cream/10 px-6 text-sm font-bold text-cream transition hover:bg-cream/18 focus:outline-none focus:ring-2 focus:ring-cream/40"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{locale === "da" ? "Lav en ny" : "Create another"}</span>
            </button>
          </div>

          {error ? (
            <p className="rounded-2xl bg-magenta/15 px-4 py-3 text-xs font-medium text-magenta-soft ring-1 ring-magenta/35">
              {error}
            </p>
          ) : null}
        </section>
      ) : (
        <section className="space-y-6 rounded-[2rem] bg-pub-panel/90 p-6 shadow-2xl ring-1 ring-brass/25 sm:p-8">
          {/* Step 1: Topic */}
          <div>
            <label
              htmlFor="blind-quiz-topic"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-brass-soft"
            >
              {locale === "da" ? "1. Hvad handler quizzen om?" : "1. Quiz topic"}
            </label>
            <input
              id="blind-quiz-topic"
              type="text"
              maxLength={120}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !generating) {
                  void handleGenerateAndSeal();
                }
              }}
              placeholder={
                locale === "da"
                  ? "Fx: Fodbold, Biologi, 90'er-musik…"
                  : "e.g. Football, Biology, 90s Music…"
              }
              className="h-14 w-full rounded-2xl bg-pub-bg/85 px-5 text-lg text-cream ring-1 ring-cream/15 placeholder:text-cream-muted/45 focus:outline-none focus:ring-2 focus:ring-brass"
            />
          </div>

          {/* Step 2: Count */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-brass-soft">
              {locale === "da" ? "2. Antal spørgsmål" : "2. Number of questions"}
            </p>
            <div className="grid grid-cols-4 gap-2.5">
              {QUESTION_COUNTS.map((count) => {
                const active = questionCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={`h-14 rounded-2xl text-lg font-bold tabular-nums transition focus:outline-none focus:ring-2 focus:ring-brass ${
                      active
                        ? "bg-brass text-pub-bg shadow-lg"
                        : "bg-pub-bg/75 text-cream-muted ring-1 ring-cream/12 hover:text-cream"
                    }`}
                  >
                    {count}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Difficulty + live Biology example */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-brass-soft">
              {locale === "da" ? "3. Sværhedsgrad" : "3. Difficulty"}
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {DIFFICULTY_OPTIONS.map((opt) => {
                const active = difficulty === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDifficulty(opt.id)}
                    className={`h-12 rounded-2xl text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-magenta ${
                      active
                        ? "bg-magenta text-cream shadow-lg"
                        : "bg-pub-bg/75 text-cream-muted ring-1 ring-cream/12 hover:text-cream"
                    }`}
                  >
                    {opt.label[locale]}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-2xl bg-pub-bg/55 px-4 py-3 ring-1 ring-cream/8">
              <p className="text-[10px] font-bold uppercase tracking-wider text-brass-soft">
                {locale === "da"
                  ? `Eksempel (Biologi · ${activeDifficulty.label.da})`
                  : `Example (Biology · ${activeDifficulty.label.en})`}
              </p>
              <p className="mt-1 text-sm font-medium text-cream">
                {activeDifficulty.example[locale].q}
              </p>
              <p className="mt-0.5 text-xs text-emerald-300/90">
                {locale === "da" ? "Svar:" : "Answer:"}{" "}
                {activeDifficulty.example[locale].a}
              </p>
            </div>
          </div>

          {error ? (
            <p className="rounded-2xl bg-magenta/15 px-4 py-3 text-sm font-medium text-magenta-soft ring-1 ring-magenta/35">
              {error}
            </p>
          ) : null}

          {/* Big primary action */}
          <button
            type="button"
            disabled={generating}
            onClick={() => void handleGenerateAndSeal()}
            className="inline-flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-brass via-violet to-magenta px-8 text-lg font-bold text-pub-bg shadow-xl transition hover:scale-[1.01] hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-brass/50 disabled:opacity-60"
          >
            {generating ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                <span>
                  {locale === "da"
                    ? `Forsegler ${questionCount} spørgsmål…`
                    : `Sealing ${questionCount} questions…`}
                </span>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>
                  {locale === "da" ? "Lav quiz & forsegl" : "Create & seal quiz"}
                </span>
              </>
            )}
          </button>

          <p className="text-center text-xs text-cream-muted/80">
            {locale === "da"
              ? "Ingen spørgsmål afsløres før spillet — alle kan være med."
              : "No questions are revealed before play — everyone can join in."}
          </p>
        </section>
      )}

      {/* Sealed quizzes stored in this browser (titles only, never answers) */}
      {savedQuizzes.length > 0 ? (
        <section className="space-y-3">
          <h2 className="px-1 text-xs font-bold uppercase tracking-wider text-cream-muted">
            {locale === "da"
              ? "Dine forseglede quizzer (kun i denne browser)"
              : "Your sealed quizzes (this browser only)"}
          </h2>

          <div className="space-y-2.5">
            {savedQuizzes.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-pub-panel/75 px-5 py-4 ring-1 ring-cream/10"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-300 ring-1 ring-emerald-300/25">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg font-semibold text-cream">
                      {item.title}
                    </p>
                    <p className="text-xs text-cream-muted">
                      {item.questions.length}{" "}
                      {locale === "da" ? "forseglede spm." : "sealed Qs"} ·{" "}
                      {getDifficultyLabel(item.difficulty, locale)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={launchingId === item.id}
                    onClick={() => void launchLiveTvRoom(item)}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-brass px-5 text-sm font-bold text-pub-bg transition hover:brightness-105 disabled:opacity-60"
                  >
                    {launchingId === item.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    )}
                    <span>{locale === "da" ? "Spil live" : "Play live"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSaved(item.id)}
                    aria-label={locale === "da" ? "Slet quiz" : "Delete quiz"}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/8 text-cream-muted transition hover:bg-magenta/20 hover:text-magenta-soft"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Locked Pro teaser (profiles + custom editor + own questions) */}
      <section className="rounded-[2rem] bg-pub-bg/55 p-6 ring-1 ring-cream/10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-cream/8 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream-muted">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Pro</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-cream">
              {locale === "da"
                ? "Vil du selv redigere & tilføje spørgsmål?"
                : "Want to edit & add your own questions?"}
            </h2>
            <ul className="space-y-1.5 pt-1 text-sm text-cream-muted">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brass-soft" aria-hidden="true" />
                <span>
                  {locale === "da"
                    ? "Tilføj egne spørgsmål og styr rækkefølgen"
                    : "Add your own questions and control their order"}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brass-soft" aria-hidden="true" />
                <span>
                  {locale === "da"
                    ? "Se, ret og udskift AI-spørgsmål før spillet"
                    : "Review, edit, and swap AI questions before play"}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brass-soft" aria-hidden="true" />
                <span>
                  {locale === "da"
                    ? "Egen brugerprofil med gemte quizzer på tværs af enheder"
                    : "Personal profile with saved quizzes across devices"}
                </span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setShowProNotice((prev) => !prev)}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-cream/10 px-5 text-xs font-bold text-cream-muted ring-1 ring-cream/15 transition hover:bg-cream/16 hover:text-cream"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "da" ? "Kommer snart" : "Coming soon"}
            </span>
          </button>
        </div>

        {showProNotice ? (
          <p className="mt-4 rounded-xl bg-brass/10 px-4 py-2.5 text-xs text-brass-soft ring-1 ring-brass/25">
            {locale === "da"
              ? "Pro med brugerprofiler, fuld editor og egne spørgsmål er på vej. Den blinde AI-quiz ovenfor er helt gratis imens!"
              : "Pro with user profiles, full editor, and custom questions is coming soon. The blind AI quiz above is completely free in the meantime!"}
          </p>
        ) : null}
      </section>
    </div>
  );
}
