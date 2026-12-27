import { NextResponse } from "next/server";

// Static prompts: Qwen is single-flight, so generating these on page load blocks chat.
const DEFAULT_PROMPTS = [
  "Find best wireless headphones under \u20B95,000",
  "Compare top 3 washing machines",
  "Best budget smartphones under \u20B915,000",
  "Suggest a gift for a 25-year-old",
];

export async function POST() {
  return NextResponse.json({ prompts: DEFAULT_PROMPTS });
}
