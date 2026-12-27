import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { getDb } from "./cloudflare";
import { ensureProfile } from "./profile";
import { randomToken, sha256Hex } from "./security";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, type GoogleUser } from "./google-oauth";
import { profiles, userSessions, users } from "@/db/schema";

export interface SessionUser {
  id: string;
  email: string;
  name: string | null;
  picture: string | null;
}

export async function findOrCreateGoogleUser(google: GoogleUser): Promise<SessionUser> {
  const db = await getDb();
  const now = new Date().toISOString();

  let row = await db.select().from(users).where(eq(users.googleSub, google.sub)).get();

  if (!row) {
    const byEmail = await db.select().from(users).where(eq(users.email, google.email)).get();
    if (byEmail) {
      await db
        .update(users)
        .set({
          googleSub: google.sub,
          name: google.name ?? byEmail.name,
          picture: google.picture ?? byEmail.picture,
          updatedAt: now,
        })
        .where(eq(users.id, byEmail.id))
        .run();
      row = {
        ...byEmail,
        googleSub: google.sub,
        name: google.name ?? byEmail.name,
        picture: google.picture ?? byEmail.picture,
        updatedAt: now,
      };
    } else {
      const id = crypto.randomUUID();
      const inserted = {
        id,
        googleSub: google.sub,
        email: google.email,
        name: google.name ?? null,
        picture: google.picture ?? null,
        createdAt: now,
        updatedAt: now,
      };
      await db.insert(users).values(inserted).run();
      row = inserted;
    }
  } else {
    await db
      .update(users)
      .set({
        email: google.email,
        name: google.name ?? row.name,
        picture: google.picture ?? row.picture,
        updatedAt: now,
      })
      .where(eq(users.id, row.id))
      .run();
    row = {
      ...row,
      email: google.email,
      name: google.name ?? row.name,
      picture: google.picture ?? row.picture,
      updatedAt: now,
    };
  }

  await ensureProfile(row.id, { email: row.email, name: row.name, picture: row.picture });

  return { id: row.id, email: row.email, name: row.name, picture: row.picture };
}

export async function createUserSession(userId: string): Promise<{ value: string; expiresAt: number }> {
  const db = await getDb();
  const sessionId = crypto.randomUUID();
  const secret = randomToken(32);
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  await db
    .insert(userSessions)
    .values({
      id: sessionId,
      userId,
      secretHash: await sha256Hex(secret),
      expiresAt,
      createdAt: new Date().toISOString(),
    })
    .run();
  return { value: `${sessionId}.${secret}`, expiresAt };
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  try {
    const store = await cookies();
    const raw = store.get(SESSION_COOKIE)?.value;
    if (!raw) return null;
    const [sessionId, secret] = raw.split(".");
    if (!sessionId || !secret) return null;

    const db = await getDb();
    const now = Math.floor(Date.now() / 1000);
    const session = await db
      .select()
      .from(userSessions)
      .where(
        and(
          eq(userSessions.id, sessionId),
          eq(userSessions.secretHash, await sha256Hex(secret)),
          gt(userSessions.expiresAt, now)
        )
      )
      .get();
    if (!session) return null;

    const user = await db.select().from(users).where(eq(users.id, session.userId)).get();
    if (!user) return null;

    return {
      id: user.id,
      email: user.email,
      name: user.name ?? null,
      picture: user.picture ?? null,
    };
  } catch (err) {
    console.error("[auth] getCurrentUser failed:", err);
    return null;
  }
}

export async function destroyCurrentSession(): Promise<void> {
  try {
    const store = await cookies();
    const raw = store.get(SESSION_COOKIE)?.value;
    if (!raw) return;
    const sessionId = raw.split(".")[0];
    if (!sessionId) return;
    const db = await getDb();
    await db.delete(userSessions).where(eq(userSessions.id, sessionId)).run();
  } catch (err) {
    console.error("[auth] destroyCurrentSession failed:", err);
  }
}

export async function getProfileForUser(userId: string) {
  const db = await getDb();
  return await db.select().from(profiles).where(eq(profiles.id, userId)).get();
}
