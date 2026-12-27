import { NextResponse } from "next/server";
import { qwenChat } from "@/lib/qwen";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const enhancedPrompt = await qwenChat({
      messages: [
        {
          role: "system",
          content:
            "You are a shopping prompt engineer for BuyWise AI. Expand the user's short shopping query into one natural, specific shopping prompt with useful details like budget range and use-case when they make sense. Return ONLY the enhanced prompt text. No quotes, no intro, no explanation.",
        },
        { role: "user", content: String(prompt).slice(0, 400) },
      ],
      maxTokens: 110,
      temperature: 0.6,
      json: false,
      timeoutMs: 60_000,
    });

    const cleaned = enhancedPrompt.replace(/^["']|["']$/g, "").trim();
    if (!cleaned) {
      throw new Error("Empty response from Qwen");
    }

    return NextResponse.json({ enhancedPrompt: cleaned });
  } catch (error) {
    console.error("[EnhancePrompt] Error:", error);
    return NextResponse.json(
      { error: "Failed to enhance prompt" },
      { status: 500 }
    );
  }
}
