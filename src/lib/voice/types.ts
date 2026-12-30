import type { HenrikId, HenrikVoiceConfig } from "@/types/henrik";
import type { Locale } from "@/types/quizmaster";

export type VoiceProviderId =
  | "web-speech"
  | "prerecorded-audio"
  | "hybrid-audio";

export type AudioSourceKind = "prerecorded" | "web-speech" | "none";

export interface VoiceManifestClip {
  /** Path relative to the configured audio base URL (e.g. "/audio/party/da/the-friday-regular/intro.mp3"). */
  path: string;
  /** Optional clip length in milliseconds for timing/diagnostics. */
  durationMs?: number;
  /** Optional hash of the spoken script so future batch generators only re-render changed lines. */
  textHash?: string;
  /** Optional tag documenting which voice/provider generated this asset (e.g. "elevenlabs:party-v1"). */
  source?: string;
}

export interface VoiceManifest {
  version: number;
  /** Optional CDN/storage base URL prefix; leave empty for local `/public/audio` files. */
  baseUrl?: string;
  /** Map of canonical clip keys (e.g. "party/da/the-friday-regular/intro") to clip metadata. */
  clips: Record<string, VoiceManifestClip>;
}

export interface VoiceSpeakOptions {
  text: string;
  locale: Locale;
  volume: number; // 0..1
  /** Optional logical clip key (e.g. "party/da/the-friday-regular/fr-q01-prompt") for pre-generated audio lookup. */
  clipKey?: string;
  voiceConfig?: HenrikVoiceConfig;
  onStart?: (source: AudioSourceKind) => void;
  onEnd?: () => void;
  onError?: () => void;
}

export interface VoiceAvailability {
  supported: boolean;
  hasLocaleVoice: boolean;
  voiceName?: string;
  prerecordedReady: boolean;
  prerecordedClipCount: number;
}

/**
 * Helper that builds deterministic clip keys shared by playback and future
 * offline voice generation scripts.
 */
export function buildVoiceClipKey(
  henrikId: HenrikId,
  locale: Locale,
  scope: string,
  clipName: string,
): string {
  return `${henrikId}/${locale}/${scope}/${clipName}`;
}

/**
 * Provider abstraction for Henrik's voice.
 * Allows swapping voices or technologies (browser TTS, pre-generated MP3s,
 * future CDN-hosted neural audio) without touching quiz or UI components.
 */
export interface VoiceProvider {
  readonly id: VoiceProviderId;
  checkAvailability(locale: Locale): VoiceAvailability;
  hasClip?(clipKey: string): boolean;
  speak(options: VoiceSpeakOptions): boolean;
  stop(): void;
}
