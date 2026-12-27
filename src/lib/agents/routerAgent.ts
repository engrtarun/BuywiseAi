import { extractJson, qwenChat } from "@/lib/qwen";

export interface RouterOutput {
  target_mode: "explore" | "deep_research";
  confidence_score: number;
  reasoning_trace: string;
}

export async function executeRouterRouting(userMessage: string, contextHistory: string): Promise<RouterOutput> {
  const routerPrompt = `You are the Intent Interception Router Agent for BuyWise AI.
Categorize the user message into:
1. 'explore': quick browsing, casual viewing, broad list of options.
2. 'deep_research': deep questions, specs, comparison guides, interactive choices.
Return ONLY valid JSON, no markdown:
{"target_mode":"explore"|"deep_research","confidence_score":0.0-1.0,"reasoning_trace":"short comment"}`;

  const startTime = performance.now();
  try {
    const raw = await qwenChat({
      messages: [
        { role: "system", content: routerPrompt },
        { role: "user", content: `History context: ${contextHistory}\nMessage: ${userMessage}`.slice(0, 900) },
      ],
      maxTokens: 110,
      temperature: 0.1,
      json: true,
      timeoutMs: 60_000,
    });
    const parsed = extractJson<Partial<RouterOutput>>(raw);
    return {
      target_mode: parsed?.target_mode === "deep_research" ? "deep_research" : "explore",
      confidence_score: typeof parsed?.confidence_score === "number" ? parsed.confidence_score : 0.7,
      reasoning_trace: String(parsed?.reasoning_trace || "Routed by Qwen."),
    };
  } catch (error) {
    console.error("[routerAgent] Routing execution failed:", error);
    return {
      target_mode: "explore",
      confidence_score: 0.1,
      reasoning_trace: "Fallback due to router execution failure."
    };
  } finally {
    const endTime = performance.now();
    console.log(`[routerAgent] Execution completed in ${(endTime - startTime).toFixed(2)}ms`);
  }
}

export function classifyExploreModeIntent(userPrompt: string): { mode: 'food' | 'apparel' | null } {
  const text = userPrompt.toLowerCase().trim();
  const foodKeywords = ["khana", "pina", "food", "pizza", "burger", "order", "swiggy", "zomato", "restaurant"];
  if (foodKeywords.some(keyword => text.includes(keyword))) {
    return { mode: 'food' };
  }
  return { mode: null };
}
