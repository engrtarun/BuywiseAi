import { NextResponse } from "next/server";
import { extractJson, qwenChat } from "@/lib/qwen";

export const dynamic = 'force-dynamic';

const DEFAULT_SUGGESTIONS = [
  "Find best wireless headphones under ₹5,000",
  "Compare top 3 washing machines for home",
  "Best budget smartphones under ₹15,000",
  "Find deals on laptops for college students"
];

export async function GET() {
  try {
    const raw = await qwenChat({
      messages: [
        {
          role: "system",
          content:
            "You are the suggestions engine for BuyWise AI. Generate exactly 4 diverse, short shopping prompts. Mix plain English and clean Romanized Hinglish. Return ONLY valid JSON: {\"suggestions\":[\"prompt1\",\"prompt2\",\"prompt3\",\"prompt4\"]}",
        },
        { role: "user", content: "Generate 4 fresh suggestions." },
      ],
      maxTokens: 120,
      temperature: 0.8,
      json: true,
      timeoutMs: 60_000,
    });
    const parsed = extractJson<any>(raw);
    const suggestionsArray = Array.isArray(parsed)
      ? parsed
      : parsed?.suggestions || (parsed ? Object.values(parsed)[0] : null);

    if (Array.isArray(suggestionsArray) && suggestionsArray.length >= 4) {
      return NextResponse.json(suggestionsArray.slice(0, 4).map(String));
    }
    return NextResponse.json(DEFAULT_SUGGESTIONS);
  } catch (err) {
    console.error("Failed to generate Qwen suggestions:", err);
    return NextResponse.json(DEFAULT_SUGGESTIONS);
  }
}
