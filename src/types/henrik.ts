import type {
  Locale,
  LocalizedText,
  QuizmasterMood,
} from "./quizmaster";

export type HenrikId = "computer" | "sports" | "rpg" | "beaver" | "party";

export interface HenrikRiveAsset {
  assetPath: string;
  artboard: string;
  stateMachine: string;
  inputs: {
    mood: string;
    isSpeaking: string;
    mouthOpen: string;
    reactionTrigger: string;
    localeCode: string;
  };
}

export interface HenrikThemeTokens {
  bg: string;
  panel: string;
  surface: string;
  elevated: string;
  accent: string;
  accentSoft: string;
  accent2: string;
  accent2Soft: string;
  gold: string;
  goldSoft: string;
  cream: string;
  creamMuted: string;
  spotlightA: string;
  spotlightB: string;
  spotlightC: string;
  gradientTop: string;
  gradientBottom: string;
  /** Subtle ambient backdrop motif style rendered behind the stage. */
  motif: "grid" | "stadium" | "runes" | "woodland" | "sparkles";
}

export interface HenrikVoiceConfig {
  /** Reserved for future ElevenLabs / Azure neural voice integration. */
  voiceIdEn: string;
  voiceIdDa: string;
  pitch: number;
  speakingRate: number;
  deliveryStyle: string;
}

export interface HenrikDialogueLibrary {
  greeting: LocalizedText;
  libraryIntro: LocalizedText;
  setupIntro: LocalizedText;
  soundCheck: LocalizedText;
  curtainUp: LocalizedText;
  mute: LocalizedText;
  unmute: LocalizedText;
  roundIntro: LocalizedText;
  correctAnswer: LocalizedText;
  wrongAnswer: LocalizedText;
  thinkingTime: LocalizedText;
  auditionLine: LocalizedText;
  languageSwitched: LocalizedText;
  captionsHidden: LocalizedText;
  moodLabels: Record<
    "confident" | "smiling" | "speaking" | "skeptical" | "impatient" | "celebrating",
    LocalizedText
  >;
}

export interface HenrikAudioNote {
  frequency: number;
  start: number;
  duration: number;
  gain: number;
  type?: OscillatorType;
}

export interface HenrikAudioProfile {
  chimeNotes: HenrikAudioNote[];
  musicStyleLabel: LocalizedText;
}

export interface HenrikAnimationMapping {
  moodIndex: Record<QuizmasterMood, number>;
  idleMotionClass: string;
  happyMotionClass: string;
  speakingMotionClass: string;
}

export interface HenrikCharacterConfig {
  id: HenrikId;
  name: LocalizedText;
  shortName: LocalizedText;
  role: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  vibeBadge: LocalizedText;
  sampleCatchphrases: Record<Locale, string[]>;
  riveAsset: HenrikRiveAsset;
  themeTokens: HenrikThemeTokens;
  voiceConfig: HenrikVoiceConfig;
  dialogue: HenrikDialogueLibrary;
  animationMapping: HenrikAnimationMapping;
  audioProfile: HenrikAudioProfile;
}

export const DEFAULT_MOOD_INDEX: Record<QuizmasterMood, number> = {
  idle: 0,
  welcoming: 1,
  serious: 2,
  skeptical: 3,
  amused: 4,
  speaking: 5,
  impressed: 6,
  disappointed: 7,
};
