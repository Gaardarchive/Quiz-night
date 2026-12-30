import type { HenrikCharacterConfig } from "@/types/henrik";
import type { Locale, QuizmasterMood } from "@/types/quizmaster";

export interface ContextualLine {
  text: string;
  mood: QuizmasterMood;
}

const PARTY_REACTIONS_EN: ContextualLine[] = [
  {
    text: "OH honey, I hope someone in this room wrote that one down!",
    mood: "skeptical",
  },
  {
    text: "YES DARLING! Point to the legends who knew it!",
    mood: "impressed",
  },
  {
    text: "DRUMROLL PLEASE — check those papers and be honest, darlings!",
    mood: "amused",
  },
  {
    text: "I simply cannot believe what I'm seeing — bravo if you got it!",
    mood: "impressed",
  },
];

const PARTY_REACTIONS_DA: ContextualLine[] = [
  {
    text: "Åh søde, jeg håber virkelig, nogen i rummet havde den der!",
    mood: "skeptical",
  },
  {
    text: "JA, SKAT! Point til legenderne, der ramte den!",
    mood: "impressed",
  },
  {
    text: "TROMMEHVIRVEL, TAK — tjek sedlerne og vær ærlige, skattebasser!",
    mood: "amused",
  },
  {
    text: "Jeg kan simpelthen ikke tro mine øjne — bravo hvis I havde den!",
    mood: "impressed",
  },
];

/**
 * Picks a contextual reveal reaction for the active Henrik without repeating
 * the exact same catchphrase back-to-back.
 */
export function getRevealReaction(
  henrik: HenrikCharacterConfig,
  locale: Locale,
  questionIndex: number,
  customReaction?: string,
  customMood?: QuizmasterMood,
): ContextualLine {
  if (henrik.id === "party" && customReaction) {
    return {
      text: customReaction,
      mood: customMood ?? "impressed",
    };
  }

  if (henrik.id === "party") {
    const pool = locale === "da" ? PARTY_REACTIONS_DA : PARTY_REACTIONS_EN;
    return pool[questionIndex % pool.length];
  }

  // Other Henriks reuse their existing character configuration lines cleanly.
  return {
    text:
      questionIndex % 2 === 0
        ? henrik.dialogue.correctAnswer[locale]
        : henrik.dialogue.wrongAnswer[locale],
    mood: questionIndex % 2 === 0 ? "impressed" : "amused",
  };
}
