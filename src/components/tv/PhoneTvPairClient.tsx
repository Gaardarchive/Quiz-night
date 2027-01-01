"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Loader2,
  Play,
  ShieldCheck,
  Sparkles,
  Tv,
} from "lucide-react";
import {
  customQuizToPlayable,
  type CustomQuestionDraft,
  type CustomQuizDifficulty,
  type CustomQuizRecord,
} from "@/lib/customQuizzes";
import { createRoom } from "@/lib/rooms";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { PlayableQuiz } from "@/types/quiz";
import type { Locale } from "@/types/quizmaster";

interface ReadyQuizSummary {
  slug: string;
  title: string;
  questionCount: number;
}

interface PhoneTvPairClientProps {
  pairCode: string;
  locale: Locale;
  readyQuizzes: ReadyQuizSummary[];
}

const QUESTION_COUNTS = [5, 10, 15, 20] as const;

const DIFFICULTIES: Array<{ id: CustomQuizDifficulty; label: { da: string; en: string } }> = [
  { id: "easy", label: { da: "Let", en: "Easy" } },
  { id: "normal", label: { da: "Normal", en: "Normal" } },
  { id: "challenging", label: { da: "Udfordrende", en: "Challenging" } },
  { id: "expert", label: { da: "Ekspert", en: "Expert" } },
];

async function sendPairEvent(
  pairCode: string,
  event: "paired" | "launch",
  payload: Record<string, unknown>,
): Promise<void> {
  const supabase = getSupabaseClient();
  const channel = supabase.channel(`tv-pair:${pairCode}`, {
    config: { broadcast: { self: false } },
  });

  try {
    await new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(
        () => reject(new Error("Pairing timeout")),
        4000,
      );
      channel.subscribe((status) => {
        if (status === "SUBSCRIBED") {
          window.clearTimeout(timer);
          resolve();
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          window.clearTimeout(timer);
          reject(new Error(`Pairing channel ${status}`));
        }
      });
    });

    await channel.send({
      type: "broadcast",
      event,
      payload,
    });
    // Small cushion so WebSocket flushes before unmount/navigation.
    await new Promise((r) => window.setTimeout(r, 180));
  } finally {
    await supabase.removeChannel(channel);
  }
}

/**
 * Mobile-first remote launcher opened when scanning the QR code on `/tv`.
 * Lets the host type the AI quiz topic on their phone keyboard and beam it
 * straight onto the TV — with zero leaked questions and zero remote typing.
 */
export function PhoneTvPairClient({
  pairCode,
  locale,
  readyQuizzes,
}: PhoneTvPairClientProps) {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [topic, setTopic] = useState("");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<CustomQuizDifficulty>("normal");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Let the TV show "Phone connected!" right away.
  useEffect(() => {
    if (!configured) return;
    void sendPairEvent(pairCode, "paired", {}).catch(() => {
      // Non-fatal cosmetic signal.
    });
  }, [configured, pairCode]);

  const launchOnTv = async (params: {
    quizSlug: string;
    customQuiz?: PlayableQuiz | null;
    label: string;
  }) => {
    const room = await createRoom({
      quizSlug: params.quizSlug,
      customQuiz: params.customQuiz ?? null,
      locale,
      henrikId: "party",
      timerSeconds: 30,
    });

    await sendPairEvent(pairCode, "launch", { roomCode: room.code });
    // Send this phone straight into the player view so the host plays fairly too!
    router.push(`/${locale}/room/${room.code}/play`);
  };

  const handleLaunchAiQuiz = async () => {
    const cleanTopic =
      topic.trim() ||
      (locale === "da" ? "Blandet almen viden" : "General knowledge");

    setError(null);
    setBusy("ai");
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
        message?: string;
      };

      if (!res.ok || !payload.questions || payload.questions.length === 0) {
        setError(
          payload.message ||
            (locale === "da"
              ? "Kunne ikke lave quizzen lige nu — prøv igen."
              : "Could not create the quiz right now — please try again."),
        );
        return;
      }

      const record: CustomQuizRecord = {
        id: `q-${Date.now()}`,
        title: cleanTopic,
        description: "",
        locale,
        timerPreset: "standard",
        readQuestionsAloud: false,
        targetQuestionCount: payload.questions.length,
        difficulty,
        questions: payload.questions,
        updatedAt: new Date().toISOString(),
      };

      const playable = customQuizToPlayable(record);
      await launchOnTv({
        quizSlug: playable.slug,
        customQuiz: playable,
        label: cleanTopic,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : locale === "da"
            ? "Noget gik galt — prøv igen."
            : "Something went wrong — please try again.",
      );
    } finally {
      setBusy(null);
    }
  };

  const handleLaunchReadyQuiz = async (quiz: ReadyQuizSummary) => {
    setError(null);
    setBusy(quiz.slug);
    try {
      await launchOnTv({ quizSlug: quiz.slug, label: quiz.title });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : locale === "da"
            ? "Kunne ikke sende quizzen til TV’et."
            : "Could not send quiz to the TV.",
      );
    } finally {
      setBusy(null);
    }
  };

  if (!configured) {
    return (
      <div className="mx-auto max-w-sm rounded-3xl bg-pub-panel/85 p-6 text-center text-sm text-cream-muted ring-1 ring-cream/12">
        {locale === "da"
          ? "Supabase er ikke konfigureret."
          : "Supabase is not configured."}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6 pb-8">
      <header className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-300/35">
          <Tv className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {locale === "da"
              ? `Forbundet til TV · ${pairCode}`
              : `Connected to TV · ${pairCode}`}
          </span>
        </span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-cream">
          {locale === "da"
            ? "Vælg aftenens quiz"
            : "Pick tonight's quiz"}
        </h1>
        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-cream-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
          <span>
            {locale === "da"
              ? "Blinde spørgsmål — så du selv kan spille med!"
              : "Blind questions — so you can play along too!"}
          </span>
        </p>
      </header>

      {/* AI Quiz launcher */}
      <section className="space-y-5 rounded-[2rem] bg-pub-panel/90 p-5 shadow-xl ring-1 ring-brass/30">
        <div>
          <label
            htmlFor="pair-topic"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-brass-soft"
          >
            {locale === "da" ? "Emne" : "Topic"}
          </label>
          <input
            id="pair-topic"
            type="text"
            maxLength={120}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={
              locale === "da"
                ? "Fx: Fodbold, Biologi, 90'er-musik…"
                : "e.g. Football, Biology, 90s Music…"
            }
            className="h-13 w-full rounded-2xl bg-pub-bg/85 px-4 text-base text-cream ring-1 ring-cream/15 placeholder:text-cream-muted/45 focus:outline-none focus:ring-2 focus:ring-brass"
          />
        </div>

        <div className="grid grid-cols-4 gap-2">
          {QUESTION_COUNTS.map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setQuestionCount(count)}
              className={`h-11 rounded-xl text-base font-bold tabular-nums transition ${
                questionCount === count
                  ? "bg-brass text-pub-bg"
                  : "bg-pub-bg/70 text-cream-muted ring-1 ring-cream/12"
              }`}
            >
              {count}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {DIFFICULTIES.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDifficulty(opt.id)}
              className={`h-10 rounded-xl text-xs font-bold transition ${
                difficulty === opt.id
                  ? "bg-magenta text-cream"
                  : "bg-pub-bg/70 text-cream-muted ring-1 ring-cream/12"
              }`}
            >
              {opt.label[locale]}
            </button>
          ))}
        </div>

        {error ? (
          <p className="rounded-xl bg-magenta/15 px-3.5 py-2.5 text-xs font-medium text-magenta-soft ring-1 ring-magenta/35">
            {error}
          </p>
        ) : null}

        <button
          type="button"
          disabled={busy !== null}
          onClick={() => void handleLaunchAiQuiz()}
          className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-brass via-violet to-magenta px-6 text-base font-bold text-pub-bg shadow-xl transition active:scale-[0.98] disabled:opacity-60"
        >
          {busy === "ai" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>
                {locale === "da" ? "Sender til TV…" : "Sending to TV…"}
              </span>
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span>
                {locale === "da"
                  ? "Lav & send til TV"
                  : "Create & send to TV"}
              </span>
            </>
          )}
        </button>
      </section>

      {/* Ready-made quizzes */}
      {readyQuizzes.length > 0 ? (
        <section className="space-y-2.5">
          <p className="px-1 text-xs font-bold uppercase tracking-wider text-cream-muted">
            {locale === "da"
              ? "Eller send en færdig quiz"
              : "Or send a ready-made quiz"}
          </p>
          {readyQuizzes.map((quiz) => (
            <button
              key={quiz.slug}
              type="button"
              disabled={busy !== null}
              onClick={() => void handleLaunchReadyQuiz(quiz)}
              className="flex w-full items-center justify-between gap-3 rounded-2xl bg-pub-panel/75 px-4 py-3.5 text-left ring-1 ring-cream/10 transition hover:bg-pub-panel disabled:opacity-50"
            >
              <div>
                <p className="font-display text-lg font-semibold text-cream">
                  {quiz.title}
                </p>
                <p className="text-xs text-cream-muted">
                  {quiz.questionCount}{" "}
                  {locale === "da" ? "spørgsmål" : "questions"}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brass text-pub-bg">
                {busy === quiz.slug ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Play className="h-4 w-4 fill-current" />
                )}
              </span>
            </button>
          ))}
        </section>
      ) : null}
    </div>
  );
}
