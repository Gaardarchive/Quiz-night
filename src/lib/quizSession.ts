import type { QuizHostSetup, TimerPreset } from "@/types/quiz";

const SESSION_KEY_PREFIX = "quiz-night:setup:";

export const DEFAULT_TIMER_PRESET: TimerPreset = "standard";

export function saveQuizSetup(slug: string, setup: QuizHostSetup): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      `${SESSION_KEY_PREFIX}${slug}`,
      JSON.stringify(setup),
    );
  } catch {
    // Ignore storage errors.
  }
}

export function loadQuizSetup(slug: string): QuizHostSetup | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`${SESSION_KEY_PREFIX}${slug}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<QuizHostSetup>;
    if (!Array.isArray(parsed.teamNames) || !parsed.timerPreset) {
      return null;
    }
    return {
      locale: parsed.locale === "da" ? "da" : "en",
      teamNames: parsed.teamNames.filter(
        (name): name is string => typeof name === "string" && name.trim().length > 0,
      ),
      timerPreset:
        parsed.timerPreset === "relaxed" ||
        parsed.timerPreset === "standard" ||
        parsed.timerPreset === "pub_speed"
          ? parsed.timerPreset
          : DEFAULT_TIMER_PRESET,
      subtitlesEnabled: parsed.subtitlesEnabled !== false,
      voicePreviewEnabled: parsed.voicePreviewEnabled !== false,
      volume:
        typeof parsed.volume === "number"
          ? Math.max(0, Math.min(1, parsed.volume))
          : 0.9,
    };
  } catch {
    return null;
  }
}
