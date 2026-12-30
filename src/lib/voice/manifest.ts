import type { VoiceManifest, VoiceManifestClip } from "./types";

const DEFAULT_MANIFEST_URL = "/audio/manifest.json";

let cachedManifest: VoiceManifest | null = null;
let pendingFetch: Promise<VoiceManifest> | null = null;

function resolveBaseUrl(): string {
  const envBase = process.env.NEXT_PUBLIC_AUDIO_BASE_URL?.trim();
  if (envBase) {
    return envBase.replace(/\/+$/, "");
  }
  return "";
}

function emptyManifest(): VoiceManifest {
  return { version: 1, clips: {} };
}

/**
 * Loads the pre-generated audio manifest once per session.
 * Gracefully falls back to an empty manifest if `/audio/manifest.json` is
 * missing or invalid so playback always continues with Web Speech / captions.
 */
export async function loadVoiceManifest(): Promise<VoiceManifest> {
  if (cachedManifest) {
    return cachedManifest;
  }

  if (typeof window === "undefined") {
    return emptyManifest();
  }

  if (!pendingFetch) {
    pendingFetch = fetch(DEFAULT_MANIFEST_URL, { cache: "no-cache" })
      .then(async (response) => {
        if (!response.ok) {
          return emptyManifest();
        }
        const data = (await response.json()) as Partial<VoiceManifest>;
        if (!data || typeof data.clips !== "object" || data.clips === null) {
          return emptyManifest();
        }
        return {
          version: typeof data.version === "number" ? data.version : 1,
          baseUrl: typeof data.baseUrl === "string" ? data.baseUrl : undefined,
          clips: data.clips as Record<string, VoiceManifestClip>,
        };
      })
      .catch(() => emptyManifest())
      .then((manifest) => {
        cachedManifest = manifest;
        pendingFetch = null;
        return manifest;
      });
  }

  return pendingFetch;
}

export function getCachedVoiceManifest(): VoiceManifest | null {
  return cachedManifest;
}

/** Allows tests or future hot-reload tooling to clear the cached manifest. */
export function resetVoiceManifestCache(): void {
  cachedManifest = null;
  pendingFetch = null;
}

/** Resolves a manifest clip entry to a playable browser URL. */
export function resolveClipUrl(
  clip: VoiceManifestClip,
  manifest: VoiceManifest,
): string {
  if (/^https?:\/\//i.test(clip.path)) {
    return clip.path;
  }
  const base = (resolveBaseUrl() || manifest.baseUrl || "").replace(/\/+$/, "");
  const normalizedPath = clip.path.startsWith("/") ? clip.path : `/${clip.path}`;
  return `${base}${normalizedPath}`;
}
