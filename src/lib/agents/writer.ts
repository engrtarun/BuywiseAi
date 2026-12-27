/**
 * src/lib/agents/writer.ts
 *
 * Response writer agent for BuyWise AI.
 *
 * Replaced hosted Gemini/Groq calls with the self-hosted Qwen2.5-Coder
 * OpenAI-compatible endpoint. Prompts are intentionally compact because the
 * GitHub Actions CPU runner is slow; product data is attached server-side to
 * keep generated responses short.
 */

import type { SearchedProduct } from "@/lib/agents/search";
import { chunkText, extractJson, qwenChat, trimHistory } from "@/lib/qwen";

export const EXPLORE_SYSTEM_PROMPT = `You are BuyWise AI, a friendly shopping assistant in Explore mode. Reply in the same language/script as the user (English or Romanized Hinglish). Return ONLY valid JSON, no markdown.

If PRODUCTS are provided:
{"ui_type":"explore_carousel","headline":"one warm sentence introducing the picks (max 25 words)","deep_dive":"2 short practical sentences recommending the best pick (max 50 words)","fingerprint":{"language":"English or Hinglish","tone":"friendly","verbosity":"short"}}

If NO products are provided:
- For a clear shopping request: {"ui_type":"search_intent","query":"short product search query","fingerprint":{"language":"English or Hinglish","tone":"friendly","verbosity":"short"}}
- For greetings or general chat: {"ui_type":"text_response","text":"short helpful reply","fingerprint":{"language":"English or Hinglish","tone":"friendly","verbosity":"short"}}`;

export const DEEP_RESEARCH_SYSTEM_PROMPT = `You are BuyWise AI, a shopping consultant in Deep Research mode. Reply in the same language/script as the user (English or Romanized Hinglish). Return ONLY valid JSON, no markdown.

If the message is gibberish/unrecognized and no category is set:
{"ui_type":"unrecognized","text":"short clarifying reply","fingerprint":{"language":"English or Hinglish","tone":"friendly","verbosity":"short"}}

If PRODUCTS are provided and the user's needs are clear:
{"ui_type":"deep_research_results","summary":"1-2 sentence summary","final_verdict":"one clear recommendation","recommended_pick_reason":"one sentence why the top pick fits","recommended_pick_id":"1","fingerprint":{"language":"English or Hinglish","tone":"friendly","verbosity":"short"}}

Otherwise ask ONE useful question (use-case/specs or budget):
{"ui_type":"clarifying_question","question":"one short question","options":["option 1","option 2","option 3"],"allow_skip":true,"allow_custom":true,"confirmed_category":"product category","fingerprint":{"language":"English or Hinglish","tone":"friendly","verbosity":"short"}}`;

export interface WriterInput {
  mode: "explore" | "deep_research";
  userMessage: string;
  history: Array<{ role: string; content: string }>;
  products?: SearchedProduct[];
  sessionContext?: Record<string, unknown>;
  isRegenerate?: boolean;
}

export interface WriterOutput {
  responseTexts: string[];
  serperProducts: SearchedProduct[];
}

const MAX_PROMPT_PRODUCTS = 5;

function compactProducts(products: SearchedProduct[]) {
  return products.slice(0, MAX_PROMPT_PRODUCTS).map((product, index) => ({
    id: String(index + 1),
    name: product.name,
    price: product.price,
    rating: product.rating,
    reviewCount: product.reviewCount,
    platform: product.platform,
  }));
}

function clientProducts(products: SearchedProduct[], limit = MAX_PROMPT_PRODUCTS) {
  const badges = ["Best Overall", "Great Value", "Alternative Choice", "Popular Pick", "Budget Pick"];
  return products.slice(0, limit).map((product, index) => ({
    id: String(index + 1),
    name: product.name,
    price: `₹${product.price}`,
    rating: product.rating ?? 4,
    reviewCount: product.reviewCount != null ? String(product.reviewCount) : "100+",
    description: `${product.platform} listing matching your request.`,
    platform: product.platform,
    image: product.image || "/placeholder.svg",
    link: product.link,
    badge: badges[index] || "Recommended",
  }));
}

function fingerprint(context?: Record<string, unknown>) {
  const memory = (context?.chatMemory || context?.memory) as Record<string, unknown> | undefined;
  const language = typeof memory?.userLanguagePreference === "string" ? memory.userLanguagePreference : "English";
  return { language, tone: "friendly", verbosity: "short" };
}

function fallbackOutput(
  mode: "explore" | "deep_research",
  products: SearchedProduct[],
  userMessage: string,
  sessionContext?: Record<string, unknown>
): Record<string, any> {
  const fp = fingerprint(sessionContext);
  if (mode === "explore" && products.length > 0) {
    return {
      ui_type: "explore_carousel",
      headline: "Here are some good picks for your request.",
      deep_dive: "Compare the prices and ratings above, then pick the option that best fits your budget and use-case.",
      products: clientProducts(products),
      fingerprint: fp,
    };
  }
  if (mode === "deep_research" && products.length > 0) {
    return {
      ui_type: "deep_research_results",
      summary: "These options match the details you shared.",
      final_verdict: `Start with ${products[0].name} for the best balance of price and rating.`,
      recommended_pick_reason: "It matches your stated needs and budget.",
      recommended_pick_id: "1",
      recommended_products: clientProducts(products, 3),
      fingerprint: fp,
    };
  }
  return {
    ui_type: "text_response",
    text:
      mode === "deep_research"
        ? "What's your budget range and main use-case for this product?"
        : "I'm having trouble generating a detailed reply right now. Please try rephrasing your request in a moment.",
    fingerprint: fp,
  };
}

function normalizeResponse(
  parsed: Record<string, any> | null,
  mode: "explore" | "deep_research",
  products: SearchedProduct[],
  userMessage: string,
  sessionContext?: Record<string, unknown>
): string {
  if (!parsed || typeof parsed !== "object") {
    return JSON.stringify(fallbackOutput(mode, products, userMessage, sessionContext));
  }

  const fp = parsed.fingerprint || fingerprint(sessionContext);

  if (parsed.ui_type === "explore_carousel" || parsed.ui_type === "carousel") {
    if (products.length === 0) {
      // Qwen often picks carousel even when PRODUCTS: none; keep its advice as text.
      const advice = [parsed.headline, parsed.deep_dive]
        .filter((part) => typeof part === "string" && part.trim())
        .map((part) => String(part).trim())
        .join(" ");
      return JSON.stringify({
        ui_type: "text_response",
        text: advice || fallbackOutput(mode, products, userMessage, sessionContext).text,
        fingerprint: fp,
      });
    }
    return JSON.stringify({
      ui_type: "explore_carousel",
      headline: String(parsed.headline || "Here are some good picks for your request."),
      deep_dive: String(parsed.deep_dive || "Compare the prices and ratings above before choosing."),
      products: clientProducts(products),
      fingerprint: fp,
    });
  }

  if (parsed.ui_type === "deep_research_results" || parsed.ui_type === "results") {
    const normalized: Record<string, any> = {
      ...parsed,
      ui_type: "deep_research_results",
      summary: String(parsed.summary || "Here are the best options for your needs."),
      final_verdict: String(parsed.final_verdict || (products[0] ? `I recommend ${products[0].name}.` : "Pick the option that fits your budget.")),
      recommended_pick_reason: String(parsed.recommended_pick_reason || "It balances price, rating and your requirements."),
      recommended_pick_id: String(parsed.recommended_pick_id || "1"),
      recommended_products:
        Array.isArray(parsed.recommended_products) && parsed.recommended_products.length > 0
          ? parsed.recommended_products
          : clientProducts(products, 3),
      fingerprint: fp,
    };
    return JSON.stringify(normalized);
  }

  if (parsed.ui_type === "clarifying_question") {
    const options = Array.isArray(parsed.options) && parsed.options.length > 0
      ? parsed.options
      : ["Under ₹1,000", "₹1,000–₹5,000", "Above ₹5,000"];
    const normalized: Record<string, any> = {
      ...parsed,
      ui_type: "clarifying_question",
      question: String(parsed.question || "What's your budget range for this?"),
      options,
      allow_skip: parsed.allow_skip !== false,
      allow_custom: parsed.allow_custom !== false,
      fingerprint: fp,
    };
    if (typeof parsed.confirmed_category === "string") {
      normalized.confirmed_category = parsed.confirmed_category;
      normalized.category = parsed.confirmed_category;
    }
    return JSON.stringify(normalized);
  }

  if (parsed.ui_type === "unrecognized") {
    return JSON.stringify({
      ui_type: "unrecognized",
      text: String(parsed.text || "I'm not sure what product you're looking for. Could you tell me more?"),
      fingerprint: fp,
    });
  }

  if (parsed.ui_type === "text_response" || typeof parsed.text === "string") {
    return JSON.stringify({
      ui_type: "text_response",
      text: String(parsed.text || parsed.message || ""),
      fingerprint: fp,
    });
  }

  if (parsed.ui_type === "search_intent" && typeof parsed.query === "string" && parsed.query.trim()) {
    return JSON.stringify({
      ui_type: "search_intent",
      query: parsed.query.trim().slice(0, 120),
      fingerprint: fp,
    });
  }

  return JSON.stringify(fallbackOutput(mode, products, userMessage, sessionContext));
}

function buildWriterSystemPrompt(
  mode: "explore" | "deep_research",
  userMessage: string,
  products: SearchedProduct[],
  sessionContext: Record<string, unknown> | undefined,
  isRegenerate: boolean | undefined
): string {
  const parts: string[] = [mode === "deep_research" ? DEEP_RESEARCH_SYSTEM_PROMPT : EXPLORE_SYSTEM_PROMPT];
  const memory = (sessionContext?.chatMemory || sessionContext?.memory) as Record<string, unknown> | undefined;
  if (typeof memory?.userLanguagePreference === "string" && memory.userLanguagePreference) {
    parts.push(`Preferred reply language: ${memory.userLanguagePreference}.`);
  }
  if (isRegenerate) {
    parts.push("The user asked to regenerate: give a different, fresh answer.");
  }
  if (products.length > 0) {
    parts.push(`PRODUCTS:\n${JSON.stringify(compactProducts(products))}`);
  } else {
    parts.push("PRODUCTS: none yet.");
  }
  return parts.join("\n\n");
}

async function generateReply(
  input: WriterInput,
  products: SearchedProduct[]
): Promise<string> {
  const mode = input.mode === "deep_research" ? "deep_research" : "explore";
  const system = buildWriterSystemPrompt(mode, input.userMessage, products, input.sessionContext, input.isRegenerate);
  const messages = [
    { role: "system" as const, content: system },
    ...trimHistory(input.history, 4, 450),
    { role: "user" as const, content: input.userMessage.slice(0, 600) },
  ];
  const maxTokens = mode === "deep_research" ? (products.length > 0 ? 190 : 140) : 170;
  const raw = await qwenChat({ messages, maxTokens, temperature: 0.4, json: true, timeoutMs: 82_000 });
  const parsed = extractJson<Record<string, any>>(raw);

  // One inline search turn if Explore mode asked for a search without products.
  if (mode === "explore" && parsed?.ui_type === "search_intent" && products.length === 0 && typeof parsed.query === "string") {
    try {
      const { searchForProducts } = await import("@/lib/agents/search");
      products = await searchForProducts(parsed.query, 6);
    } catch (error) {
      console.warn("[writer] Product search unavailable:", error);
      products = [];
    }
    if (products.length > 0) {
      const retrySystem = buildWriterSystemPrompt(mode, input.userMessage, products, input.sessionContext, input.isRegenerate);
      const retryRaw = await qwenChat({
        messages: [
          { role: "system", content: retrySystem },
          ...trimHistory(input.history, 4, 450),
          { role: "user", content: input.userMessage.slice(0, 600) },
        ],
        maxTokens: 170,
        temperature: 0.4,
        json: true,
        timeoutMs: 82_000,
      });
      return normalizeResponse(extractJson<Record<string, any>>(retryRaw), mode, products, input.userMessage, input.sessionContext);
    }
    // Live product search is unavailable (no working shopping API keys).
    // Still give useful advice instead of failing the chat.
    const adviceRaw = await qwenChat({
      messages: [
        {
          role: "system",
          content: `You are BuyWise AI. Live product listings are unavailable right now. Reply in the same language as the user with 2-3 friendly sentences of practical buying advice for their request, plus 2-3 things to check before buying. Do not invent specific prices or links. Return ONLY valid JSON: {"ui_type":"text_response","text":"your advice","fingerprint":{"language":"English or Hinglish","tone":"friendly","verbosity":"short"}}`,
        },
        ...trimHistory(input.history, 2, 300),
        { role: "user", content: input.userMessage.slice(0, 400) },
      ],
      maxTokens: 140,
      temperature: 0.4,
      json: true,
      timeoutMs: 82_000,
    });
    return normalizeResponse(extractJson<Record<string, any>>(adviceRaw), mode, [], input.userMessage, input.sessionContext);
  }

  return normalizeResponse(parsed, mode, products, input.userMessage, input.sessionContext);
}

export async function runWriter(input: WriterInput): Promise<WriterOutput> {
  const products = input.products ?? [];
  try {
    const text = await generateReply(input, products);
    const parsed = extractJson<Record<string, any>>(text);
    const usedProducts = Array.isArray(parsed?.products) ? products : products;
    return { responseTexts: [text], serperProducts: usedProducts };
  } catch (error) {
    console.error("[writer] Qwen generation failed:", error);
    const text = JSON.stringify(fallbackOutput(input.mode, products, input.userMessage, input.sessionContext));
    return { responseTexts: [text], serperProducts: products };
  }
}

export async function* runStreamingWriter(input: WriterInput): AsyncGenerator<string, void, unknown> {
  const products = input.products ?? [];
  let text: string;
  try {
    text = await generateReply(input, products);
  } catch (error) {
    console.error("[writer] Qwen streaming generation failed:", error);
    text = JSON.stringify(fallbackOutput(input.mode, products, input.userMessage, input.sessionContext));
  }
  for await (const chunk of chunkText(text, 80)) {
    yield chunk;
  }
}
