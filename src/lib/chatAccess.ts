import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/cloudflare";
import { profiles } from "@/db/schema";

const DAILY_TOKEN_LIMIT = 20000;

export interface ChatAccessResult {
  response: NextResponse | null;
  isGuest: boolean;
  user?: { id: string; email?: string | null };
}

export async function enforceChatAccess(_req?: Request): Promise<ChatAccessResult> {
  try {
    const user = await getCurrentUser();
    if (!user) {
      console.warn("[enforceChatAccess] No session found. Allowing as Guest.");
      return { response: null, isGuest: true };
    }

    const db = await getDb();
    const profile = await db
      .select({ tokensUsed: profiles.tokensUsed })
      .from(profiles)
      .where(eq(profiles.id, user.id))
      .get();

    const tokensUsed = profile?.tokensUsed ?? 0;
    // Daily limit check is intentionally disabled for unlimited messages.
    if (false && tokensUsed >= DAILY_TOKEN_LIMIT) {
      return {
        response: NextResponse.json(
          { error: "Daily limit reached — resets at 12:00 AM" },
          { status: 429 }
        ),
        isGuest: false,
        user: { id: user.id, email: user.email },
      };
    }

    return { response: null, isGuest: false, user: { id: user.id, email: user.email } };
  } catch (error) {
    console.error("[enforceChatAccess] Access check failed:", error);
    return {
      response: NextResponse.json({ error: "Unable to verify access right now." }, { status: 401 }),
      isGuest: false,
    };
  }
}
