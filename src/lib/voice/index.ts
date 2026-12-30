import { HybridVoiceProvider } from "./hybridVoiceProvider";

let singletonProvider: HybridVoiceProvider | null = null;

/**
 * Returns the active hybrid voice provider (pre-generated MP3 first,
 * browser Web Speech fallback second).
 */
export function getVoiceProvider(): HybridVoiceProvider {
  if (!singletonProvider) {
    singletonProvider = new HybridVoiceProvider();
  }
  return singletonProvider;
}

export {
  buildVoiceClipKey,
  type AudioSourceKind,
  type VoiceAvailability,
  type VoiceManifest,
  type VoiceManifestClip,
  type VoiceProvider,
  type VoiceProviderId,
  type VoiceSpeakOptions,
} from "./types";
export {
  loadVoiceManifest,
  resetVoiceManifestCache,
  resolveClipUrl,
} from "./manifest";
