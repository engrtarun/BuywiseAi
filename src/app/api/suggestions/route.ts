import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

// Static suggestions: Qwen is single-flight, so generating these on page load blocks chat.
const DEFAULT_SUGGESTIONS = [
  "Find best wireless headphones under \u20B95,000",
  "Compare top 3 washing machines for home",
  "Best budget smartphones under \u20B915,000",
  "Find deals on laptops for college students",
];

export async function GET() {
  return NextResponse.json(DEFAULT_SUGGESTIONS);
}
