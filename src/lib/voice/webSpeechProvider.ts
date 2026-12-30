import type { Locale } from "@/types/quizmaster";
import type { VoiceAvailability, VoiceProvider, VoiceSpeakOptions } from "./types";

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  locale: Locale,
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined;

  const targetPrefix = locale === "da" ? "da" : "en";
  const matches = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(targetPrefix),
  );
  if (matches.length === 0) return undefined;

  // Prefer natural/neural/male-sounding host voices when available locally.
  const preferredKeywords =
    locale === "da"
      ? ["natural", "online", "christel", "jeppe", "sara", "magnus", "mads"]
      : ["natural", "online", "daniel", "oliver", "ryan", "george", "arthur", "guy"];

  for (const keyword of preferredKeywords) {
    const found = matches.find((v) => v.name.toLowerCase().includes(keyword));
    if (found) return found;
  }

  return matches.find((v) => v.default) ?? matches[0];
}

/**
 * Browser-native speech synthesis provider (Web Speech API).
 * Zero cost, no external API keys, cancels overlapping speech safely,
 * and gracefully reports when a locale voice isn't installed on the device.
 */
export class WebSpeechVoiceProvider implements VoiceProvider {
  readonly id = "web-speech" as const;
  private activeUtterance: SpeechSynthesisUtterance | null = null;

  private getSynthesis(): SpeechSynthesis | null {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return null;
    }
    return window.speechSynthesis;
  }

  checkAvailability(locale: Locale): VoiceAvailability {
    const synth = this.getSynthesis();
    if (!synth) {
      return {
        supported: false,
        hasLocaleVoice: false,
        prerecordedReady: false,
        prerecordedClipCount: 0,
      };
    }

    const voices = synth.getVoices();
    const chosen = pickBestVoice(voices, locale);
    return {
      supported: true,
      hasLocaleVoice: Boolean(chosen),
      voiceName: chosen?.name,
      prerecordedReady: false,
      prerecordedClipCount: 0,
    };
  }

  speak(options: VoiceSpeakOptions): boolean {
    const synth = this.getSynthesis();
    if (!synth) {
      options.onError?.();
      return false;
    }

    const cleanText = options.text.trim();
    if (!cleanText) {
      options.onEnd?.();
      return false;
    }

    // Never allow overlapping speech.
    this.stop();

    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      const voices = synth.getVoices();
      const matchedVoice = pickBestVoice(voices, options.locale);

      if (matchedVoice) {
        utterance.voice = matchedVoice;
        utterance.lang = matchedVoice.lang;
      } else {
        utterance.lang = options.locale === "da" ? "da-DK" : "en-GB";
      }

      utterance.volume = Math.max(0, Math.min(1, options.volume));
      utterance.rate = options.voiceConfig?.speakingRate ?? 1.02;
      utterance.pitch = options.voiceConfig?.pitch ?? 1.04;

      this.activeUtterance = utterance;

      utterance.onstart = () => {
        if (this.activeUtterance === utterance) {
          options.onStart?.("web-speech");
        }
      };

      utterance.onend = () => {
        if (this.activeUtterance === utterance) {
          this.activeUtterance = null;
          options.onEnd?.();
        }
      };

      utterance.onerror = (event) => {
        if (this.activeUtterance === utterance) {
          this.activeUtterance = null;
          // Ignore intentional cancellations from stop() / navigation.
          if (event.error === "canceled" || event.error === "interrupted") {
            options.onEnd?.();
          } else {
            options.onError?.();
          }
        }
      };

      synth.speak(utterance);
      return true;
    } catch {
      this.activeUtterance = null;
      options.onError?.();
      return false;
    }
  }

  stop(): void {
    const synth = this.getSynthesis();
    this.activeUtterance = null;
    if (!synth) return;
    try {
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
    } catch {
      // Ignore browser teardown edge cases.
    }
  }
}
