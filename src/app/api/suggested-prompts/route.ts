import { NextResponse } from "next/server";
import { extractJson, qwenChat } from "@/lib/qwen";

const DEFAULT_PROMPTS = [
  "Find best wireless headphones under ₹5,000",
  "Compare top 3 washing machines",
  "Best budget smartphones under ₹15,000",
  "Suggest a gift for a 25-year-old"
];

const SYSTEM_PROMPT = `You are BuyWise AI's onboarding assistant. Generate EXACTLY 4 short, natural, varied shopping-related prompts (under 10 words each). If history is provided, make at least 2 prompts related to the user's interests and 2 new varied ones. Return ONLY valid JSON: {"prompts":["string1","string2","string3","string4"]}`;

export async function POST(req: Request) {
  try {
    const { historySummaries } = await req.json().catch(() => ({ historySummaries: [] }));

    const userMessage = historySummaries && historySummaries.length > 0
      ? `Past shopping queries/interests: ${JSON.stringify(historySummaries).slice(0, 500)}. Generate 4 short suggested prompts.`
      : "The user has no past history. Generate 4 generic but diverse popular shopping prompts.";

    const raw = await qwenChat({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      maxTokens: 120,
      temperature: 0.7,
      json: true,
      timeoutMs: 60_000,
    });

    const parsed = extractJson<any>(raw);
    let prompts: string[] = [];
    if (Array.isArray(parsed)) {
      prompts = parsed;
    } else if (Array.isArray(parsed?.prompts)) {
      prompts = parsed.prompts;
    } else if (parsed) {
      const first = Object.values(parsed)[0];
      if (Array.isArray(first)) prompts = first as string[];
    }

    if (!prompts || prompts.length < 4) {
      prompts = DEFAULT_PROMPTS;
    }

    return NextResponse.json({ prompts: prompts.slice(0, 4).map(String) });
  } catch (error) {
    console.error("Suggested prompts API error:", error);
    return NextResponse.json({ prompts: DEFAULT_PROMPTS });
  }
}
