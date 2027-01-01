"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Smartphone } from "lucide-react";
import { fetchRoom, joinRoomAsPlayer } from "@/lib/rooms";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { Locale } from "@/types/quizmaster";

interface JoinRoomClientProps {
  locale: Locale;
  initialCode?: string;
}

export function JoinRoomClient({
  locale,
  initialCode = "",
}: JoinRoomClientProps) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode.replace(/\D/g, "").slice(0, 6));
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const configured = isSupabaseConfigured();

  const handleJoin = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const cleanCode = code.trim();
    const cleanName = name.trim();

    if (cleanCode.length < 4) {
      setError(
        locale === "da"
          ? "Indtast den 4-cifrede rumkode fra TV'et."
          : "Enter the 4-digit room code from the TV.",
      );
      return;
    }

    if (!cleanName) {
      setError(
        locale === "da"
          ? "Indtast dit navn eller holdnavn."
          : "Enter your name or team name.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const room = await fetchRoom(cleanCode);
      if (!room) {
        setError(
          locale === "da"
            ? "Vi fandt ikke et rum med den kode."
            : "We couldn't find a room with that code.",
        );
        setSubmitting(false);
        return;
      }

      await joinRoomAsPlayer(cleanCode, cleanName);
      router.push(`/${locale}/room/${cleanCode}/play`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : locale === "da"
            ? "Noget gik galt — prøv igen."
            : "Something went wrong — please try again.",
      );
      setSubmitting(false);
    }
  };

  if (!configured) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-pub-panel/85 p-7 text-center ring-1 ring-cream/12">
        <p className="font-display text-2xl font-semibold text-cream">
          {locale === "da"
            ? "Live-spil er næsten klar"
            : "Live play is almost ready"}
        </p>
        <p className="mt-2 text-sm text-cream-muted">
          {locale === "da"
            ? "Tilføj NEXT_PUBLIC_SUPABASE_URL og NEXT_PUBLIC_SUPABASE_ANON_KEY i .env.local for at aktivere live-rum."
            : "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local to enable live rooms."}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-[2.25rem] bg-pub-panel/90 p-7 shadow-[0_28px_80px_rgba(0,0,0,0.45)] ring-1 ring-cream/15 sm:p-9">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brass/18 text-brass">
          <Smartphone className="h-6 w-6" aria-hidden="true" />
        </div>

        <h1 className="mt-4 text-center font-display text-3xl font-semibold text-cream sm:text-4xl">
          {locale === "da" ? "Vær med i quizzen" : "Join the Quiz"}
        </h1>
        <p className="mt-1.5 text-center text-sm text-cream-muted">
          {locale === "da"
            ? "Ingen login — tast bare koden og dit navn."
            : "No login — just enter the code and your name."}
        </p>

        <form onSubmit={handleJoin} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="join-room-code"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brass-soft"
            >
              {locale === "da" ? "Rumkode" : "Room Code"}
            </label>
            <input
              id="join-room-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="4821"
              className="h-14 w-full rounded-2xl bg-pub-bg/85 px-4 text-center font-display text-3xl font-bold tracking-[0.28em] text-cream ring-1 ring-cream/15 placeholder:text-cream-muted/35 focus:outline-none focus:ring-2 focus:ring-brass"
            />
          </div>

          <div>
            <label
              htmlFor="join-player-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brass-soft"
            >
              {locale === "da" ? "Dit navn / holdnavn" : "Your Name / Team"}
            </label>
            <input
              id="join-player-name"
              type="text"
              maxLength={32}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={locale === "da" ? "Fx Hold Sofie" : "e.g. Team Alex"}
              className="h-13 w-full rounded-2xl bg-pub-bg/85 px-4 text-base font-medium text-cream ring-1 ring-cream/15 placeholder:text-cream-muted/40 focus:outline-none focus:ring-2 focus:ring-brass"
            />
          </div>

          {error ? (
            <p className="rounded-xl bg-magenta/20 px-4 py-2.5 text-center text-sm font-medium text-magenta-soft ring-1 ring-magenta/40">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brass via-violet to-magenta px-6 py-4 text-base font-bold text-pub-bg shadow-xl transition hover:scale-[1.01] hover:brightness-105 disabled:opacity-50"
          >
            <span>
              {submitting
                ? locale === "da"
                  ? "Tilslutter…"
                  : "Joining…"
                : locale === "da"
                  ? "Hop ind!"
                  : "Join Game!"}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
