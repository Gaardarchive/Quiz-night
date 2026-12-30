import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/**
 * Local, resumable ElevenLabs batch generator for Party Henrik.
 *
 * Uses the user's EXISTING ElevenLabs credits via `.env.local` (gitignored).
 * Zero external npm dependencies (uses built-in Node fetch).
 * Matches the approved `soundCheck.mp3` settings:
 *   - Voice: Jerry B. – Announcer & Broadcast Voice
 *   - Model: eleven_v4
 *   - Output: mp3_44100_128
 *   - Settings: stability 0.50, similarity_boost 0.75
 *
 * Usage:
 *   node scripts/generate-elevenlabs-audio.mjs --dry-run
 *   node scripts/generate-elevenlabs-audio.mjs --list-voices
 *   node scripts/generate-elevenlabs-audio.mjs --limit=1           # safe 1-clip test!
 *   node scripts/generate-elevenlabs-audio.mjs --batch=da-01       # one batch
 *   node scripts/generate-elevenlabs-audio.mjs --locale=da         # all Danish missing clips
 *   node scripts/generate-elevenlabs-audio.mjs                     # all missing DA + EN clips
 *
 * Optional flags:
 *   --clip=<clipKey>    Generate a single specific clip (e.g. party/da/the-friday-regular/intro)
 *   --force             Overwrite MP3 files that already exist
 *   --delay=<ms>        Pause between API calls (default: 400ms)
 *   --dry-run           Show exact clips and character count without calling ElevenLabs
 */

const ROOT = process.cwd();
const BATCH_MAP_PATH = path.join(ROOT, "docs", "audio", "batches", "batch-map.json");
const ENV_LOCAL_PATH = path.join(ROOT, ".env.local");

const DEFAULT_MODEL_ID = "eleven_v4";
const DEFAULT_OUTPUT_FORMAT = "mp3_44100_128";
const DEFAULT_VOICE_SETTINGS = {
  stability: 0.5,
  similarity_boost: 0.75,
};
const DEFAULT_VOICE_SEARCH = "Jerry B";

function loadEnvLocal() {
  if (!fs.existsSync(ENV_LOCAL_PATH)) return;
  const content = fs.readFileSync(ENV_LOCAL_PATH, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && !(key in process.env)) {
      process.env[key] = value;
    }
  }
}

function getArgValue(args, name) {
  const prefix = `--${name}=`;
  const match = args.find((a) => a.startsWith(prefix));
  return match ? match.slice(prefix.length) : undefined;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function collectAllClips() {
  const map = JSON.parse(fs.readFileSync(BATCH_MAP_PATH, "utf8"));
  const list = [];

  for (const item of map.completedOutsideBatches ?? []) {
    list.push({
      batchId: "completed",
      key: item.key,
      locale: item.locale,
      path: item.path,
      fileName: item.fileName,
      text: "",
    });
  }

  for (const [batchId, batch] of Object.entries(map.batches ?? {})) {
    for (const clip of batch.clips ?? []) {
      list.push({
        batchId,
        key: clip.key,
        locale: clip.locale,
        path: clip.path,
        fileName: clip.fileName,
        text: clip.text,
      });
    }
  }

  return list;
}

async function fetchVoices(apiKey) {
  const res = await fetch("https://api.elevenlabs.io/v1/voices", {
    headers: { "xi-api-key": apiKey },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Failed to fetch voices (HTTP ${res.status}): ${body.slice(0, 300)}`);
  }
  const data = await res.json();
  return Array.isArray(data.voices) ? data.voices : [];
}

async function resolveVoiceId(apiKey, explicitVoiceId) {
  if (explicitVoiceId) {
    return { voiceId: explicitVoiceId, voiceName: "(from ELEVENLABS_VOICE_ID)" };
  }

  const voices = await fetchVoices(apiKey);
  const exact = voices.find((v) =>
    String(v.name ?? "").toLowerCase().includes("jerry b"),
  );
  if (exact) {
    return { voiceId: exact.voice_id, voiceName: exact.name };
  }

  // Fallback: check shared voice search endpoint by name
  const searchRes = await fetch(
    `https://api.elevenlabs.io/v1/shared-voices?search=${encodeURIComponent(DEFAULT_VOICE_SEARCH)}`,
    { headers: { "xi-api-key": apiKey } },
  );
  if (searchRes.ok) {
    const shared = await searchRes.json();
    const match = (shared.voices ?? []).find((v) =>
      String(v.name ?? "").toLowerCase().includes("jerry b"),
    );
    if (match) {
      return { voiceId: match.voice_id, voiceName: match.name };
    }
  }

  throw new Error(
    `Could not automatically find "Jerry B." in your ElevenLabs voices.\n` +
      `Run: npm.cmd run generate:audio -- --list-voices\n` +
      `Then set ELEVENLABS_VOICE_ID=<id> inside .env.local.`,
  );
}

async function generateClipAudio({ apiKey, voiceId, modelId, outputFormat, text }) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(
    voiceId,
  )}?output_format=${encodeURIComponent(outputFormat)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({
      text,
      model_id: modelId,
      voice_settings: DEFAULT_VOICE_SETTINGS,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${body.slice(0, 400)}`);
  }

  const arrayBuffer = await res.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

function syncAndValidate() {
  console.log("\nSyncing manifest.json and validating...");
  execFileSync(process.execPath, [path.join(ROOT, "scripts", "sync-audio-manifest.mjs")], {
    stdio: "inherit",
  });
  execFileSync(process.execPath, [path.join(ROOT, "scripts", "validate-audio.mjs")], {
    stdio: "inherit",
  });
}

async function main() {
  loadEnvLocal();
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const force = args.includes("--force");
  const listVoices = args.includes("--list-voices");
  const batchFilter = getArgValue(args, "batch")?.toLowerCase();
  const localeFilter = getArgValue(args, "locale")?.toLowerCase();
  const clipFilter = getArgValue(args, "clip");
  const limitRaw = getArgValue(args, "limit");
  const limit = limitRaw ? Number(limitRaw) : undefined;
  const delayMs = Number(getArgValue(args, "delay") ?? "400");

  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  const modelId = process.env.ELEVENLABS_MODEL_ID?.trim() || DEFAULT_MODEL_ID;
  const outputFormat = process.env.ELEVENLABS_OUTPUT_FORMAT?.trim() || DEFAULT_OUTPUT_FORMAT;
  const explicitVoiceId = process.env.ELEVENLABS_VOICE_ID?.trim();

  if (listVoices) {
    if (!apiKey) {
      console.error("ERROR: Missing ELEVENLABS_API_KEY in .env.local");
      process.exit(1);
    }
    const voices = await fetchVoices(apiKey);
    console.log(`Found ${voices.length} voices in your ElevenLabs account:\n`);
    for (const v of voices) {
      console.log(`  ${v.voice_id}  |  ${v.name}`);
    }
    return;
  }

  const allClips = collectAllClips();
  const filtered = allClips.filter((clip) => {
    if (clip.batchId === "completed" && !force) return false;
    if (batchFilter && clip.batchId !== batchFilter) return false;
    if (localeFilter && clip.locale !== localeFilter) return false;
    if (clipFilter && clip.key !== clipFilter) return false;
    return true;
  });

  const pending = [];
  let skippedExisting = 0;

  for (const clip of filtered) {
    const dest = path.join(ROOT, "public", clip.path.replace(/^\/+/, ""));
    const exists = fs.existsSync(dest) && fs.statSync(dest).size > 0;
    if (exists && !force) {
      skippedExisting++;
      continue;
    }
    if (!clip.text) continue;
    pending.push({ ...clip, dest });
  }

  const queue =
    typeof limit === "number" && Number.isFinite(limit) && limit > 0
      ? pending.slice(0, limit)
      : pending;

  const totalChars = queue.reduce((sum, c) => sum + c.text.length, 0);

  console.log("=== Party Henrik ElevenLabs Batch Generator ===");
  console.log(`Model:             ${modelId}`);
  console.log(`Output format:     ${outputFormat}`);
  console.log(`Voice settings:    stability=${DEFAULT_VOICE_SETTINGS.stability}, similarity_boost=${DEFAULT_VOICE_SETTINGS.similarity_boost}`);
  console.log(`Skipped existing:  ${skippedExisting}`);
  console.log(`Queued to create:  ${queue.length} clips`);
  console.log(`Estimated chars:   ${totalChars.toLocaleString("en-US")} credits`);

  if (queue.length === 0) {
    console.log("\nNothing to generate — all selected clips already exist.");
    return;
  }

  if (dryRun) {
    console.log("\nDRY RUN — zero API calls made, zero credits spent.");
    console.log("First 10 queued clips:");
    for (const clip of queue.slice(0, 10)) {
      console.log(`  - [${clip.batchId}] ${clip.key} (${clip.text.length} chars)`);
    }
    if (queue.length > 10) {
      console.log(`  ... and ${queue.length - 10} more.`);
    }
    return;
  }

  if (!apiKey) {
    console.error("\nERROR: Missing ELEVENLABS_API_KEY.");
    console.error("Create .env.local in the project root (copied from .env.local.example) and add your key.");
    console.error("Never commit or paste your API key into chat.");
    process.exit(1);
  }

  const { voiceId, voiceName } = await resolveVoiceId(apiKey, explicitVoiceId);
  console.log(`Resolved voice:    ${voiceName} (${voiceId})\n`);

  let succeeded = 0;
  let failed = 0;

  for (let i = 0; i < queue.length; i++) {
    const clip = queue[i];
    const progress = `[${String(i + 1).padStart(String(queue.length).length, "0")}/${queue.length}]`;
    process.stdout.write(`${progress} ${clip.key} ... `);

    try {
      const audioBuffer = await generateClipAudio({
        apiKey,
        voiceId,
        modelId,
        outputFormat,
        text: clip.text,
      });

      if (audioBuffer.length < 1000) {
        throw new Error(`Received suspiciously small audio (${audioBuffer.length} bytes)`);
      }

      fs.mkdirSync(path.dirname(clip.dest), { recursive: true });
      fs.writeFileSync(clip.dest, audioBuffer);
      succeeded++;
      console.log(`OK (${Math.round(audioBuffer.length / 1024)} KB)`);
    } catch (err) {
      failed++;
      console.log(`FAILED (${err.message})`);
      // Stop immediately on auth / quota errors so we don't spam failed requests.
      if (/HTTP (401|402|403)/.test(err.message)) {
        console.error("\nStopping early due to authentication or quota error.");
        break;
      }
    }

    if (i < queue.length - 1 && delayMs > 0) {
      await sleep(delayMs);
    }
  }

  console.log(`\nFinished: ${succeeded} generated, ${failed} failed.`);
  if (succeeded > 0) {
    syncAndValidate();
  }
  if (failed > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`\nERROR: ${err.message}`);
  process.exit(1);
});
