import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/**
 * Imports a batch of ElevenLabs Studio exported MP3s into `public/audio/party/`,
 * renames them to match exact Quiz Night clipKeys, syncs `manifest.json`, and
 * runs `validate-audio.mjs`.
 *
 * OPTION A (Preferred — numbered MP3s or extracted ZIP folder):
 *   node scripts/import-audio-batch.mjs da-02 path/to/folder
 *   (or drop MP3s inside `audio-inbox/da-02/` and run: `node scripts/import-audio-batch.mjs da-02`)
 *
 * OPTION B (Optional — single combined MP3 split automatically on silence via local ffmpeg):
 *   node scripts/import-audio-batch.mjs da-02 path/to/batch.mp3 --split
 *   Optional flags:
 *     --noise=-35dB       Silence threshold (default: -35dB)
 *     --min-silence=0.75  Minimum pause duration between clips in seconds (default: 0.75)
 *     --dry-run           Preview mappings without copying files or modifying manifest
 *
 * Zero external APIs, zero credits spent.
 */

const ROOT = process.cwd();
const BATCH_MAP_PATH = path.join(ROOT, "docs", "audio", "batches", "batch-map.json");
const INBOX_ROOT = path.join(ROOT, "audio-inbox");

function usage() {
  console.log(`
Usage:
  Option A (folder of numbered MP3s — preferred):
    node scripts/import-audio-batch.mjs <batch-id> [folder-path] [--dry-run]

  Option B (single combined MP3 split on silence via ffmpeg):
    node scripts/import-audio-batch.mjs <batch-id> <combined.mp3> --split [--noise=-35dB] [--min-silence=0.75] [--dry-run]

Available batch IDs:
  da-01, da-02, da-03, da-04, da-05, en-01, en-02, en-03, en-04, en-05
`);
}

function naturalSort(a, b) {
  return path.basename(a).localeCompare(path.basename(b), undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

function hasFfmpeg() {
  const res = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  return res.status === 0;
}

function splitCombinedMp3(inputFile, expectedCount, noiseDb, minSilence, tempDir) {
  if (!hasFfmpeg()) {
    throw new Error(
      "Option B requires `ffmpeg`, which is not installed on this computer.\n" +
        "Either use Option A (ElevenLabs Studio chapter ZIP / individual MP3s),\n" +
        "or install ffmpeg locally with: winget install Gyan.FFmpeg",
    );
  }

  // Detect silence intervals
  const detect = spawnSync(
    "ffmpeg",
    [
      "-i",
      inputFile,
      "-af",
      `silencedetect=noise=${noiseDb}:d=${minSilence}`,
      "-f",
      "null",
      "-",
    ],
    { encoding: "utf8" },
  );

  const stderr = detect.stderr ?? "";
  const durationMatch = stderr.match(/Duration:\s+(\d+):(\d+):(\d+(?:\.\d+)?)/);
  const totalDuration = durationMatch
    ? Number(durationMatch[1]) * 3600 +
      Number(durationMatch[2]) * 60 +
      Number(durationMatch[3])
    : null;

  if (!totalDuration) {
    throw new Error(`Could not determine duration of ${inputFile}`);
  }

  const silences = [];
  let pendingStart = null;
  for (const line of stderr.split(/\r?\n/)) {
    const startM = line.match(/silence_start:\s*([0-9.]+)/);
    if (startM) pendingStart = Number(startM[1]);
    const endM = line.match(/silence_end:\s*([0-9.]+)/);
    if (endM && pendingStart !== null) {
      silences.push({ start: pendingStart, end: Number(endM[1]) });
      pendingStart = null;
    }
  }

  // Convert silence regions into speech segments
  const segments = [];
  let cursor = 0;
  for (const s of silences) {
    if (s.start - cursor > 0.2) {
      segments.push({ start: cursor, end: s.start });
    }
    cursor = s.end;
  }
  if (totalDuration - cursor > 0.2) {
    segments.push({ start: cursor, end: totalDuration });
  }

  if (segments.length !== expectedCount) {
    throw new Error(
      `Silence split found ${segments.length} segments, but this batch expects ${expectedCount} clips.\n` +
        `Try adjusting --min-silence (current: ${minSilence}) or --noise (current: ${noiseDb}),\n` +
        `or use Option A (individual MP3s from ElevenLabs Studio).`,
    );
  }

  fs.mkdirSync(tempDir, { recursive: true });
  const outputFiles = [];

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const padStart = Math.max(0, seg.start - 0.08);
    const padEnd = Math.min(totalDuration, seg.end + 0.12);
    const outFile = path.join(tempDir, `${String(i + 1).padStart(2, "0")}.mp3`);

    execFileSync(
      "ffmpeg",
      [
        "-y",
        "-i",
        inputFile,
        "-ss",
        padStart.toFixed(3),
        "-to",
        padEnd.toFixed(3),
        "-ar",
        "44100",
        "-b:a",
        "128k",
        outFile,
      ],
      { stdio: "ignore" },
    );
    outputFiles.push(outFile);
  }

  return outputFiles;
}

function main() {
  const rawArgs = process.argv.slice(2);
  const positional = rawArgs.filter((a) => !a.startsWith("--"));
  const flags = new Set(rawArgs.filter((a) => a.startsWith("--")));
  const flagValue = (name, fallback) => {
    const found = rawArgs.find((a) => a.startsWith(`--${name}=`));
    return found ? found.slice(name.length + 3) : fallback;
  };

  if (positional.length === 0 || flags.has("--help")) {
    usage();
    process.exit(flags.has("--help") ? 0 : 1);
  }

  const batchId = positional[0].toLowerCase();
  const isSplit = flags.has("--split");
  const isDryRun = flags.has("--dry-run");
  const noiseDb = flagValue("noise", "-35dB");
  const minSilence = flagValue("min-silence", "0.75");

  const batchMap = JSON.parse(fs.readFileSync(BATCH_MAP_PATH, "utf8"));
  const batch = batchMap.batches[batchId];
  if (!batch) {
    console.error(`ERROR: Unknown batch ID "${batchId}".`);
    usage();
    process.exit(1);
  }

  const inputPath = positional[1]
    ? path.resolve(positional[1])
    : path.join(INBOX_ROOT, batchId);

  if (!fs.existsSync(inputPath)) {
    console.error(`ERROR: Input path not found: ${inputPath}`);
    console.error(`Create the folder and place your exported MP3s there, then run again.`);
    process.exit(1);
  }

  let sourceFiles = [];
  let tempDir = null;

  if (isSplit) {
    const stat = fs.statSync(inputPath);
    if (!stat.isFile()) {
      console.error(`ERROR: With --split, input must be a single MP3 file: ${inputPath}`);
      process.exit(1);
    }
    tempDir = path.join(ROOT, ".tmp-audio-split", batchId);
    console.log(`Splitting ${path.basename(inputPath)} into ${batch.clipCount} clips...`);
    sourceFiles = splitCombinedMp3(inputPath, batch.clipCount, noiseDb, minSilence, tempDir);
  } else {
    const stat = fs.statSync(inputPath);
    if (!stat.isDirectory()) {
      console.error(`ERROR: Expected a directory of MP3 files for Option A (or pass --split for a single MP3).`);
      process.exit(1);
    }
    sourceFiles = fs
      .readdirSync(inputPath)
      .filter((name) => name.toLowerCase().endsWith(".mp3"))
      .map((name) => path.join(inputPath, name))
      .sort(naturalSort);

    if (sourceFiles.length !== batch.clipCount) {
      console.error(
        `ERROR: Batch "${batchId}" expects ${batch.clipCount} MP3 files, found ${sourceFiles.length} in ${inputPath}.`,
      );
      console.error("Make sure the folder contains ONLY the MP3 files for this batch, in playback order.");
      process.exit(1);
    }
  }

  console.log(`\n=== Importing Batch ${batchId} (${batch.clipCount} clips) ===`);
  for (let i = 0; i < batch.clips.length; i++) {
    const clip = batch.clips[i];
    const srcFile = sourceFiles[i];
    const destFile = path.join(ROOT, "public", clip.path.replace(/^\/+/, ""));
    console.log(
      `  [${String(i + 1).padStart(2, "0")}] ${path.basename(srcFile)} -> public${clip.path}`,
    );

    if (!isDryRun) {
      fs.mkdirSync(path.dirname(destFile), { recursive: true });
      fs.copyFileSync(srcFile, destFile);
    }
  }

  if (tempDir && fs.existsSync(tempDir)) {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }

  if (isDryRun) {
    console.log("\nDRY RUN complete — no files copied, manifest untouched.");
    return;
  }

  console.log("\nSyncing manifest.json and validating...");
  execFileSync(process.execPath, [path.join(ROOT, "scripts", "sync-audio-manifest.mjs")], {
    stdio: "inherit",
  });
  execFileSync(process.execPath, [path.join(ROOT, "scripts", "validate-audio.mjs")], {
    stdio: "inherit",
  });
}

main();
