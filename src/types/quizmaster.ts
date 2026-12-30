export type Locale = "en" | "da";

export type LocalizedText = Record<Locale, string>;

export type QuizmasterMood =
  | "idle"
  | "welcoming"
  | "serious"
  | "skeptical"
  | "amused"
  | "speaking"
  | "impressed"
  | "disappointed";

export interface QuizmasterCue {
  id: string;
  mood: QuizmasterMood;
  text: LocalizedText;
  /** Optional short label describing the host's dry stage direction (future Rive trigger metadata). */
  stageNote?: LocalizedText;
  /** Optional audio clip key for future pre-generated Danish/English studio voice playback. */
  audioClipKey?: string;
}

export type QuizmasterPlacement = "stage" | "sidebar" | "compact";

export interface QuizmasterAnimationState {
  mood: QuizmasterMood;
  isSpeaking: boolean;
  /** Normalized 0..1 audio envelope level reserved for future lip-sync. */
  mouthOpen: number;
  /** Monotonically increasing counter to fire one-shot reactions in Rive. */
  reactionNonce: number;
}
