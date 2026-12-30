import fs from "node:fs";
import path from "node:path";

/**
 * Validates the Party Henrik audio production setup:
 * 1. Checks `public/audio/manifest.json` structure and clip entries.
 * 2. Verifies every registered clip points to an existing, non-empty audio file.
 * 3. Checks all 168 recommended Party Henrik clips (84 DA + 84 EN) and reports
 *    which are present, registered, missing, or misnamed.
 *
 * Strictly read-only — never calls external APIs, never spends credits, and
 * never creates or modifies audio files.
 */

const ROOT = process.cwd();
const AUDIO_ROOT = path.join(ROOT, "public", "audio");
const MANIFEST_PATH = path.join(AUDIO_ROOT, "manifest.json");

const HOST_CLIPS = [
  "greeting",
  "libraryIntro",
  "setupIntro",
  "soundCheck",
  "curtainUp",
  "auditionLine",
  "roundIntro",
  "thinkingTime",
  "correctAnswer",
  "wrongAnswer",
  "timeUp",
];

const QUIZ_SLUG = "the-friday-regular";
const QUIZ_FRAMING_CLIPS = [
  "intro",
  "r1-intro",
  "r1-summary",
  "r2-intro",
  "r2-summary",
  "r3-intro",
  "r3-summary",
  "r4-intro",
  "final",
];

const QUESTION_COUNT = 32;
const LOCALES = ["da", "en"];

const UNWIRED_OPTIONAL_KEYS = new Set([
  "party/da/the-friday-regular/final",
  "party/en/the-friday-regular/final",
]);

function buildExpectedClips() {
  const expected = [];
  for (const locale of LOCALES) {
    for (const name of HOST_CLIPS) {
      const key = `party/${locale}/host/${name}`;
      expected.push({
        key,
        path: `/audio/party/${locale}/host/${name}.mp3`,
        locale,
        scope: "host",
      });
    }
    for (const name of QUIZ_FRAMING_CLIPS) {
      const key = `party/${locale}/${QUIZ_SLUG}/${name}`;
      expected.push({
        key,
        path: `/audio/party/${locale}/${QUIZ_SLUG}/${name}.mp3`,
        locale,
        scope: QUIZ_SLUG,
      });
    }
    for (let i = 1; i <= QUESTION_COUNT; i++) {
      const qid = `fr-q${String(i).padStart(2, "0")}`;
      for (const part of ["prompt", "reveal"]) {
        const key = `party/${locale}/${QUIZ_SLUG}/${qid}-${part}`;
        expected.push({
          key,
          path: `/audio/party/${locale}/${QUIZ_SLUG}/${qid}-${part}.mp3`,
          locale,
          scope: QUIZ_SLUG,
        });
      }
    }
  }
  return expected;
}

function listFilesRecursive(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(full));
    } else if (entry.name.toLowerCase().endsWith(".mp3")) {
      results.push(full);
    }
  }
  return results;
}

function main() {
  const args = new Set(process.argv.slice(2));
  const strict = args.has("--strict");
  const expected = buildExpectedClips();
  const expectedByKey = new Map(expected.map((item) => [item.key, item]));

  console.log("=== Quiz Night Audio Validator (Party Henrik) ===");
  console.log(`Expected recommended clips: ${expected.length} (${expected.length / 2} DA + ${expected.length / 2} EN)`);

  // 1. Validate manifest.json syntax & schema
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error(`ERROR: Missing manifest file at ${MANIFEST_PATH}`);
    process.exit(1);
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  } catch (err) {
    console.error(`ERROR: Invalid JSON in public/audio/manifest.json: ${err.message}`);
    process.exit(1);
  }

  const errors = [];
  const warnings = [];

  if (manifest.version !== 1) {
    errors.push(`Expected manifest.version === 1, got ${JSON.stringify(manifest.version)}`);
  }
  if (!manifest.clips || typeof manifest.clips !== "object" || Array.isArray(manifest.clips)) {
    errors.push("manifest.clips must be a JSON object mapping clipKey -> { path, ... }");
    manifest.clips = {};
  }

  const manifestKeys = Object.keys(manifest.clips);
  let validRegistered = 0;

  // 2. Check every entry currently registered in manifest.json
  for (const key of manifestKeys) {
    const entry = manifest.clips[key];
    if (!entry || typeof entry !== "object" || typeof entry.path !== "string" || !entry.path.trim()) {
      errors.push(`Invalid entry for "${key}": missing non-empty "path" string`);
      continue;
    }

    if (!/^party\/(da|en)\//.test(key)) {
      warnings.push(`Non-Party or unusual clipKey in manifest: "${key}"`);
    } else if (!expectedByKey.has(key)) {
      warnings.push(`Unknown clipKey in manifest (not in 168 recommended list): "${key}"`);
    }

    if (!/^https?:\/\//i.test(entry.path)) {
      const normalized = entry.path.startsWith("/") ? entry.path.slice(1) : entry.path;
      const diskPath = path.join(ROOT, "public", normalized);
      if (!fs.existsSync(diskPath)) {
        errors.push(`Manifest entry "${key}" points to missing file: public/${normalized}`);
        continue;
      }
      const stat = fs.statSync(diskPath);
      if (stat.size === 0) {
        errors.push(`Manifest entry "${key}" points to empty (0 byte) file: public/${normalized}`);
        continue;
      }
      const expectedItem = expectedByKey.get(key);
      if (expectedItem && entry.path !== expectedItem.path) {
        warnings.push(
          `Path mismatch for "${key}": manifest has "${entry.path}", recommended is "${expectedItem.path}"`,
        );
      }
    }

    validRegistered++;
  }

  // 3. Check MP3 files present on disk vs manifest.json
  const diskMp3s = listFilesRecursive(AUDIO_ROOT);
  const registeredPaths = new Set(
    Object.values(manifest.clips)
      .filter((entry) => entry && typeof entry.path === "string" && !/^https?:\/\//i.test(entry.path))
      .map((entry) => path.normalize(path.join(ROOT, "public", entry.path.replace(/^\/+/, "")))),
  );

  for (const file of diskMp3s) {
    if (!registeredPaths.has(path.normalize(file))) {
      const rel = path.relative(ROOT, file).replace(/\\/g, "/");
      warnings.push(`Unregistered MP3 on disk (not listed in manifest.json): ${rel}`);
    }
  }

  // 4. Coverage report across all 168 recommended clips
  const missingDa = [];
  const missingEn = [];
  for (const item of expected) {
    if (!manifest.clips[item.key]) {
      if (item.locale === "da") missingDa.push(item.key);
      else missingEn.push(item.key);
    }
  }

  console.log("");
  console.log(`Manifest entries:   ${manifestKeys.length} (${validRegistered} valid)`);
  console.log(`MP3 files on disk:  ${diskMp3s.length}`);
  console.log(`Missing DA clips:   ${missingDa.length} / ${expected.length / 2}`);
  console.log(`Missing EN clips:   ${missingEn.length} / ${expected.length / 2}`);

  const wiredMissing = [...missingDa, ...missingEn].filter((k) => !UNWIRED_OPTIONAL_KEYS.has(k));
  const pendingWireMissing = [...missingDa, ...missingEn].filter((k) => UNWIRED_OPTIONAL_KEYS.has(k));
  console.log(`Wired & missing:    ${wiredMissing.length} / 166`);
  console.log(`Unwired (final):    ${pendingWireMissing.length} / 2`);

  if (warnings.length > 0) {
    console.log("");
    console.log(`Warnings (${warnings.length}):`);
    for (const w of warnings) console.log(`  - ${w}`);
  }

  if (errors.length > 0) {
    console.log("");
    console.error(`Errors (${errors.length}):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  if (strict && wiredMissing.length > 0) {
    console.error("");
    console.error(`STRICT MODE FAILED: ${wiredMissing.length} wired clips still missing from manifest.json.`);
    for (const key of wiredMissing.slice(0, 20)) console.error(`  - ${key}`);
    if (wiredMissing.length > 20) {
      console.error(`  ... and ${wiredMissing.length - 20} more.`);
    }
    process.exit(1);
  }

  console.log("");
  if (manifestKeys.length === 0) {
    console.log("OK: Manifest structure is valid and ready for your first ElevenLabs MP3 batch.");
  } else if (wiredMissing.length === 0) {
    console.log("OK: All 166 wired Party Henrik clips are registered and verified on disk.");
  } else {
    console.log("OK: All registered entries are valid. Missing clips will fall back to Web Speech until added.");
  }
}

main();
