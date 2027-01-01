"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Bookmark, RefreshCw, Smartphone, Tv } from "lucide-react";
import { HenrikArtwork } from "@/components/henrik/HenrikArtwork";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { Locale } from "@/types/quizmaster";

interface TvPairingClientProps {
  locale: Locale;
}

function makePairCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

/**
 * YouTube/Netflix-style TV pairing screen (`/tv`).
 * Displays a single giant QR code and 4-digit pairing code — no remote typing needed.
 * As soon as the host selects a quiz on their phone, the TV launches straight into it.
 */
export function TvPairingClient({ locale }: TvPairingClientProps) {
  const router = useRouter();
  const { henrik } = useHenrik();
  const configured = isSupabaseConfigured();

  const [pairCode, setPairCode] = useState<string>("");
  const [pairUrl, setPairUrl] = useState<string>("");
  const [connected, setConnected] = useState(false);
  const [launchingRoom, setLaunchingRoom] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const code = makePairCode();
      setPairCode(code);
      setPairUrl(`${window.location.origin}/${locale}/tv/pair/${code}`);
    }, 0);
    return () => window.clearTimeout(id);
  }, [locale]);

  useEffect(() => {
    if (!configured || !pairCode) return undefined;

    const supabase = getSupabaseClient();
    const channel = supabase.channel(`tv-pair:${pairCode}`, {
      config: { broadcast: { self: false } },
    });

    channel
      .on("broadcast", { event: "paired" }, () => {
        setConnected(true);
      })
      .on("broadcast", { event: "launch" }, (payload) => {
        const roomCode =
          typeof payload?.payload?.roomCode === "string"
            ? payload.payload.roomCode
            : null;
        if (!roomCode) return;
        setLaunchingRoom(roomCode);
        router.push(`/${locale}/room/${roomCode}/tv`);
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [configured, locale, pairCode, router]);

  const regenerateCode = () => {
    const next = makePairCode();
    setConnected(false);
    setPairCode(next);
    setPairUrl(`${window.location.origin}/${locale}/tv/pair/${next}`);
  };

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

  return (
    <div className="flex min-h-[calc(100vh-140px)] flex-col items-center justify-center py-4">
      <section className="grid w-full max-w-4xl items-center gap-8 rounded-[2.25rem] bg-gradient-to-br from-pub-panel/95 via-pub-surface/80 to-pub-bg/95 p-7 shadow-2xl ring-1 ring-brass/30 md:grid-cols-12 md:p-10">
        {/* Left: QR + Pairing Code */}
        <div className="flex flex-col items-center text-center md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-brass/18 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brass-soft ring-1 ring-brass/30">
            <Tv className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "da" ? "Par dit TV" : "Pair your TV"}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold text-cream sm:text-4xl">
            {launchingRoom
              ? locale === "da"
                ? `Starter rum ${launchingRoom}…`
                : `Starting room ${launchingRoom}…`
              : connected
                ? locale === "da"
                  ? "Telefon forbundet! Vælg quiz på mobilen…"
                  : "Phone connected! Pick a quiz on your phone…"
                : locale === "da"
                  ? "Scan med mobilen for at vælge quiz"
                  : "Scan with your phone to pick a quiz"}
          </h1>

          <div className="mt-6 rounded-3xl bg-white p-4 shadow-2xl">
            {pairUrl ? (
              <QRCodeSVG value={pairUrl} size={208} />
            ) : (
              <div className="h-[208px] w-[208px]" />
            )}
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream-muted">
            {locale === "da" ? "Parringskode" : "Pairing code"}
          </p>
          <p className="mt-1 font-display text-5xl font-bold tracking-[0.22em] text-brass tabular-nums">
            {pairCode || "••••"}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pub-bg/70 px-3.5 py-1.5 text-xs text-cream-muted ring-1 ring-cream/10">
              <Bookmark className="h-3.5 w-3.5 text-brass-soft" aria-hidden="true" />
              <span>
                {locale === "da"
                  ? "Bookmark /tv på TV’et — aldrig mere tastning!"
                  : "Bookmark /tv on your TV — never type again!"}
              </span>
            </span>

            <button
              type="button"
              onClick={regenerateCode}
              className="inline-flex items-center gap-1.5 rounded-full bg-cream/8 px-3 py-1.5 text-xs font-semibold text-cream-muted hover:bg-cream/15 hover:text-cream"
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              <span>{locale === "da" ? "Ny kode" : "New code"}</span>
            </button>
          </div>
        </div>

        {/* Right: Party-Henrik */}
        <div className="flex flex-col items-center text-center md:col-span-5">
          <div className="w-full max-w-[220px]">
            <HenrikArtwork
              henrik={henrik}
              mood={connected ? "impressed" : "welcoming"}
              isSpeaking={false}
              placement="compact"
              label={henrik.name[locale]}
            />
          </div>
          <p className="mt-3 font-display text-xl font-semibold text-cream">
            {henrik.name[locale]}
          </p>
          <p className="mt-1.5 flex items-center justify-center gap-1.5 text-sm text-cream-muted">
            <Smartphone className="h-4 w-4 text-brass-soft" aria-hidden="true" />
            <span>
              {locale === "da"
                ? "Skriv emnet på din telefon — jeg klarer TV’et."
                : "Type the topic on your phone — I handle the TV."}
            </span>
          </p>
          <Link
            href={`/${locale}/create`}
            className="mt-5 text-xs font-semibold text-brass-soft/80 underline underline-offset-4 hover:text-brass"
          >
            {locale === "da"
              ? "Eller vælg direkte på denne skærm"
              : "Or pick directly on this screen"}
          </Link>
        </div>
      </section>
    </div>
  );
}
