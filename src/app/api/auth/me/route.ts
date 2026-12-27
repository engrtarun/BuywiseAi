import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { ensureProfile, serializeProfile } from "@/lib/profile";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ user: null, profile: null }, { headers: { "Cache-Control": "no-store" } });
    }
    const row = await ensureProfile(user.id, { email: user.email, name: user.name, picture: user.picture });
    return NextResponse.json(
      { user, profile: serializeProfile(row) },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[api/auth/me] failed:", err);
    return NextResponse.json({ user: null, profile: null }, { status: 500 });
  }
}
