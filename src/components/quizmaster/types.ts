import type {
  Locale,
  QuizmasterAnimationState,
  QuizmasterPlacement,
} from "@/types/quizmaster";

/**
 * Shared interface implemented by BOTH the Phase 1 placeholder and the future
 * Rive character component. Keeping this stable means pages and layouts never
 * need to know which rendering engine is active.
 */
export interface QuizmasterRendererProps {
  animation: QuizmasterAnimationState;
  locale: Locale;
  placement: QuizmasterPlacement;
  reducedMotion: boolean;
  label: string;
}
