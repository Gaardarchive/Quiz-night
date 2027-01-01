import { NextResponse } from "next/server";
import type {
  CustomQuestionDraft,
  CustomQuizDifficulty,
} from "@/lib/customQuizzes";
import type { Locale } from "@/types/quizmaster";

export const maxDuration = 25;

// Hard caps to protect API quota & wallet from abuse.
const MAX_BODY_BYTES = 16 * 1024;
const MAX_TOPIC_LENGTH = 120;
const MAX_QUESTIONS = 20;
const MAX_EXISTING_PROMPTS = 20;
const MAX_EXISTING_PROMPT_LENGTH = 200;
const GEMINI_TIMEOUT_MS = 18_000;

// In-memory rate-limiting (stops rapid spam/bots per warm serverless instance).
const PER_IP_PER_MINUTE = 5;
const PER_IP_PER_HOUR = 20;
const DEFAULT_DAILY_INSTANCE_CAP = 250;
const ONE_MINUTE_MS = 60_000;
const ONE_HOUR_MS = 60 * 60_000;
const ONE_DAY_MS = 24 * 60 * 60_000;

const ALLOWED_HOST_SUFFIXES = [
  "gaardarchive.dk",
  "gaardarchive.com",
  "gaardarchive.eu",
  ".vercel.app",
];

const ipHits = new Map<string, number[]>();
let dailyHits: number[] = [];

function getClientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    // Allow direct calls only during local development.
    return process.env.NODE_ENV !== "production";
  }

  try {
    const { hostname } = new URL(origin);
    const reqHost = request.headers.get("host")?.split(":")[0];
    if (reqHost && hostname === reqHost) return true;
    if (hostname === "localhost" || hostname === "127.0.0.1") return true;
    return ALLOWED_HOST_SUFFIXES.some((suffix) =>
      suffix.startsWith(".")
        ? hostname.endsWith(suffix)
        : hostname === suffix || hostname.endsWith(`.${suffix}`),
    );
  } catch {
    return false;
  }
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();

  // Prune global daily window
  dailyHits = dailyHits.filter((ts) => now - ts < ONE_DAY_MS);
  const dailyCap = Math.max(
    1,
    Number(process.env.AI_DAILY_LIMIT) || DEFAULT_DAILY_INSTANCE_CAP,
  );
  if (dailyHits.length >= dailyCap) {
    return { allowed: false, retryAfterSec: 3600 };
  }

  // Prune stale IPs periodically so memory stays bounded
  if (ipHits.size > 500) {
    for (const [key, list] of ipHits.entries()) {
      const fresh = list.filter((ts) => now - ts < ONE_HOUR_MS);
      if (fresh.length === 0) ipHits.delete(key);
      else ipHits.set(key, fresh);
    }
  }

  const hits = (ipHits.get(ip) ?? []).filter((ts) => now - ts < ONE_HOUR_MS);
  const lastMinute = hits.filter((ts) => now - ts < ONE_MINUTE_MS);

  if (lastMinute.length >= PER_IP_PER_MINUTE) {
    const oldest = lastMinute[0];
    const retryAfterSec = Math.max(1, Math.ceil((ONE_MINUTE_MS - (now - oldest)) / 1000));
    return { allowed: false, retryAfterSec };
  }

  if (hits.length >= PER_IP_PER_HOUR) {
    const oldest = hits[0];
    const retryAfterSec = Math.max(60, Math.ceil((ONE_HOUR_MS - (now - oldest)) / 1000));
    return { allowed: false, retryAfterSec };
  }

  hits.push(now);
  ipHits.set(ip, hits);
  dailyHits.push(now);
  return { allowed: true };
}

interface GenerateQuizRequest {
  topic?: string;
  count?: number;
  difficulty?: CustomQuizDifficulty;
  locale?: Locale;
  existingPrompts?: string[];
}

const DIFFICULTY_GUIDANCE: Record<CustomQuizDifficulty, string> = {
  easy: "Easy, fun, accessible crowd-pleasers that most adults know.",
  normal: "Balanced pub-quiz difficulty — clever but very fair.",
  challenging: "Challenging trivia that rewards attentive knowledge.",
  expert: "Deep expert-level trivia for true enthusiasts.",
};

interface RawAiQuestion {
  format?: string;
  prompt?: string;
  options?: string[];
  correctOptionIndex?: number;
  correctBoolean?: boolean;
  correctNumber?: number | string;
  numberUnit?: string;
  openAnswer?: string;
  explanation?: string;
}

function sanitizeAiQuestion(
  raw: RawAiQuestion,
  idx: number,
): CustomQuestionDraft | null {
  const prompt = typeof raw.prompt === "string" ? raw.prompt.trim().slice(0, 300) : "";
  if (!prompt) return null;

  const id = `ai-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
  const explanation =
    typeof raw.explanation === "string" ? raw.explanation.trim().slice(0, 320) : "";

  const fmt = raw.format;
  if (fmt === "true_false") {
    return {
      id,
      format: "true_false",
      prompt,
      options: ["", "", "", ""],
      correctOptionIndex: 0,
      correctBoolean: Boolean(raw.correctBoolean),
      correctNumber: "",
      numberUnit: "",
      openAnswer: "",
      explanation,
      source: "ai",
      positionMode: "auto",
    };
  }

  if (fmt === "numerical") {
    return {
      id,
      format: "numerical",
      prompt,
      options: ["", "", "", ""],
      correctOptionIndex: 0,
      correctBoolean: true,
      correctNumber:
        raw.correctNumber !== undefined && raw.correctNumber !== null
          ? String(raw.correctNumber).slice(0, 32)
          : "",
      numberUnit:
        typeof raw.numberUnit === "string" ? raw.numberUnit.trim().slice(0, 32) : "",
      openAnswer: "",
      explanation,
      source: "ai",
      positionMode: "auto",
    };
  }

  if (fmt === "open_answer") {
    return {
      id,
      format: "open_answer",
      prompt,
      options: ["", "", "", ""],
      correctOptionIndex: 0,
      correctBoolean: true,
      correctNumber: "",
      numberUnit: "",
      openAnswer:
        typeof raw.openAnswer === "string" ? raw.openAnswer.trim().slice(0, 120) : "",
      explanation,
      source: "ai",
      positionMode: "auto",
    };
  }

  // Default: multiple_choice
  const opts = Array.isArray(raw.options)
    ? raw.options.slice(0, 4).map((o) => String(o ?? "").trim().slice(0, 160))
    : ["", "", "", ""];
  while (opts.length < 4) opts.push("");
  const correctIdx =
    typeof raw.correctOptionIndex === "number" &&
    raw.correctOptionIndex >= 0 &&
    raw.correctOptionIndex <= 3
      ? (raw.correctOptionIndex as 0 | 1 | 2 | 3)
      : 0;

  return {
    id,
    format: "multiple_choice",
    prompt,
    options: opts as [string, string, string, string],
    correctOptionIndex: correctIdx,
    correctBoolean: true,
    correctNumber: "",
    numberUnit: "",
    openAnswer: "",
    explanation,
    source: "ai",
    positionMode: "auto",
  };
}

function stripJsonFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
  }
  return trimmed;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      {
        error: "FORBIDDEN_ORIGIN",
        message: "Requests must come from the quiz app.",
      },
      { status: 403 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      {
        error: "PAYLOAD_TOO_LARGE",
        message: "Request body is too large.",
      },
      { status: 413 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: "AI_NOT_CONFIGURED",
        message:
          "Add GEMINI_API_KEY to .env.local (free key from Google AI Studio) and restart the server.",
      },
      { status: 503 },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      {
        error: "PAYLOAD_TOO_LARGE",
        message: "Request body is too large.",
      },
      { status: 413 },
    );
  }

  let body: GenerateQuizRequest;
  try {
    body = JSON.parse(rawBody) as GenerateQuizRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const locale: Locale = body.locale === "en" ? "en" : "da";

  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "RATE_LIMITED",
        message:
          locale === "da"
            ? "Du har lavet mange quizzer på kort tid — vent lige et øjeblik og prøv igen."
            : "Too many quizzes created in a short time — please wait a moment and try again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSec ?? 60),
        },
      },
    );
  }

  const count = Math.max(
    1,
    Math.min(MAX_QUESTIONS, Math.round(Number(body.count) || 5)),
  );
  const difficulty: CustomQuizDifficulty =
    body.difficulty === "easy" ||
    body.difficulty === "challenging" ||
    body.difficulty === "expert"
      ? body.difficulty
      : "normal";
  const rawTopic = typeof body.topic === "string" ? body.topic.trim() : "";
  const topic =
    rawTopic.slice(0, MAX_TOPIC_LENGTH) ||
    (locale === "da" ? "Blandet almen viden" : "General knowledge");

  const existingPrompts = Array.isArray(body.existingPrompts)
    ? body.existingPrompts
        .filter((p): p is string => typeof p === "string" && p.trim().length > 0)
        .slice(0, MAX_EXISTING_PROMPTS)
        .map((p) => p.trim().slice(0, MAX_EXISTING_PROMPT_LENGTH))
    : [];

  const langName = locale === "da" ? "Danish" : "English";
  const avoidBlock =
    existingPrompts.length > 0
      ? `\nDo NOT repeat or closely overlap with these existing questions:\n${existingPrompts
          .map((p, i) => `- ${i + 1}. ${p}`)
          .join("\n")}`
      : "";

  const systemPrompt = `You are a sharp, witty TV pub-quiz writer.
Generate EXACTLY ${count} verified, factually accurate, entertaining quiz questions in ${langName}.
Topic / occasion: "${topic}".
Difficulty: ${difficulty} — ${DIFFICULTY_GUIDANCE[difficulty]}
Mix formats thoughtfully across the questions (mostly "multiple_choice", plus some "true_false", "numerical", and "open_answer").
Include a short, surprising 1-sentence fun fact in "explanation" for every question.
For "multiple_choice", always include exactly 4 options and set "correctOptionIndex" (0, 1, 2, or 3).
For "true_false", set "correctBoolean" (true or false).
For "numerical", set "correctNumber" (a plain number) and optional "numberUnit".
For "open_answer", set "openAnswer" (a concise 1–3 word canonical answer).${avoidBlock}

Return ONLY a valid JSON object matching:
{"questions": [ { "format": "...", "prompt": "...", "options": ["..."], "correctOptionIndex": 0, "correctBoolean": true, "correctNumber": 0, "numberUnit": "", "openAnswer": "", "explanation": "..." } ]}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

  try {
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model,
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const maxOutputTokens = Math.min(4096, count * 220 + 256);

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: systemPrompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.7,
          maxOutputTokens,
        },
      }),
    });

    if (!res.ok) {
      console.error(`Gemini API error: status=${res.status}`);
      if (res.status === 429) {
        return NextResponse.json(
          {
            error: "AI_QUOTA_REACHED",
            message:
              locale === "da"
                ? "AI-kvoten er midlertidigt ramt — prøv igen om lidt."
                : "AI quota temporarily reached — please try again shortly.",
          },
          { status: 429 },
        );
      }
      return NextResponse.json(
        {
          error: "AI_PROVIDER_ERROR",
          message:
            locale === "da"
              ? "AI-tjenesten svarede ikke som forventet — prøv igen."
              : "The AI service did not respond as expected — please try again.",
        },
        { status: 502 },
      );
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const parsed = JSON.parse(stripJsonFences(rawText)) as {
      questions?: RawAiQuestion[];
    };
    const list = Array.isArray(parsed.questions) ? parsed.questions : [];

    const questions = list
      .map((item, idx) => sanitizeAiQuestion(item, idx))
      .filter((item): item is CustomQuestionDraft => item !== null)
      .slice(0, count);

    if (questions.length === 0) {
      return NextResponse.json(
        {
          error: "EMPTY_RESULT",
          message:
            locale === "da"
              ? "AI’en returnerede ingen brugbare spørgsmål — prøv igen."
              : "AI did not return any usable questions. Try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ questions });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return NextResponse.json(
        {
          error: "AI_TIMEOUT",
          message:
            locale === "da"
              ? "AI’en tog for lang tid — prøv med lidt færre spørgsmål."
              : "AI timed out — please try again with fewer questions.",
        },
        { status: 504 },
      );
    }
    console.error("generate-quiz error:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      {
        error: "GENERATION_FAILED",
        message:
          locale === "da"
            ? "Kunne ikke generere quizzen lige nu — prøv igen."
            : "Failed to generate quiz right now — please try again.",
      },
      { status: 500 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
