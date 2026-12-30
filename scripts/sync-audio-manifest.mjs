import fs from "node:fs";
import path from "node:path";

/**
 * Automatically scans `public/audio/party/<locale>/**` for all valid non-empty
 * MP3 files, updates `public/audio/manifest.json` cleanly (sorted by clipKey),
 * and reports any unknown files.
 *
 * Zero APIs, zero external dependencies, zero credit usage.
 */

const ROOT = process.cwd();
const AUDIO_ROOT = path.join(ROOT, "public", "audio");
const PARTY_ROOT = path.join(AUDIO_ROOT, "party");
const MANIFEST_PATH = path.join(AUDIO_ROOT, "manifest.json");
const BATCH_MAP_PATH = path.join(ROOT, "docs", "audio", "batches", "batch-map.json");

function listMp3Files(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listMp3Files(full));
    } else if (entry.name.toLowerCase().endsWith(".mp3")) {
      results.push(full);
    }
  }
  return results;
}

function loadExistingManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return { version: 1, clips: {} };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
    return {
      version: typeof parsed.version === "number" ? parsed.version : 1,
      ...(typeof parsed.baseUrl === "string" ? { baseUrl: parsed.baseUrl } : {}),
      clips: parsed.clips && typeof parsed.clips === "object" && !Array.isArray(parsed.clips) ? parsed.clips : {},
    };
  } catch {
    return { version: 1, clips: {} };
  }
}

function loadKnownKeys() {
  if (!fs.existsSync(BATCH_MAP_PATH)) return new Set();
  const map = JSON.parse(fs.readFileSync(BATCH_MAP_PATH, "utf8"));
  const keys = new Set();
  for (const item of map.completedOutsideBatches ?? []) keys.add(item.key);
  for (const batch of Object.values(map.batches ?? {})) {
    for (const clip of batch.clips ?? []) keys.add(clip.key);
  }
  return keys;
}

function main() {
  const existing = loadExistingManifest();
  const knownKeys = loadKnownKeys();
  const mp3Files = listMp3Files(PARTY_ROOT);

  const nextClips = {};
  const skipped = [];

  // Preserve any external http(s) URLs that may have been added intentionally.
  for (const [key, entry] of Object.entries(existing.clips)) {
    if (entry && typeof entry.path === "string" && /^https?:\/\//i.test(entry.path)) {
      nextClips[key] = entry;
    }
  }

  for (const file of mp3Files) {
    const stat = fs.statSync(file);
    if (stat.size === 0) {
      skipped.push(`Empty file skipped: ${path.relative(ROOT, file)}`);
      continue;
    }

    // public/audio/party/da/host/soundCheck.mp3 -> party/da/host/soundCheck
    const relFromAudio = path.relative(AUDIO_ROOT, file).replace(/\\/g, "/");
    const clipKey = relFromAudio.replace(/\.mp3$/i, "");
    const webPath = `/audio/${relFromAudio}`;

    if (knownKeys.size > 0 && !knownKeys.has(clipKey)) {
      skipped.push(`Unrecognized filename (not in 168-clip inventory): ${relFromAudio}`);
      continue;
    }

    const prev = existing.clips[clipKey];
    nextClips[clipKey] = {
      path: webPath,
      source: prev?.source ?? "elevenlabs:jerry-b-v4",
      ...(typeof prev?.durationMs === "number" ? { durationMs: prev.durationMs } : {}),
      ...(typeof prev?.textHash === "string" ? { textHash: prev.textHash } : {}),
    };
  }

  const sortedClips = {};
  for (const key of Object.keys(nextClips).sort()) {
    sortedClips[key] = nextClips[key];
  }

  const output = {
    version: 1,
    ...(existing.baseUrl ? { baseUrl: existing.baseUrl } : {}),
    clips: sortedClips,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(output, null, 2) + "\n", "utf8");

  console.log("=== Quiz Night Audio Manifest Sync ===");
  console.log(`Registered clips in manifest.json: ${Object.keys(sortedClips).length}`);
  if (skipped.length > 0) {
    console.log(`Skipped (${skipped.length}):`);
    for (const s of skipped) console.log(`  - ${s}`);
  }
}

main();
