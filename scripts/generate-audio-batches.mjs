import fs from "node:fs";
import path from "node:path";

/**
 * Generates clean, copy-paste-ready ElevenLabs Studio batch `.txt` files
 * and `docs/audio/batches/batch-map.json` directly from the approved DA & EN
 * production scripts.
 *
 * Reconciled plan: EXACTLY 10 logical batches covering all 168 recommended clips
 * (84 DA + 84 EN), with `party/da/host/soundCheck` already completed:
 *   DA-01: 19 clips (10 remaining host + 9 framing)
 *   DA-02: 16 clips (fr-q01..fr-q08 prompt & reveal)
 *   DA-03: 16 clips (fr-q09..fr-q16 prompt & reveal)
 *   DA-04: 16 clips (fr-q17..fr-q24 prompt & reveal)
 *   DA-05: 16 clips (fr-q25..fr-q32 prompt & reveal)
 *   EN-01: 20 clips (11 host + 9 framing)
 *   EN-02: 16 clips (fr-q01..fr-q08 prompt & reveal)
 *   EN-03: 16 clips (fr-q09..fr-q16 prompt & reveal)
 *   EN-04: 16 clips (fr-q17..fr-q24 prompt & reveal)
 *   EN-05: 16 clips (fr-q25..fr-q32 prompt & reveal)
 *   Total in batches: 167 remaining + 1 completed = 168 clips (each included exactly once).
 *
 * Strictly offline — zero API calls, zero audio generation, zero credits spent.
 */

const ROOT = process.cwd();
const SCRIPTS = {
  da: path.join(ROOT, "docs", "audio", "party-henrik-production-script-da.md"),
  en: path.join(ROOT, "docs", "audio", "party-henrik-production-script-en.md"),
};
const BATCHES_DIR = path.join(ROOT, "docs", "audio", "batches");
const COMPLETED_KEYS = new Set(["party/da/host/soundCheck"]);

function parseScript(locale, filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split(/\r?\n/);
  const clips = new Map();

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Matches: ### `party/da/host/greeting` ... or ### `party/da/the-friday-regular/intro` ...
    let match = line.match(/^###\s+`(party\/(?:da|en)\/[^`]+)`/);
    let key = match ? match[1] : null;

    if (!key) {
      // Matches: ### `fr-q01-prompt` or ### `fr-q01-reveal`
      match = line.match(/^###\s+`(fr-q\d{2}-(?:prompt|reveal))`/);
      if (match) {
        key = `party/${locale}/the-friday-regular/${match[1]}`;
      }
    }

    if (!key) continue;

    // Collect the blockquote spoken line(s) right below the heading
    const spokenLines = [];
    for (let j = i + 1; j < lines.length; j++) {
      const next = lines[j];
      if (next.startsWith("### ") || next.startsWith("## ")) break;
      if (next.startsWith("> ")) {
        spokenLines.push(next.slice(2).trim());
      } else if (spokenLines.length > 0 && next.trim() === "") {
        break;
      }
    }

    const spokenText = spokenLines.join(" ").replace(/\s+/g, " ").trim();
    if (!spokenText) {
      throw new Error(`Missing spoken text for ${key} in ${filePath}`);
    }

    const relative = key.replace(/^party\//, "");
    const targetPath = `/audio/party/${relative}.mp3`;
    clips.set(key, {
      key,
      locale,
      targetPath,
      fileName: path.basename(targetPath),
      text: spokenText,
    });
  }

  return clips;
}

const HOST_ORDER = [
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

const FRAMING_ORDER = [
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

function questionRangeKeys(locale, startQ, endQ) {
  const keys = [];
  for (let i = startQ; i <= endQ; i++) {
    const qid = `fr-q${String(i).padStart(2, "0")}`;
    keys.push(`party/${locale}/the-friday-regular/${qid}-prompt`);
    keys.push(`party/${locale}/the-friday-regular/${qid}-reveal`);
  }
  return keys;
}

function main() {
  const daClips = parseScript("da", SCRIPTS.da);
  const enClips = parseScript("en", SCRIPTS.en);
  const allClips = new Map([...daClips, ...enClips]);

  const plan = [
    {
      id: "da-01",
      locale: "da",
      label: "Danish — Host, Setup, Audition & Round Framing (soundCheck already done)",
      keys: [
        ...HOST_ORDER.map((k) => `party/da/host/${k}`).filter((k) => !COMPLETED_KEYS.has(k)),
        ...FRAMING_ORDER.map((k) => `party/da/the-friday-regular/${k}`),
      ],
    },
    { id: "da-02", locale: "da", label: "Danish — Round 1 (fr-q01 to fr-q08)", keys: questionRangeKeys("da", 1, 8) },
    { id: "da-03", locale: "da", label: "Danish — Round 2 (fr-q09 to fr-q16)", keys: questionRangeKeys("da", 9, 16) },
    { id: "da-04", locale: "da", label: "Danish — Round 3 (fr-q17 to fr-q24)", keys: questionRangeKeys("da", 17, 24) },
    { id: "da-05", locale: "da", label: "Danish — Round 4 (fr-q25 to fr-q32)", keys: questionRangeKeys("da", 25, 32) },
    {
      id: "en-01",
      locale: "en",
      label: "English — Host, Setup, Audition & Round Framing",
      keys: [
        ...HOST_ORDER.map((k) => `party/en/host/${k}`),
        ...FRAMING_ORDER.map((k) => `party/en/the-friday-regular/${k}`),
      ],
    },
    { id: "en-02", locale: "en", label: "English — Round 1 (fr-q01 to fr-q08)", keys: questionRangeKeys("en", 1, 8) },
    { id: "en-03", locale: "en", label: "English — Round 2 (fr-q09 to fr-q16)", keys: questionRangeKeys("en", 9, 16) },
    { id: "en-04", locale: "en", label: "English — Round 3 (fr-q17 to fr-q24)", keys: questionRangeKeys("en", 17, 24) },
    { id: "en-05", locale: "en", label: "English — Round 4 (fr-q25 to fr-q32)", keys: questionRangeKeys("en", 25, 32) },
  ];

  // Verify uniqueness and exact 168-clip coverage
  const seen = new Set([...COMPLETED_KEYS]);
  for (const batch of plan) {
    for (const key of batch.keys) {
      if (!allClips.has(key)) {
        throw new Error(`Batch ${batch.id} references unknown clip key: ${key}`);
      }
      if (seen.has(key)) {
        throw new Error(`Duplicate clip key detected across batches/completed: ${key}`);
      }
      seen.add(key);
    }
  }

  if (seen.size !== 168) {
    throw new Error(`Expected exactly 168 unique clips accounted for, got ${seen.size}`);
  }

  fs.mkdirSync(BATCHES_DIR, { recursive: true });

  const batchMap = {
    version: 1,
    voice: "Jerry B. - Announcer & Broadcast Voice",
    model: "Eleven v4",
    totalRecommendedClips: 168,
    completedOutsideBatches: [...COMPLETED_KEYS].map((key) => {
      const c = allClips.get(key);
      return { key: c.key, locale: c.locale, path: c.targetPath, fileName: c.fileName };
    }),
    batches: {},
  };

  for (const batch of plan) {
    const items = batch.keys.map((key, idx) => {
      const c = allClips.get(key);
      return {
        index: idx + 1,
        key: c.key,
        locale: c.locale,
        path: c.targetPath,
        fileName: c.fileName,
        text: c.text,
      };
    });

    const txtPath = path.join(BATCHES_DIR, `${batch.id}.txt`);
    const txtContent = items.map((item) => item.text).join("\n\n") + "\n";
    fs.writeFileSync(txtPath, txtContent, "utf8");

    batchMap.batches[batch.id] = {
      id: batch.id,
      locale: batch.locale,
      label: batch.label,
      scriptFile: `docs/audio/batches/${batch.id}.txt`,
      clipCount: items.length,
      clips: items,
    };
  }

  const mapPath = path.join(BATCHES_DIR, "batch-map.json");
  fs.writeFileSync(mapPath, JSON.stringify(batchMap, null, 2) + "\n", "utf8");

  console.log(`Generated ${plan.length} batch files + batch-map.json`);
  for (const batch of plan) {
    console.log(`  - ${batch.id}: ${batch.keys.length} clips (${batch.label})`);
  }
  console.log(`Completed outside batches: ${COMPLETED_KEYS.size} (${[...COMPLETED_KEYS].join(", ")})`);
  console.log(`Total accounted for: ${seen.size} / 168 unique clips`);
}

main();
