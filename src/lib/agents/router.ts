import { extractJson, qwenChat } from "@/lib/qwen";

const ROUTER_SYSTEM_PROMPT = `You are an intent classifier for a shopping assistant. Output ONLY JSON, no markdown:
{"target_mode":"explore"|"deep_research","reasoning":"short sentence"}
Rules:
1. "deep_research": user has a specific product goal but hasn't given budget and use-case yet. It asks clarifying questions before showing products. Default for new product requests.
2. "explore": user explicitly wants to browse without questions or asks generic inspiration.`;

export async function determineIntent(message: string, history: any[]): Promise<'explore' | 'deep_research'> {
  try {
    const recentHistory = history.slice(-4).map(h => `${h.role === 'assistant' ? 'AI' : 'User'}: ${h.content}`).join('\n');
    const prompt = `History:\n${recentHistory || 'None'}\n\nUser Message: ${message}`;
    const raw = await qwenChat({
      messages: [
        { role: "system", content: ROUTER_SYSTEM_PROMPT },
        { role: "user", content: prompt.slice(0, 800) },
      ],
      maxTokens: 100,
      temperature: 0.1,
      json: true,
      timeoutMs: 60_000,
    });
    const parsed = extractJson<{ target_mode?: string }>(raw);
    return parsed?.target_mode === "explore" ? "explore" : "deep_research";
  } catch (error) {
    console.error("Router failed, defaulting to deep_research", error);
    return "deep_research";
  }
}
