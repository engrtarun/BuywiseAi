import { eq } from "drizzle-orm";
import { getDb } from "./cloudflare";
import { profiles } from "@/db/schema";

export type ProfileRow = typeof profiles.$inferSelect;

export interface ClientProfile {
  id: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
  size: string | null;
  budget: number | null;
  theme_preference: string | null;
  mode_preference: string | null;
  custom_seed_color: string | null;
  custom_primary_hsl: string | null;
  tokens_used: number;
  last_reset_at: string | null;
}

export function serializeProfile(p: ProfileRow): ClientProfile {
  return {
    id: p.id,
    full_name: p.fullName ?? null,
    email: p.email ?? null,
    avatar_url: p.avatarUrl ?? null,
    size: p.size ?? null,
    budget: typeof p.budget === "number" ? p.budget : null,
    theme_preference: p.themePreference ?? null,
    mode_preference: p.modePreference ?? null,
    custom_seed_color: p.customSeedColor ?? null,
    custom_primary_hsl: p.customPrimaryHsl ?? null,
    tokens_used: p.tokensUsed ?? 0,
    last_reset_at: p.lastResetAt ?? null,
  };
}

export async function ensureProfile(
  userId: string,
  fallback?: { email?: string | null; name?: string | null; picture?: string | null }
): Promise<ProfileRow> {
  const db = await getDb();
  let row = await db.select().from(profiles).where(eq(profiles.id, userId)).get();
  if (!row) {
    const now = new Date().toISOString();
    await db
      .insert(profiles)
      .values({
        id: userId,
        fullName: null,
        email: fallback?.email ?? null,
        avatarUrl: fallback?.picture ?? null,
        size: "M",
        budget: 5000,
        tokensUsed: 0,
        createdAt: now,
        updatedAt: now,
      })
      .run();
    row = await db.select().from(profiles).where(eq(profiles.id, userId)).get();
  }
  if (!row) throw new Error("Failed to create profile");
  return row;
}
