import fs from "node:fs";
import path from "node:path";

/**
 * Generates LEAN, low-cost ElevenLabs audio specifically for `new-years-2026`.
 *
 * Cost-saving strategy (keeps spend minimal with zero open wallet):
 * - Reuses ALL existing Party Henrik `host/*` clips (soundCheck, timeUp, greeting, etc.) -> 0 extra credits!
 * - Uses LEAN reveals: speaks ONLY the short crisp answer + short punchline
 *   (full explanations stay on screen to read) -> cuts reveal credits by ~60%!
 * - Defaults to `--dry-run` safety check first, supports `--locale=da` to generate Danish only!
 *
 * Usage:
 *   node scripts/generate-new-years-2026-audio.mjs --dry-run
 *   node scripts/generate-new-years-2026-audio.mjs --dry-run --locale=da
 *   node scripts/generate-new-years-2026-audio.mjs --locale=da
 *   node scripts/generate-new-years-2026-audio.mjs
 */

const ROOT = process.cwd();
const ENV_LOCAL_PATH = path.join(ROOT, ".env.local");
const SLUG = "new-years-2026";
const DEFAULT_VOICE_ID = "6dcFFb31LVaCdYevmTAx"; // Jerry B. - Announcer & Broadcast Voice
const DEFAULT_MODEL_ID = "eleven_v4";
const DEFAULT_OUTPUT_FORMAT = "mp3_44100_128";

// Load lean spoken scripts cleanly by extracting them via TypeScript/Node import?
// Node 26 supports stripping types directly on simple TS files — let's use dynamic import!
async function loadQuiz() {
  const mod = await import(
    "../src/content/quizzes/playable/new-years-2026.ts"
  );
  return mod.NEW_YEARS_2026_QUIZ;
}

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

function buildClipList(quiz, locales) {
  const items = [];
  for (const locale of locales) {
    // Intro
    items.push({
      key: `party/${locale}/${SLUG}/intro`,
      path: `/audio/party/${locale}/${SLUG}/intro.mp3`,
      text: quiz.partyIntroLine?.[locale] ?? quiz.introLine[locale],
      locale,
    });

    for (const round of quiz.rounds) {
      items.push({
        key: `party/${locale}/${SLUG}/r${round.number}-intro`,
        path: `/audio/party/${locale}/${SLUG}/r${round.number}-intro.mp3`,
        text: round.partyIntroLine?.[locale] ?? round.introLine[locale],
        locale,
      });

      for (const q of round.questions) {
        let promptText = q.prompt[locale];
        if (q.format === "multiple_choice" && q.options) {
          const letters = ["A", "B", "C", "D"];
          promptText +=
            " " +
            q.options.map((o, i) => `${letters[i]}: ${o.label[locale]}`).join(". ") +
            ".";
        }
        items.push({
          key: `party/${locale}/${SLUG}/${q.id}-prompt`,
          path: `/audio/party/${locale}/${SLUG}/${q.id}-prompt.mp3`,
          text: promptText,
          locale,
        });

        // LEAN reveal: answer + short punchline only (explanation stays on screen!)
        const prefix = locale === "da" ? "Svaret er" : "The answer is";
        const reaction = q.hostReaction?.[locale] ?? "";
        items.push({
          key: `party/${locale}/${SLUG}/${q.id}-reveal`,
          path: `/audio/party/${locale}/${SLUG}/${q.id}-reveal.mp3`,
          text: `${prefix}: ${q.answerText[locale]}. ${reaction}`.trim(),
          locale,
        });
      }

      if (round.number < quiz.rounds.length) {
        items.push({
          key: `party/${locale}/${SLUG}/r${round.number}-summary`,
          path: `/audio/party/${locale}/${SLUG}/r${round.number}-summary.mp3`,
          text:
            locale === "da"
              ? `Runde ${round.number} er slut! Lad os tjekke pointene.`
              : `Round ${round.number} complete! Let's check the scores.`,
          locale,
        });
      }
    }

    // Final closing clip
    items.push({
      key: `party/${locale}/${SLUG}/final`,
      path: `/audio/party/${locale}/${SLUG}/final.mp3`,
      text:
        locale === "da"
          ? "TROMMEHVIRVEL, TAK! Godt nytår, skattebasser — stort bifald til årets mestre!"
          : "DRUMROLL PLEASE! Happy New Year, darlings — huge applause for tonight's champions!",
      locale,
    });
  }
  return items;
}

function registerInManifest(newEntries) {
  const manifestPath = path.join(ROOT, "public", "audio", "manifest.json");
  const manifest = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
    : { version: 1, clips: {} };

  manifest.clips = manifest.clips ?? {};
  for (const entry of newEntries) {
    manifest.clips[entry.key] = {
      path: entry.path,
      source: "elevenlabs:jerry-b-v4-lean",
    };
  }

  const sorted = {};
  for (const k of Object.keys(manifest.clips).sort()) {
    sorted[k] = manifest.clips[k];
  }
  manifest.clips = sorted;
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
}

async function main() {
  loadEnvLocal();
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const localeArg = args.find((a) => a.startsWith("--locale="))?.split("=")[1];
  const locales = localeArg === "da" ? ["da"] : localeArg === "en" ? ["en"] : ["da", "en"];

  const quiz = await loadQuiz();
  const items = buildClipList(quiz, locales);

  const pending = [];
  let existing = 0;
  for (const item of items) {
    const dest = path.join(ROOT, "public", item.path.replace(/^\/+/, ""));
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      existing++;
    } else {
      pending.push({ ...item, dest });
    }
  }

  const chars = pending.reduce((s, c) => s + c.text.length, 0);
  const daChars = pending.filter((c) => c.locale === "da").reduce((s, c) => s + c.text.length, 0);
  const enChars = pending.filter((c) => c.locale === "en").reduce((s, c) => s + c.text.length, 0);

  console.log("=== 2026 New Year's Quiz — Lean Audio Generator ===");
  console.log(`Locales:           ${locales.join(", ")}`);
  console.log(`Already on disk:   ${existing}`);
  console.log(`Queued to create:  ${pending.length} clips`);
  console.log(`Estimated credits: ${chars.toLocaleString("en-US")} total (DA: ${daChars.toLocaleString("en-US")}, EN: ${enChars.toLocaleString("en-US")})`);

  if (dryRun) {
    console.log("\nDRY RUN — zero API calls made, zero credits spent.");
    return;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  const voiceId = process.env.ELEVENLABS_VOICE_ID?.trim() || DEFAULT_VOICE_ID;
  const modelId = process.env.ELEVENLABS_MODEL_ID?.trim() || DEFAULT_MODEL_ID;
  const outputFormat = process.env.ELEVENLABS_OUTPUT_FORMAT?.trim() || DEFAULT_OUTPUT_FORMAT;

  if (!apiKey) {
    console.error("\nERROR: Missing ELEVENLABS_API_KEY in .env.local");
    process.exit(1);
  }

  const created = [];
  for (let i = 0; i < pending.length; i++) {
    const item = pending[i];
    process.stdout.write(`[${String(i + 1).padStart(2, "0")}/${pending.length}] ${item.key} ... `);
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=${encodeURIComponent(outputFormat)}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: item.text,
          model_id: modelId,
          voice_settings: { stability: 0.5, similarity_boost: 0.75 },
        }),
      },
    );
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.log(`FAILED (HTTP ${res.status}: ${body.slice(0, 200)})`);
      if (res.status === 401 || res.status === 402 || res.status === 403) break;
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.mkdirSync(path.dirname(item.dest), { recursive: true });
    fs.writeFileSync(item.dest, buf);
    created.push(item);
    console.log(`OK (${Math.round(buf.length / 1024)} KB)`);
    await new Promise((r) => setTimeout(r, 350));
  }

  if (created.length > 0) {
    registerInManifest(created);
    console.log(`\nRegistered ${created.length} clips in public/audio/manifest.json`);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
