"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { useHenrik } from "@/components/henrik/HenrikProvider";
import { playSoundCheckChime } from "@/lib/audio";
import {
  buildVoiceClipKey,
  getVoiceProvider,
  type AudioSourceKind,
  type VoiceAvailability,
} from "@/lib/voice";
import type { HenrikDialogueLibrary } from "@/types/henrik";
import type {
  Locale,
  QuizmasterAnimationState,
  QuizmasterCue,
  QuizmasterMood,
} from "@/types/quizmaster";

export type SemanticDialogueKey = Exclude<
  keyof HenrikDialogueLibrary,
  "moodLabels"
>;

interface SpeakCueOptions {
  mood?: QuizmasterMood;
  /** Play audio if unmuted. */
  autoSpeak?: boolean;
  /** Optional custom spoken text (e.g. reading a question without quotes/extra markup). */
  spokenText?: string;
  /** Optional manifest clip key for pre-generated audio playback. */
  clipKey?: string;
}

interface QuizmasterContextValue {
  locale: Locale;
  currentCue: QuizmasterCue;
  activeDialogueKey: SemanticDialogueKey | null;
  animation: QuizmasterAnimationState;
  captionsVisible: boolean;
  isMuted: boolean;
  volume: number;
  voiceAvailability: VoiceAvailability;
  activeAudioSource: AudioSourceKind;
  lastSpokenFailed: boolean;
  setCue: (cue: QuizmasterCue, options?: SpeakCueOptions) => void;
  setDialogueCue: (
    key: SemanticDialogueKey,
    mood: QuizmasterMood,
    options?: SpeakCueOptions,
  ) => void;
  speakText: (
    text: string,
    mood?: QuizmasterMood,
    options?: { updateCaption?: boolean; clipKey?: string },
  ) => void;
  stopSpeech: () => void;
  setMood: (mood: QuizmasterMood) => void;
  previewExpression: (mood: QuizmasterMood) => void;
  replayCue: () => void;
  toggleCaptions: () => void;
  setCaptionsVisible: (visible: boolean) => void;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
}

const QuizmasterContext = createContext<QuizmasterContextValue | null>(null);

interface QuizmasterProviderProps {
  locale: Locale;
  children: ReactNode;
}

export function QuizmasterProvider({
  locale,
  children,
}: QuizmasterProviderProps) {
  const pathname = usePathname();
  const { henrik } = useHenrik();

  const [customCue, setCustomCue] = useState<QuizmasterCue | null>(null);
  const [activeDialogueKey, setActiveDialogueKey] =
    useState<SemanticDialogueKey | null>("greeting");
  const [mood, setMoodState] = useState<QuizmasterMood>("welcoming");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [reactionNonce, setReactionNonce] = useState(0);
  const [captionsVisible, setCaptionsVisible] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.9);
  const [lastSpokenFailed, setLastSpokenFailed] = useState(false);
  const [activeAudioSource, setActiveAudioSource] =
    useState<AudioSourceKind>("none");
  const [voiceAvailability, setVoiceAvailability] = useState<VoiceAvailability>({
    supported: true,
    hasLocaleVoice: false,
    prerecordedReady: false,
    prerecordedClipCount: 0,
  });

  const fallbackTimerRef = useRef<number | null>(null);
  const previousPathRef = useRef<string | null>(null);
  const lastClipKeyRef = useRef<string | undefined>(undefined);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    clearFallbackTimer();
    getVoiceProvider().stop();
    setIsSpeaking(false);
    setActiveAudioSource("none");
  }, [clearFallbackTimer]);

  // Load `/audio/manifest.json` and discover available browser voices for the active locale.
  useEffect(() => {
    if (typeof window === "undefined") return;
    let active = true;
    const provider = getVoiceProvider();

    const updateAvailability = () => {
      if (active) {
        setVoiceAvailability(provider.checkAvailability(locale));
      }
    };

    updateAvailability();
    provider.warmUp().then(updateAvailability);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.addEventListener("voiceschanged", updateAvailability);
      return () => {
        active = false;
        window.speechSynthesis.removeEventListener(
          "voiceschanged",
          updateAvailability,
        );
      };
    }
    return () => {
      active = false;
    };
  }, [locale]);

  // Stop any ongoing speech when navigating between routes or unmounting.
  useEffect(() => {
    if (previousPathRef.current !== null && previousPathRef.current !== pathname) {
      stopSpeech();
    }
    previousPathRef.current = pathname;
  }, [pathname, stopSpeech]);

  useEffect(() => {
    return () => {
      clearFallbackTimer();
      getVoiceProvider().stop();
    };
  }, [clearFallbackTimer]);

  const pulseSpeakingFallback = useCallback(
    (durationMs = 2000) => {
      clearFallbackTimer();
      setIsSpeaking(true);
      fallbackTimerRef.current = window.setTimeout(() => {
        setIsSpeaking(false);
        fallbackTimerRef.current = null;
      }, durationMs);
    },
    [clearFallbackTimer],
  );

  const runSpeech = useCallback(
    (text: string, targetMood?: QuizmasterMood, clipKey?: string) => {
      clearFallbackTimer();
      setLastSpokenFailed(false);
      lastClipKeyRef.current = clipKey;

      if (targetMood) {
        setMoodState(targetMood);
      }

      if (isMuted || volume <= 0) {
        getVoiceProvider().stop();
        setIsSpeaking(false);
        setActiveAudioSource("none");
        return;
      }

      const started = getVoiceProvider().speak({
        text,
        locale,
        volume,
        clipKey,
        voiceConfig: henrik.voiceConfig,
        onStart: (source) => {
          setIsSpeaking(true);
          setActiveAudioSource(source);
          setLastSpokenFailed(false);
        },
        onEnd: () => {
          setIsSpeaking(false);
          setActiveAudioSource("none");
        },
        onError: () => {
          setIsSpeaking(false);
          setActiveAudioSource("none");
          setLastSpokenFailed(true);
        },
      });

      if (!started) {
        setLastSpokenFailed(true);
        setActiveAudioSource("none");
        pulseSpeakingFallback(1800);
      }
    },
    [clearFallbackTimer, henrik.voiceConfig, isMuted, locale, pulseSpeakingFallback, volume],
  );

  const speakText = useCallback(
    (
      text: string,
      targetMood: QuizmasterMood = "speaking",
      options?: { updateCaption?: boolean; clipKey?: string },
    ) => {
      setReactionNonce((n) => n + 1);
      if (options?.updateCaption !== false) {
        setActiveDialogueKey(null);
        setCustomCue({
          id: `spoken-${Date.now()}`,
          mood: targetMood,
          text: { en: text, da: text },
        });
      }
      setMoodState(targetMood);
      runSpeech(text, targetMood, options?.clipKey);
    },
    [runSpeech],
  );

  const setCue = useCallback(
    (cue: QuizmasterCue, options?: SpeakCueOptions) => {
      setActiveDialogueKey(null);
      setCustomCue(cue);
      const nextMood = options?.mood ?? cue.mood;
      setMoodState(nextMood);
      setReactionNonce((n) => n + 1);

      const resolvedClipKey = options?.clipKey ?? cue.audioClipKey;
      if (options?.autoSpeak) {
        runSpeech(options.spokenText ?? cue.text[locale], nextMood, resolvedClipKey);
      } else {
        lastClipKeyRef.current = resolvedClipKey;
        stopSpeech();
      }
    },
    [locale, runSpeech, stopSpeech],
  );

  const setDialogueCue = useCallback(
    (
      key: SemanticDialogueKey,
      nextMood: QuizmasterMood,
      options?: SpeakCueOptions,
    ) => {
      setCustomCue(null);
      setActiveDialogueKey(key);
      setMoodState(nextMood);
      setReactionNonce((n) => n + 1);

      const resolvedClipKey =
        options?.clipKey ?? buildVoiceClipKey(henrik.id, locale, "host", key);
      if (options?.autoSpeak) {
        runSpeech(
          options.spokenText ?? henrik.dialogue[key][locale],
          nextMood,
          resolvedClipKey,
        );
      } else {
        lastClipKeyRef.current = resolvedClipKey;
        stopSpeech();
      }
    },
    [henrik.dialogue, henrik.id, locale, runSpeech, stopSpeech],
  );

  const setMood = useCallback((nextMood: QuizmasterMood) => {
    setMoodState(nextMood);
    setReactionNonce((n) => n + 1);
  }, []);

  const previewExpression = useCallback(
    (nextMood: QuizmasterMood) => {
      stopSpeech();
      setMoodState(nextMood);
      setReactionNonce((n) => n + 1);
      if (nextMood === "speaking") {
        setIsSpeaking(true);
      }
    },
    [stopSpeech],
  );

  const toggleCaptions = useCallback(() => {
    setCaptionsVisible((prev) => !prev);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (nextMuted) {
        stopSpeech();
      }
      setCustomCue(null);
      setActiveDialogueKey(nextMuted ? "mute" : "unmute");
      setMoodState(nextMuted ? "disappointed" : "welcoming");
      setReactionNonce((n) => n + 1);
      return nextMuted;
    });
  }, [stopSpeech]);

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    setVolumeState(clamped);
    if (clamped === 0) {
      getVoiceProvider().stop();
      setIsSpeaking(false);
    }
  }, []);

  const currentCue = useMemo<QuizmasterCue>(() => {
    if (customCue) return customCue;
    const key = activeDialogueKey ?? "greeting";
    return {
      id: `${henrik.id}-${key}-${locale}`,
      mood,
      text: henrik.dialogue[key],
    };
  }, [activeDialogueKey, customCue, henrik, locale, mood]);

  const replayCue = useCallback(() => {
    setReactionNonce((n) => n + 1);
    if (isMuted || volume <= 0) {
      return;
    }
    const line = currentCue.text[locale];
    const fallbackClipKey =
      lastClipKeyRef.current ??
      (activeDialogueKey
        ? buildVoiceClipKey(henrik.id, locale, "host", activeDialogueKey)
        : currentCue.audioClipKey);
    if (line) {
      runSpeech(line, mood, fallbackClipKey);
    } else {
      playSoundCheckChime(henrik.audioProfile);
      pulseSpeakingFallback(1800);
    }
  }, [
    activeDialogueKey,
    currentCue.audioClipKey,
    currentCue.text,
    henrik.audioProfile,
    henrik.id,
    isMuted,
    locale,
    mood,
    pulseSpeakingFallback,
    runSpeech,
    volume,
  ]);

  const animation = useMemo<QuizmasterAnimationState>(
    () => ({
      mood,
      isSpeaking,
      mouthOpen: isSpeaking ? 0.58 : 0,
      reactionNonce,
    }),
    [mood, isSpeaking, reactionNonce],
  );

  const value = useMemo<QuizmasterContextValue>(
    () => ({
      locale,
      currentCue,
      activeDialogueKey,
      animation,
      captionsVisible,
      isMuted,
      volume,
      voiceAvailability,
      activeAudioSource,
      lastSpokenFailed,
      setCue,
      setDialogueCue,
      speakText,
      stopSpeech,
      setMood,
      previewExpression,
      replayCue,
      toggleCaptions,
      setCaptionsVisible,
      toggleMute,
      setVolume,
    }),
    [
      locale,
      currentCue,
      activeDialogueKey,
      animation,
      captionsVisible,
      isMuted,
      volume,
      voiceAvailability,
      activeAudioSource,
      lastSpokenFailed,
      setCue,
      setDialogueCue,
      speakText,
      stopSpeech,
      setMood,
      previewExpression,
      replayCue,
      toggleCaptions,
      toggleMute,
      setVolume,
    ],
  );

  return (
    <QuizmasterContext.Provider value={value}>
      {children}
    </QuizmasterContext.Provider>
  );
}

export function useQuizmaster(): QuizmasterContextValue {
  const ctx = useContext(QuizmasterContext);
  if (!ctx) {
    throw new Error("useQuizmaster must be used inside QuizmasterProvider");
  }
  return ctx;
}
