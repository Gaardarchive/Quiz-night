"use client";

import { useEffect, useRef } from "react";
import type { QuizmasterCue, QuizmasterMood } from "@/types/quizmaster";
import { useQuizmaster, type SemanticDialogueKey } from "./QuizmasterProvider";

interface QuizmasterCueTriggerProps {
  cue?: QuizmasterCue;
  dialogueKey?: SemanticDialogueKey;
  mood?: QuizmasterMood;
}

/**
 * Declarative helper so Server Component pages can trigger Henrik's mood and
 * line upon arrival. Prefer `dialogueKey` so the line automatically updates
 * when the user switches to a different Henrik!
 */
export function QuizmasterCueTrigger({
  cue,
  dialogueKey,
  mood = "welcoming",
}: QuizmasterCueTriggerProps) {
  const { setCue, setDialogueCue } = useQuizmaster();
  const lastAppliedRef = useRef<string | null>(null);

  useEffect(() => {
    const token = dialogueKey ? `key:${dialogueKey}:${mood}` : cue?.id ?? "";
    if (!token || lastAppliedRef.current === token) {
      return;
    }
    lastAppliedRef.current = token;

    if (dialogueKey) {
      setDialogueCue(dialogueKey, mood);
    } else if (cue) {
      setCue(cue);
    }
  }, [cue, dialogueKey, mood, setCue, setDialogueCue]);

  return null;
}
