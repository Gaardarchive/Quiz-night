"use client";

import { useCallback, useEffect, useState } from "react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { fetchRoom, fetchRoomAnswers, fetchRoomPlayers } from "./service";
import type { RoomAnswerRow, RoomPlayerRow, RoomRow } from "./types";

interface UseRoomRealtimeResult {
  configured: boolean;
  loading: boolean;
  error: string | null;
  room: RoomRow | null;
  players: RoomPlayerRow[];
  answers: RoomAnswerRow[];
  refresh: () => Promise<void>;
}

/**
 * Subscribes to live room state, players, and answers in Supabase Realtime.
 * Shared across the TV stage, player phone screen, and host phone remote.
 */
export function useRoomRealtime(code: string): UseRoomRealtimeResult {
  const configured = isSupabaseConfigured();
  const [loading, setLoading] = useState(configured);
  const [error, setError] = useState<string | null>(null);
  const [room, setRoom] = useState<RoomRow | null>(null);
  const [players, setPlayers] = useState<RoomPlayerRow[]>([]);
  const [answers, setAnswers] = useState<RoomAnswerRow[]>([]);

  const refresh = useCallback(async () => {
    if (!configured) return;
    try {
      const [r, p, a] = await Promise.all([
        fetchRoom(code),
        fetchRoomPlayers(code),
        fetchRoomAnswers(code),
      ]);
      setRoom(r);
      setPlayers(p);
      setAnswers(a);
      setError(r ? null : "NOT_FOUND");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load room.");
    } finally {
      setLoading(false);
    }
  }, [code, configured]);

  useEffect(() => {
    if (!configured) return undefined;

    let cancelled = false;
    void (async () => {
      if (!cancelled) await refresh();
    })();

    const supabase = getSupabaseClient();
    const channel = supabase
      .channel(`room-live-${code}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "rooms",
          filter: `code=eq.${code}`,
        },
        (payload) => {
          if (payload.eventType === "DELETE") {
            setRoom(null);
          } else {
            const incoming = payload.new as RoomRow;
            setRoom((prev) => {
              if (!prev) return incoming;
              const sameQuiz =
                prev.code === incoming.code &&
                prev.quiz_slug === incoming.quiz_slug;
              return {
                ...prev,
                ...incoming,
                // Preserve TOASTed jsonb payloads omitted by Postgres Realtime on UPDATE.
                custom_quiz_json:
                  incoming.custom_quiz_json ??
                  (sameQuiz ? prev.custom_quiz_json ?? null : null),
              };
            });
          }
        },
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "room_players",
          filter: `room_code=eq.${code}`,
        },
        () => {
          void fetchRoomPlayers(code).then((p) => {
            if (!cancelled) setPlayers(p);
          });
        },
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "room_answers",
          filter: `room_code=eq.${code}`,
        },
        () => {
          void fetchRoomAnswers(code).then((a) => {
            if (!cancelled) setAnswers(a);
          });
        },
      )
      .subscribe();

    return () => {
      cancelled = true;
      void supabase.removeChannel(channel);
    };
  }, [code, configured, refresh]);

  return { configured, loading, error, room, players, answers, refresh };
}
