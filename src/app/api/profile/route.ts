import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/cloudflare";
import { ensureProfile, serializeProfile } from "@/lib/profile";
import { profiles, users } from "@/db/schema";

export const dynamic = "force-dynamic";

function parseAvatar(value: unknown): string | null | undefined {
  if (value === null) return null;
  if (typeof value !== "string") return undefined;
  const v = value.trim();
  if (!v) return null;
  if (v.startsWith("data:image/")) {
    if (!/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(v)) return undefined;
    if (v.length > 2_500_000) return undefined;
    return v;
  }
  if (v.length > 2048) return undefined;
  try {
    const u = new URL(v);
    if (u.protocol !== "https:" && u.protocol !== "http:") return undefined;
  } catch {
    return undefined;
  }
  return v;
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    await ensureProfile(user.id, { email: user.email, name: user.name, picture: user.picture });

    const patch: Partial<typeof profiles.$inferInsert> = {};
    let newUserName: string | undefined;

    if ("full_name" in body) {
      if (body.full_name === null || body.full_name === "") {
        patch.fullName = null;
      } else if (typeof body.full_name === "string") {
        const name = body.full_name.trim().slice(0, 100);
        patch.fullName = name || null;
        if (name) newUserName = name;
      } else {
        return NextResponse.json({ error: "Invalid full_name" }, { status: 400 });
      }
    }
    if ("avatar_url" in body) {
      const avatar = parseAvatar(body.avatar_url);
      if (avatar === undefined) return NextResponse.json({ error: "Invalid avatar_url" }, { status: 400 });
      patch.avatarUrl = avatar;
    }
    if ("size" in body) {
      if (body.size !== null && typeof body.size !== "string") {
        return NextResponse.json({ error: "Invalid size" }, { status: 400 });
      }
      patch.size = typeof body.size === "string" ? body.size.trim().slice(0, 16) || null : null;
    }
    for (const key of ["budget", "max_budget"] as const) {
      if (key in body) {
        const raw = body[key];
        if (raw === null || raw === "") {
          patch[key === "budget" ? "budget" : "maxBudget"] = null;
        } else {
          const n = Number(raw);
          if (!Number.isFinite(n) || n < 0 || n > 1_000_000_000) {
            return NextResponse.json({ error: `Invalid ${key}` }, { status: 400 });
          }
          patch[key === "budget" ? "budget" : "maxBudget"] = Math.round(n);
        }
      }
    }
    for (const [key, col, max] of [
      ["theme_preference", "themePreference", 64],
      ["mode_preference", "modePreference", 64],
      ["custom_seed_color", "customSeedColor", 128],
      ["custom_primary_hsl", "customPrimaryHsl", 128],
    ] as const) {
      if (key in body) {
        const raw = body[key];
        if (raw !== null && typeof raw !== "string") {
          return NextResponse.json({ error: `Invalid ${key}` }, { status: 400 });
        }
        patch[col] = typeof raw === "string" ? raw.trim().slice(0, max) || null : null;
      }
    }

    const db = await getDb();
    const now = new Date().toISOString();
    if (Object.keys(patch).length > 0) {
      patch.updatedAt = now;
      await db.update(profiles).set(patch).where(eq(profiles.id, user.id)).run();
    }
    if (newUserName) {
      await db.update(users).set({ name: newUserName, updatedAt: now }).where(eq(users.id, user.id)).run();
    }

    const row = await ensureProfile(user.id, { email: user.email, name: newUserName ?? user.name, picture: user.picture });
    return NextResponse.json({ profile: serializeProfile(row) });
  } catch (err) {
    console.error("[api/profile] PATCH failed:", err);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
