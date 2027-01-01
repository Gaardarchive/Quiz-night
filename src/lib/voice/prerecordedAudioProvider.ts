import {
  getCachedVoiceManifest,
  loadVoiceManifest,
  resolveClipUrl,
} from "./manifest";
import type {
  Locale,
} from "@/types/quizmaster";
import type {
  VoiceAvailability,
  VoiceManifest,
  VoiceManifestClip,
  VoiceProvider,
  VoiceSpeakOptions,
} from "./types";

/**
 * Plays studio pre-generated MP3/audio clips described in `/audio/manifest.json`.
 * Completely decoupled from whichever AI voice service created the files
 * (ElevenLabs, Azure, human actor, etc.), so voices can be auditioned and
 * replaced without changing any app or quiz code.
 */
export class PrerecordedAudioProvider implements VoiceProvider {
  readonly id = "prerecorded-audio" as const;
  private manifest: VoiceManifest | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  private preloadedAudio = new Map<string, HTMLAudioElement>();
  private lastEndedAt = 0;
  private warmupTimer: number | null = null;

  constructor() {
    this.manifest = getCachedVoiceManifest();
  }

  async ensureLoaded(): Promise<VoiceManifest> {
    const manifest = await loadVoiceManifest();
    this.manifest = manifest;
    return manifest;
  }

  private getManifest(): VoiceManifest | null {
    return this.manifest ?? getCachedVoiceManifest();
  }

  private getClip(clipKey?: string): {
    clip: VoiceManifestClip;
    manifest: VoiceManifest;
  } | null {
    if (!clipKey) return null;
    const manifest = this.getManifest();
    if (!manifest) return null;
    const clip = manifest.clips[clipKey];
    if (!clip || !clip.path) return null;
    return { clip, manifest };
  }

  hasClip(clipKey: string): boolean {
    return Boolean(this.getClip(clipKey));
  }

  /**
   * Silently preloads upcoming MP3 clips so playback starts instantaneously
   * with zero fetch/decode lag when the host clicks Reveal or Next.
   */
  preloadClip(clipKey: string): void {
    if (typeof window === "undefined" || typeof Audio === "undefined") {
      return;
    }
    if (this.preloadedAudio.has(clipKey)) {
      return;
    }
    const match = this.getClip(clipKey);
    if (!match) return;

    try {
      const url = resolveClipUrl(match.clip, match.manifest);
      const audio = new Audio(url);
      audio.preload = "auto";
      audio.load();
      // Keep cache bounded (last 12 upcoming clips).
      if (this.preloadedAudio.size >= 12) {
        const oldestKey = this.preloadedAudio.keys().next().value;
        if (oldestKey) this.preloadedAudio.delete(oldestKey);
      }
      this.preloadedAudio.set(clipKey, audio);
    } catch {
      // Ignore preload errors safely.
    }
  }

  checkAvailability(locale: Locale): VoiceAvailability {
    const manifest = this.getManifest();
    const keys = manifest ? Object.keys(manifest.clips) : [];
    const localeMatches = keys.filter((key) => key.includes(`/${locale}/`));

    return {
      supported: typeof window !== "undefined" && typeof Audio !== "undefined",
      hasLocaleVoice: localeMatches.length > 0,
      voiceName: localeMatches.length > 0 ? "Pre-generated audio" : undefined,
      prerecordedReady: localeMatches.length > 0,
      prerecordedClipCount: localeMatches.length,
    };
  }

  private wakeAudioOutput(): boolean {
    if (typeof window === "undefined") return false;
    // Only add a tiny wake-up cushion if audio has been idle > 1.5s
    // (prevents TV/HDMI/Bluetooth soundbars from clipping the first word).
    if (Date.now() - this.lastEndedAt < 1500) return false;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        // Near-silent sub-audible pulse to wake HDMI/BT amplifiers cleanly.
        gain.gain.value = 0.0002;
        osc.frequency.value = 60;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
        window.setTimeout(() => void ctx.close().catch(() => {}), 400);
      }
    } catch {
      // Ignore Web Audio edge cases.
    }
    return true;
  }

  speak(options: VoiceSpeakOptions): boolean {
    if (typeof window === "undefined" || typeof Audio === "undefined") {
      return false;
    }

    const match = this.getClip(options.clipKey);
    if (!match) {
      return false;
    }

    this.stop();

    try {
      const url = resolveClipUrl(match.clip, match.manifest);
      const cached = options.clipKey ? this.preloadedAudio.get(options.clipKey) : undefined;
      const audio = cached ?? new Audio(url);
      if (cached) {
        audio.currentTime = 0;
      } else {
        audio.preload = "auto";
      }
      audio.volume = Math.max(0, Math.min(1, options.volume));
      this.activeAudio = audio;

      audio.onplay = () => {
        if (this.activeAudio === audio) {
          options.onStart?.("prerecorded");
        }
      };

      audio.onended = () => {
        if (this.activeAudio === audio) {
          this.activeAudio = null;
          this.lastEndedAt = Date.now();
          options.onEnd?.();
        }
      };

      audio.onerror = () => {
        if (this.activeAudio === audio) {
          this.activeAudio = null;
          options.onError?.();
        }
      };

      const startPlayback = () => {
        if (this.activeAudio !== audio) return;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            if (this.activeAudio === audio) {
              this.activeAudio = null;
              options.onError?.();
            }
          });
        }
      };

      if (this.wakeAudioOutput()) {
        this.warmupTimer = window.setTimeout(() => {
          this.warmupTimer = null;
          startPlayback();
        }, 260);
      } else {
        startPlayback();
      }

      return true;
    } catch {
      this.activeAudio = null;
      return false;
    }
  }

  stop(): void {
    if (this.warmupTimer !== null) {
      window.clearTimeout(this.warmupTimer);
      this.warmupTimer = null;
    }
    const audio = this.activeAudio;
    this.activeAudio = null;
    if (!audio) return;

    try {
      audio.onplay = null;
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.currentTime = 0;
    } catch {
      // Ignore browser media cleanup edge cases.
    }
  }
}
