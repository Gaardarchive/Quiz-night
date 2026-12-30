import { PrerecordedAudioProvider } from "./prerecordedAudioProvider";
import { WebSpeechVoiceProvider } from "./webSpeechProvider";
import type { Locale } from "@/types/quizmaster";
import type {
  VoiceAvailability,
  VoiceProvider,
  VoiceSpeakOptions,
} from "./types";

/**
 * Coordinates pre-generated audio clips first, with seamless fallback to the
 * browser Web Speech API when a clip has not been recorded yet or fails to load.
 *
 * This guarantees the app never depends on a single voice vendor or breaks if
 * an audition clip is swapped out or missing.
 */
export class HybridVoiceProvider implements VoiceProvider {
  readonly id = "hybrid-audio" as const;
  private readonly prerecorded = new PrerecordedAudioProvider();
  private readonly webSpeech = new WebSpeechVoiceProvider();

  async warmUp(): Promise<void> {
    await this.prerecorded.ensureLoaded();
  }

  hasClip(clipKey: string): boolean {
    return this.prerecorded.hasClip(clipKey);
  }

  preloadClip(clipKey: string): void {
    this.prerecorded.preloadClip(clipKey);
  }

  checkAvailability(locale: Locale): VoiceAvailability {
    const fileInfo = this.prerecorded.checkAvailability(locale);
    const browserInfo = this.webSpeech.checkAvailability(locale);

    return {
      supported: fileInfo.prerecordedReady || browserInfo.supported,
      hasLocaleVoice: fileInfo.prerecordedReady || browserInfo.hasLocaleVoice,
      voiceName: fileInfo.prerecordedReady
        ? fileInfo.voiceName
        : browserInfo.voiceName,
      prerecordedReady: fileInfo.prerecordedReady,
      prerecordedClipCount: fileInfo.prerecordedClipCount,
    };
  }

  speak(options: VoiceSpeakOptions): boolean {
    // Always stop both engines first so audio can never overlap.
    this.stop();

    if (options.clipKey && this.prerecorded.hasClip(options.clipKey)) {
      const started = this.prerecorded.speak({
        ...options,
        onError: () => {
          // If the MP3 fails to load/decode, fall back silently to Web Speech.
          this.webSpeech.speak(options);
        },
      });
      if (started) {
        return true;
      }
    }

    return this.webSpeech.speak(options);
  }

  stop(): void {
    this.prerecorded.stop();
    this.webSpeech.stop();
  }
}
