import type { HenrikAudioProfile } from "@/types/henrik";

/**
 * Plays a character-specific sound-check chime using the Web Audio API.
 * Each Henrik carries his own audio profile (cyber synth, stadium fanfare,
 * arcane harp, woodland marimba, or cabaret sparkle chord).
 */
export function playSoundCheckChime(profile?: HenrikAudioProfile): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) {
    return false;
  }

  const notes = profile?.chimeNotes ?? [
    { frequency: 523.25, start: 0, duration: 0.42, gain: 0.13, type: "triangle" as OscillatorType },
    { frequency: 659.25, start: 0.09, duration: 0.48, gain: 0.12, type: "triangle" as OscillatorType },
    { frequency: 783.99, start: 0.18, duration: 0.55, gain: 0.12, type: "triangle" as OscillatorType },
    { frequency: 987.77, start: 0.27, duration: 0.72, gain: 0.1, type: "triangle" as OscillatorType },
  ];

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    notes.forEach(({ frequency, start, duration, gain, type }) => {
      const oscillator = ctx.createOscillator();
      const envelope = ctx.createGain();

      oscillator.type = type ?? "triangle";
      oscillator.frequency.setValueAtTime(frequency, now + start);

      envelope.gain.setValueAtTime(0.0001, now + start);
      envelope.gain.exponentialRampToValueAtTime(gain, now + start + 0.02);
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);

      oscillator.connect(envelope);
      envelope.connect(ctx.destination);

      oscillator.start(now + start);
      oscillator.stop(now + start + duration + 0.05);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => undefined);
    }, 1800);

    return true;
  } catch {
    return false;
  }
}
