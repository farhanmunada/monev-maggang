const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "qwen/qwen3.8-27b";

export const MIN_FORMAL_CHARS = 100;

export const DEFAULT_NO_OBSTACLE_FORMAL =
  "Seluruh rangkaian pelaksanaan tugas berjalan optimal sesuai prosedur tanpa adanya kendala teknis maupun hambatan operasional yang signifikan.";

const CASUAL_OPENERS_RE =
  /^(?:pada\s+hari\s+ini|hari\s+ini|kali\s+ini|pada\s+kesempatan\s+ini|saat\s+ini|sekarang|belajar\s+(?:cara|mengenai|tentang)|saya\s+(?:mempelajari|memahami|belajar|telah)|kami\s+(?:mempelajari|memahami|belajar|telah)|saya|kami|kita|aku)[\s,:-]+/i;

const BANNED_CASUAL_RE =
  /\b(?:hari\s+ini|kali\s+ini|pada\s+kesempatan\s+ini|ternyata|saya|kami|aku|kita|kemudian|lalu|setelah\s+itu|belajar\s+cara|cukup\s+(?:rapi|efisien|mudah|bagus|baik)|seru|asik|kocak|mantap)\b/i;

/**
 * Strips thinking blocks, markdown markers, and casual conversational phrases
 * so AI output remains strictly formal and technical for official work reports.
 */
export function sanitizeFormalText(rawText) {
  if (!rawText || typeof rawText !== "string") return "";

  let cleaned = rawText
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/^["'“”]+|["'“”]+$/g, "")
    .replace(/^(?:[-*•]|\d+\.)\s+/g, "")
    .trim();

  // Strip stacked casual openings (e.g., "Hari ini saya belajar cara ...")
  for (let i = 0; i < 4; i++) {
    const next = cleaned.replace(CASUAL_OPENERS_RE, "").trim();
    if (next === cleaned) break;
    cleaned = next;
  }

  cleaned = cleaned
    .replace(/\b(?:hari\s+ini|kali\s+ini|ternyata)\b[,\s]*/gi, " ")
    .replace(/\b(?:saya|kami|aku|kita)\b\s*/gi, "")
    .replace(/\b(?:kemudian|lalu|setelah\s+itu)[,\s]+/gi, " ")
    .replace(/\bcukup\s+(rapi|efisien|bagus|baik|mudah|sulit|lancar)\b/gi, "$1")
    .replace(/\bdll\b/gi, "dan lain-lain")
    .replace(/\bdsb\b/gi, "dan sebagainya")
    .replace(/\byg\b/gi, "yang")
    .replace(/\bdgn\b/gi, "dengan")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .replace(/[,:;-]+$/g, "")
    .trim();

  if (!cleaned) return "";

  cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  if (!/[.!?]$/.test(cleaned)) {
    cleaned += ".";
  }

  return cleaned;
}

/**
 * Checks whether text still contains disallowed casual or narrative markers.
 */
export function hasCasualMarkers(text) {
  if (!text) return true;
  return BANNED_CASUAL_RE.test(text);
}

/**
 * Guarantees a minimum character length without changing formal technical tone.
 */
export function ensureMinFormalLength(text, extensionClause, minLength = MIN_FORMAL_CHARS) {
  const normalized = sanitizeFormalText(text);
  if (!normalized) return sanitizeFormalText(extensionClause);
  if (normalized.length >= minLength) return normalized;

  const base = normalized.replace(/[.!?]+$/, "").trim();
  const clause = extensionClause.replace(/^[,\s]+|[.!?]+$/g, "").trim();
  let combined = `${base} ${clause}.`;

  if (combined.length < minLength) {
    combined = `${combined.replace(/[.!?]+$/, "")}, guna menjaga konsistensi serta keandalan implementasi sistem.`;
  }

  return sanitizeFormalText(combined);
}

/**
 * Parses JSON content returned by Groq, tolerating optional markdown code fences or <think> tags.
 */
export function parseGroqJson(content) {
  const cleaned = (content || "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/^```(?:json)?\s*|\s*```$/gi, "")
    .trim();

  return JSON.parse(cleaned);
}

/**
 * Sends a chat completion request to the Groq API with consistent error normalization.
 */
export async function callGroqChat({
  apiKey,
  systemPrompt,
  userMessage,
  jsonMode = false,
  temperature = 0.2,
}) {
  const body = {
    model: GROQ_MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage },
    ],
    temperature,
  };

  if (jsonMode) {
    body.response_format = { type: "json_object" };
  }

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = "Gagal memproses AI dengan Groq.";
    try {
      const parsed = JSON.parse(errorText);
      errorMessage = parsed?.error?.message || errorMessage;
    } catch {
      if (errorText) errorMessage = errorText;
    }
    throw new Error(errorMessage);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || "";
}
