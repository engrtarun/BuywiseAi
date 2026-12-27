import { env } from "@/lib/env";

export interface QwenMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface ResolvedEndpoint {
  baseUrl: string;
  model: string;
  expiresAt: number;
}

const DEFAULT_ENDPOINT_URL =
  "https://raw.githubusercontent.com/researchtarundilwal/server-Qwen2.5Coder/live/endpoint.json";
const DEFAULT_MODEL = "qwen2.5-coder:7b";
const ENDPOINT_CACHE_MS = 60_000;

let cachedEndpoint: ResolvedEndpoint | null = null;

function cleanUrl(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return trimmed.endsWith("/v1") ? trimmed : `${trimmed}/v1`;
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function resolveEndpoint(forceRefresh = false): Promise<{ baseUrl: string; model: string }> {
  const explicitBaseUrl = cleanUrl(env.QWEN_BASE_URL);
  if (explicitBaseUrl) {
    return { baseUrl: explicitBaseUrl, model: env.QWEN_MODEL || DEFAULT_MODEL };
  }

  if (!forceRefresh && cachedEndpoint && cachedEndpoint.expiresAt > Date.now()) {
    return { baseUrl: cachedEndpoint.baseUrl, model: cachedEndpoint.model };
  }

  const endpointUrl = env.QWEN_ENDPOINT_URL || DEFAULT_ENDPOINT_URL;
  const response = await fetchWithTimeout(
    endpointUrl,
    { cache: "no-store", headers: { Accept: "application/json" } },
    10_000
  );
  if (!response.ok) {
    throw new Error(`Qwen endpoint lookup failed: HTTP ${response.status}`);
  }

  const data = (await response.json()) as Record<string, unknown>;
  const baseUrl = cleanUrl(String(data.base_url || data.baseUrl || data.url || ""));
  if (!baseUrl) {
    throw new Error("Qwen endpoint lookup returned no base_url");
  }

  const model = env.QWEN_MODEL || String(data.model || DEFAULT_MODEL);
  cachedEndpoint = { baseUrl, model, expiresAt: Date.now() + ENDPOINT_CACHE_MS };
  return { baseUrl, model };
}

export interface QwenChatOptions {
  messages: QwenMessage[];
  maxTokens?: number;
  temperature?: number;
  json?: boolean;
  timeoutMs?: number;
}

export async function qwenChat(options: QwenChatOptions): Promise<string> {
  const apiKey = env.QWEN_API_KEY;
  if (!apiKey) {
    throw new Error("QWEN_API_KEY is not configured");
  }

  const {
    messages,
    maxTokens = 220,
    temperature = 0.4,
    json = true,
    timeoutMs = 82_000,
  } = options;

  let lastError: unknown = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const endpoint = await resolveEndpoint(attempt > 0);
      const body: Record<string, unknown> = {
        model: endpoint.model,
        messages,
        stream: false,
        temperature,
        max_tokens: maxTokens,
      };
      if (json) {
        body.response_format = { type: "json_object" };
      }

      const response = await fetchWithTimeout(
        `${endpoint.baseUrl}/chat/completions`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        },
        timeoutMs
      );

      if (!response.ok) {
        const errorText = (await response.text().catch(() => "")).slice(0, 200);
        const err = new Error(`Qwen HTTP ${response.status}: ${errorText}`);
        // Retry only transient errors that are fast; 524/timeout means the request was expensive.
        if ((response.status === 429 || response.status === 503 || response.status === 502) && attempt === 0) {
          lastError = err;
          await new Promise((resolve) => setTimeout(resolve, 1500));
          continue;
        }
        throw err;
      }

      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: unknown } }>;
      };
      let content = data.choices?.[0]?.message?.content;
      if (Array.isArray(content)) {
        content = content
          .map((part: any) => (typeof part === "string" ? part : part?.text || ""))
          .join("");
      }
      const text = typeof content === "string" ? content.trim() : "";
      if (!text) {
        throw new Error("Qwen returned an empty response");
      }
      return text;
    } catch (error) {
      lastError = error;
      if (attempt === 0 && error instanceof TypeError) {
        // Network error, likely endpoint rotated; refresh once.
        cachedEndpoint = null;
        continue;
      }
      break;
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError || "Qwen request failed"));
}

export async function* chunkText(text: string, size = 80): AsyncGenerator<string, void, unknown> {
  for (let i = 0; i < text.length; i += size) {
    yield text.slice(i, i + size);
  }
}

export function extractJson<T = Record<string, any>>(raw: string): T | null {
  if (!raw) return null;
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function trimHistory(
  history: Array<{ role?: string; content?: string }>,
  maxMessages = 4,
  maxChars = 500
): Array<{ role: "user" | "assistant"; content: string }> {
  return history
    .slice(-maxMessages)
    .filter((message) => (message.content || "").trim().length > 0)
    .map((message) => ({
      role: message.role === "assistant" ? "assistant" : "user",
      content: String(message.content || "").slice(0, maxChars),
    }));
}
