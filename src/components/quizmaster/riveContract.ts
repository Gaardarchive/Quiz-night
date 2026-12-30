import type { QuizmasterMood } from "@/types/quizmaster";

/**
 * Contract describing the expected `.riv` character file for Henrik.
 * When the final Rive artwork and rig are delivered, keep these names aligned
 * so `QuizmasterRenderer` can mount `@rive-app/react-canvas` without changing
 * any page or layout code.
 */
export const RIVE_QUIZMASTER_CONTRACT = {
  assetPath: "/animations/henrik-quizmaster.riv",
  artboard: "HenrikStage",
  stateMachine: "HostBehavior",
  inputs: {
    mood: "moodIndex", // Number input mapped below
    isSpeaking: "isSpeaking", // Boolean input driven by voice playback
    mouthOpen: "mouthOpen", // Number input 0..1 driven by audio amplitude / visemes
    reactionTrigger: "playReaction", // Trigger input fired on new cues / host actions
    localeCode: "isDanish", // Boolean hint for optional gesture tuning
  },
} as const;

/** Stable numeric mapping between TypeScript moods and the Rive state machine. */
export const RIVE_MOOD_INDEX: Record<QuizmasterMood, number> = {
  idle: 0,
  welcoming: 1,
  serious: 2,
  skeptical: 3,
  amused: 4,
  speaking: 5,
  impressed: 6,
  disappointed: 7,
};
