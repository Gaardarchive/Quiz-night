import { NextResponse } from "next/server";
import type {
  CustomQuestionDraft,
  CustomQuizDifficulty,
} from "@/lib/customQuizzes";
import type { Locale } from "@/types/quizmaster";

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
  const prompt = typeof raw.prompt === "string" ? raw.prompt.trim() : "";
  if (!prompt) return null;

  const id = `ai-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
  const explanation =
    typeof raw.explanation === "string" ? raw.explanation.trim() : "";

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
          ? String(raw.correctNumber)
          : "",
      numberUnit:
        typeof raw.numberUnit === "string" ? raw.numberUnit.trim() : "",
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
        typeof raw.openAnswer === "string" ? raw.openAnswer.trim() : "",
      explanation,
      source: "ai",
      positionMode: "auto",
    };
  }

  // Default: multiple_choice
  const opts = Array.isArray(raw.options)
    ? raw.options.slice(0, 4).map((o) => String(o ?? "").trim())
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

export async function POST(request: Request) {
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

  let body: GenerateQuizRequest;
  try {
    body = (await request.json()) as GenerateQuizRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const locale: Locale = body.locale === "en" ? "en" : "da";
  const count = Math.max(1, Math.min(20, Math.round(body.count ?? 5)));
  const difficulty: CustomQuizDifficulty =
    body.difficulty === "easy" ||
    body.difficulty === "challenging" ||
    body.difficulty === "expert"
      ? body.difficulty
      : "normal";
  const topic = (body.topic ?? "").trim() || (locale === "da" ? "Blandet almen viden" : "General knowledge");
  const existingPrompts = Array.isArray(body.existingPrompts)
    ? body.existingPrompts.filter((p) => typeof p === "string" && p.trim())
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

  try {
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model,
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: systemPrompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        {
          error: "AI_PROVIDER_ERROR",
          message: `Gemini API returned ${res.status}: ${errText.slice(0, 200)}`,
        },
        { status: 502 },
      );
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const parsed = JSON.parse(text) as { questions?: RawAiQuestion[] };
    const list = Array.isArray(parsed.questions) ? parsed.questions : [];

    const questions = list
      .map((item, idx) => sanitizeAiQuestion(item, idx))
      .filter((item): item is CustomQuestionDraft => item !== null)
      .slice(0, count);

    if (questions.length === 0) {
      return NextResponse.json(
        {
          error: "EMPTY_RESULT",
          message: "AI did not return any usable questions. Try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ questions });
  } catch (err) {
    return NextResponse.json(
      {
        error: "GENERATION_FAILED",
        message: err instanceof Error ? err.message : "Failed to generate quiz.",
      },
      { status: 500 },
    );
  }
}
