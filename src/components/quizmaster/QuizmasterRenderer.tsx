"use client";

import { useHenrik } from "@/components/henrik/HenrikProvider";
import { HenrikArtwork } from "@/components/henrik/HenrikArtwork";
import type { QuizmasterRendererProps } from "./types";

/**
 * Single swap point for the active Henrik renderer.
 * Reads the currently selected Henrik character config so switching hosts
 * swaps artwork, styling, and future Rive assets automatically.
 */
export function QuizmasterRenderer(props: QuizmasterRendererProps) {
  const { henrik } = useHenrik();

  return (
    <HenrikArtwork
      henrik={henrik}
      mood={props.animation.mood}
      isSpeaking={props.animation.isSpeaking}
      placement={props.placement}
      reducedMotion={props.reducedMotion}
      label={props.label}
    />
  );
}
