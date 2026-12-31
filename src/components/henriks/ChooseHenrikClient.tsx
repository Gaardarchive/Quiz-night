"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Lock, Sparkles, Volume2 } from "lucide-react";
import { HenrikArtwork } from "@/components/henrik/HenrikArtwork";
import { isHenrikUnlocked, useHenrik } from "@/components/henrik/HenrikProvider";
import { useQuizmaster } from "@/components/quizmaster";
import { buildVoiceClipKey } from "@/lib/voice";
import { playSoundCheckChime } from "@/lib/audio";
import type { HenrikId } from "@/types/henrik";
import type { Locale, QuizmasterMood } from "@/types/quizmaster";

interface ChooseHenrikClientProps {
  locale: Locale;
}

export function ChooseHenrikClient({ locale }: ChooseHenrikClientProps) {
  const { henrik: activeHenrik, henrikId, allHenriks, selectHenrik } = useHenrik();
  const { speakText, stopSpeech, isMuted, volume } = useQuizmaster();

  const [previewId, setPreviewId] = useState<HenrikId>(henrikId);
  const [previewMood, setPreviewMood] = useState<QuizmasterMood>("welcoming");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speakTimerRef = useRef<number | null>(null);

  const clearSpeakTimer = () => {
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearSpeakTimer();
  }, []);

  const pulseSpeaking = (durationMs = 1700) => {
    clearSpeakTimer();
    setIsSpeaking(true);
    speakTimerRef.current = window.setTimeout(() => {
      setIsSpeaking(false);
      speakTimerRef.current = null;
    }, durationMs);
  };

  const previewHenrik =
    allHenriks.find((item) => item.id === previewId) ?? activeHenrik;
  const isSelected = previewHenrik.id === henrikId;

  const handleAuditionSelect = (id: HenrikId) => {
    if (!isHenrikUnlocked(id)) return;
    stopSpeech();
    setPreviewId(id);
    setPreviewMood("welcoming");
    pulseSpeaking(1200);
  };

  const handleHearSample = () => {
    stopSpeech();
    playSoundCheckChime(previewHenrik.audioProfile);
    setPreviewMood("welcoming");
    if (!isMuted && volume > 0) {
      const clipKey = buildVoiceClipKey(
        previewHenrik.id,
        locale,
        "host",
        "auditionLine",
      );
      speakText(previewHenrik.dialogue.auditionLine[locale], "welcoming", {
        updateCaption: false,
        clipKey,
      });
    }
    pulseSpeaking(1800);
  };

  const handleChooseHenrik = (id: HenrikId) => {
    if (!isHenrikUnlocked(id)) return;
    setPreviewId(id);
    selectHenrik(id);
    const chosen = allHenriks.find((item) => item.id === id);
    if (chosen) {
      playSoundCheckChime(chosen.audioProfile);
      if (!isMuted && volume > 0) {
        speakText(chosen.dialogue.greeting[locale], "impressed", {
          updateCaption: false,
          clipKey: buildVoiceClipKey(chosen.id, locale, "host", "greeting"),
        });
      }
    }
    setPreviewMood("impressed");
    pulseSpeaking(1500);
  };

  return (
    <div className="space-y-10">
      {/* Page Title */}
      <header className="text-center">
        <h1 className="font-display text-5xl font-semibold tracking-tight text-cream sm:text-6xl">
          {locale === "da" ? "Vælg Din Henrik" : "Choose Your Henrik"}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-lg text-cream-muted">
          {locale === "da"
            ? "Vælg hvem der skal styre aftenen og sætte stemningen."
            : "Pick who runs the night and sets the mood."}
        </p>
      </header>

      {/* Focused Spotlight */}
      <section
        className="overflow-hidden rounded-[2.5rem] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.45)] ring-1 ring-cream/15 transition-all duration-500 sm:p-8 lg:p-10"
        style={{
          background: `linear-gradient(135deg, ${previewHenrik.themeTokens.panel} 0%, ${previewHenrik.themeTokens.bg} 100%)`,
        }}
      >
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <HenrikArtwork
              henrik={previewHenrik}
              mood={previewMood}
              isSpeaking={isSpeaking}
              placement="stage"
              label={previewHenrik.name[locale]}
            />
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
              {previewHenrik.name[locale]}
            </h2>
            <p className="mt-2.5 text-xl font-medium text-cream/90">
              {previewHenrik.tagline[locale]}
            </p>

            <blockquote
              className="mt-6 rounded-3xl p-5 font-display text-xl leading-snug text-cream ring-1 ring-cream/10 sm:text-2xl"
              style={{ backgroundColor: `${previewHenrik.themeTokens.bg}99` }}
            >
              &ldquo;{previewHenrik.dialogue.auditionLine[locale]}&rdquo;
            </blockquote>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleChooseHenrik(previewHenrik.id)}
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-bold shadow-xl transition hover:scale-[1.02] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
                style={{
                  background: `linear-gradient(90deg, ${previewHenrik.themeTokens.gold}, ${previewHenrik.themeTokens.accent})`,
                  color: previewHenrik.themeTokens.bg,
                }}
              >
                {isSelected ? (
                  <>
                    <Check className="h-5 w-5" aria-hidden="true" />
                    <span>{locale === "da" ? "Valgt" : "Selected"}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                    <span>
                      {locale === "da"
                        ? `Vælg ${previewHenrik.shortName.da}`
                        : `Choose ${previewHenrik.shortName.en}`}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleHearSample}
                className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-6 py-4 text-sm font-semibold text-cream ring-1 ring-cream/12 transition hover:bg-cream/18"
              >
                <Volume2 className="h-4 w-4 text-brass-soft" aria-hidden="true" />
                <span>{locale === "da" ? "Hør stemme" : "Hear sample"}</span>
              </button>

              <Link
                href={`/${locale}/quizzes`}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-cream-muted transition hover:text-cream"
              >
                <span>{locale === "da" ? "Til quizzer" : "Browse quizzes"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Cast Strip */}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {allHenriks.map((item) => {
          const unlocked = isHenrikUnlocked(item.id);
          const active = item.id === henrikId;
          const previewing = item.id === previewId;

          return (
            <div
              key={item.id}
              aria-disabled={!unlocked}
              onClick={unlocked ? () => handleAuditionSelect(item.id) : undefined}
              onKeyDown={
                unlocked
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleAuditionSelect(item.id);
                      }
                    }
                  : undefined
              }
              role={unlocked ? "button" : undefined}
              tabIndex={unlocked ? 0 : undefined}
              className={`group flex flex-col overflow-hidden rounded-[2rem] p-4 text-left transition duration-300 ${
                !unlocked
                  ? "cursor-not-allowed opacity-70 ring-1 ring-cream/10"
                  : previewing
                    ? "cursor-pointer ring-2 ring-cream shadow-[0_24px_55px_rgba(0,0,0,0.5)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
                    : "cursor-pointer ring-1 ring-cream/12 hover:-translate-y-1 hover:ring-cream/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
              }`}
              style={{
                background: `linear-gradient(180deg, ${item.themeTokens.panel} 0%, ${item.themeTokens.bg} 100%)`,
              }}
            >
              <div className="relative">
                <div className={unlocked ? "" : "grayscale-[45%]"}>
                  <HenrikArtwork
                    henrik={item}
                    mood={active ? "impressed" : "welcoming"}
                    placement="compact"
                    label={item.name[locale]}
                  />
                </div>
                {active ? (
                  <span
                    className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-md"
                    style={{
                      backgroundColor: item.themeTokens.gold,
                      color: item.themeTokens.bg,
                    }}
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                    {locale === "da" ? "Aktiv" : "Active"}
                  </span>
                ) : !unlocked ? (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-pub-bg/85 px-2.5 py-1 text-[11px] font-semibold text-cream-muted shadow-md ring-1 ring-cream/15 backdrop-blur-sm">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    {locale === "da" ? "Kommer snart" : "Soon"}
                  </span>
                ) : null}
              </div>

              <div className="mt-3.5 flex flex-1 flex-col justify-between gap-3 px-1">
                <h3 className="font-display text-base font-semibold leading-snug text-cream">
                  {item.name[locale]}
                </h3>

                {unlocked ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChooseHenrik(item.id);
                    }}
                    className="w-full rounded-full px-3.5 py-1.5 text-xs font-bold transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                    style={
                      active
                        ? {
                            backgroundColor: "rgba(255,255,255,0.12)",
                            color: item.themeTokens.cream,
                          }
                        : {
                            backgroundColor: item.themeTokens.accent,
                            color: item.themeTokens.bg,
                          }
                    }
                  >
                    {active
                      ? locale === "da"
                        ? "Valgt"
                        : "Active"
                      : locale === "da"
                        ? "Vælg"
                        : "Pick"}
                  </button>
                ) : (
                  <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-cream/8 px-3 py-1.5 text-[11px] font-semibold text-cream-muted">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>{locale === "da" ? "Låst" : "Locked"}</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
