"use server"

import { and, asc, desc, eq } from "drizzle-orm"
import { env } from "@/lib/env"
import { getCurrentUser } from "@/lib/auth"
import { getDb } from "@/lib/cloudflare"
import { ensureProfile } from "@/lib/profile"
import { UUID_RE } from "@/lib/security"
import { chatMessages, chatSessions, profiles } from "@/db/schema"
import { GoogleGenerativeAI } from "@google/generative-ai"

const DAILY_TOKEN_LIMIT = 20000
const TOKENS_PER_MESSAGE = 1000
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000

function getISTDateString(date: Date | string | number): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
  const istTime = new Date(d.getTime() + IST_OFFSET_MS)
  return istTime.toISOString().slice(0, 10)
}

function getCurrentISTDateString(now = new Date()): string {
  return getISTDateString(now)
}

export interface ChatSession {
  id: string
  user_id: string
  status: string
  requirements: Record<string, unknown>
  created_at: string
  title?: string
  mode: "deep_research" | "explore"
  pinned?: boolean
}

export interface ChatMessage {
  id: string
  session_id: string
  sender: "user" | "ai"
  message: string
  created_at: string
}

export interface MessageLimitResult {
  allowed: boolean
  message?: string
  tokensUsed?: number
  tokenLimit?: number
  remaining: number
  date: string
  // Legacy fields for backward compatibility
  messageCount: number
  dailyLimit: number
}

function getGuestSessionId(): string {
  return `guest-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

function parseRequirements(raw: unknown): Record<string, unknown> {
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === "object") return parsed as Record<string, unknown>
    } catch {
      return {}
    }
  }
  return {}
}

async function getOwnedSession(sessionId: string, userId: string) {
  if (!UUID_RE.test(sessionId)) return null
  const db = await getDb()
  const row = await db
    .select()
    .from(chatSessions)
    .where(and(eq(chatSessions.id, sessionId), eq(chatSessions.userId, userId)))
    .get()
  return row ?? null
}

export async function getDailyMessageLimitStatus(): Promise<MessageLimitResult> {
  const user = await getCurrentUser()
  const todayIST = getCurrentISTDateString()

  if (!user) {
    return {
      allowed: true,
      tokensUsed: 0,
      tokenLimit: DAILY_TOKEN_LIMIT,
      remaining: DAILY_TOKEN_LIMIT,
      date: todayIST,
      messageCount: 0,
      dailyLimit: DAILY_TOKEN_LIMIT
    }
  }

  const profile = await ensureProfile(user.id, { email: user.email, name: user.name, picture: user.picture })
  let tokensUsed = profile.tokensUsed ?? 0
  const lastResetAt = profile.lastResetAt

  if (lastResetAt) {
    const lastResetIST = getISTDateString(lastResetAt)
    if (lastResetIST !== todayIST) {
      tokensUsed = 0
    }
  }

  return {
    allowed: true,
    tokensUsed,
    tokenLimit: DAILY_TOKEN_LIMIT,
    remaining: DAILY_TOKEN_LIMIT,
    date: todayIST,
    messageCount: tokensUsed,
    dailyLimit: DAILY_TOKEN_LIMIT,
    message: undefined
  }
}

export async function checkAndIncrementMessageLimit(): Promise<MessageLimitResult> {
  const user = await getCurrentUser()
  const todayIST = getCurrentISTDateString()

  if (!user) {
    return {
      allowed: true,
      tokensUsed: 0,
      tokenLimit: DAILY_TOKEN_LIMIT,
      remaining: DAILY_TOKEN_LIMIT,
      date: todayIST,
      messageCount: 0,
      dailyLimit: DAILY_TOKEN_LIMIT
    }
  }

  const profile = await ensureProfile(user.id, { email: user.email, name: user.name, picture: user.picture })
  const tokensUsed = profile.tokensUsed ?? 0
  const lastResetAt = profile.lastResetAt
  let isNewDay = false

  if (!lastResetAt) {
    isNewDay = true
  } else {
    const lastResetIST = getISTDateString(lastResetAt)
    if (lastResetIST !== todayIST) {
      isNewDay = true
    }
  }

  let nextTokensUsed = tokensUsed + TOKENS_PER_MESSAGE
  let nextResetAt = lastResetAt || new Date().toISOString()

  if (isNewDay) {
    nextTokensUsed = TOKENS_PER_MESSAGE
    nextResetAt = new Date().toISOString()
  }

  // Bypassed limit check to allow unlimited messages
  if (false && nextTokensUsed > DAILY_TOKEN_LIMIT) {
    return {
      allowed: false,
      message: "Daily limit reached — resets at 12:00 AM",
      tokensUsed,
      tokenLimit: DAILY_TOKEN_LIMIT,
      remaining: Math.max(0, DAILY_TOKEN_LIMIT - tokensUsed),
      date: todayIST,
      messageCount: tokensUsed,
      dailyLimit: DAILY_TOKEN_LIMIT
    }
  }

  const db = await getDb()
  await db
    .update(profiles)
    .set({ tokensUsed: nextTokensUsed, lastResetAt: nextResetAt, updatedAt: new Date().toISOString() })
    .where(eq(profiles.id, user.id))
    .run()

  return {
    allowed: true,
    tokensUsed: nextTokensUsed,
    tokenLimit: DAILY_TOKEN_LIMIT,
    remaining: Math.max(0, DAILY_TOKEN_LIMIT - nextTokensUsed),
    date: todayIST,
    messageCount: nextTokensUsed,
    dailyLimit: DAILY_TOKEN_LIMIT
  }
}

export async function createChatSession(mode?: "deep_research" | "explore"): Promise<string> {
  const user = await getCurrentUser()
  if (!user) {
    return getGuestSessionId()
  }

  const db = await getDb()
  const id = crypto.randomUUID()
  const now = new Date().toISOString()
  await db
    .insert(chatSessions)
    .values({
      id,
      userId: user.id,
      status: "active",
      requirements: "{}",
      mode: mode || "explore",
      pinned: false,
      createdAt: now,
      updatedAt: now,
    })
    .run()

  return id
}

export async function sendMessage(
  sessionId: string,
  sender: "user" | "ai",
  message: string
): Promise<ChatMessage> {
  const user = await getCurrentUser()

  if (!user || !UUID_RE.test(sessionId)) {
    if (user && UUID_RE.test(sessionId)) {
      const owned = await getOwnedSession(sessionId, user.id)
      if (!owned) throw new Error("Chat session not found")
    }
    return {
      id: getGuestSessionId(),
      session_id: sessionId,
      sender,
      message,
      created_at: new Date().toISOString(),
    }
  }

  const session = await getOwnedSession(sessionId, user.id)
  if (!session) {
    throw new Error("Chat session not found")
  }

  const db = await getDb()
  const id = crypto.randomUUID()
  const createdAt = new Date().toISOString()
  await db.insert(chatMessages).values({ id, sessionId, sender, message, createdAt }).run()
  await db
    .update(chatSessions)
    .set({ updatedAt: createdAt })
    .where(and(eq(chatSessions.id, sessionId), eq(chatSessions.userId, user.id)))
    .run()

  return { id, session_id: sessionId, sender, message, created_at: createdAt }
}

export async function getChatHistory(sessionId: string): Promise<ChatMessage[]> {
  const user = await getCurrentUser()
  if (!user) return []
  const session = await getOwnedSession(sessionId, user.id)
  if (!session) return []

  const db = await getDb()
  const rows = await db
    .select()
    .from(chatMessages)
    .where(eq(chatMessages.sessionId, sessionId))
    .orderBy(asc(chatMessages.createdAt))
    .all()

  return rows.map((row) => ({
    id: row.id,
    session_id: row.sessionId,
    sender: row.sender as "user" | "ai",
    message: row.message,
    created_at: row.createdAt,
  }))
}

export async function getOrCreateActiveSession(): Promise<string> {
  const user = await getCurrentUser()
  if (!user) {
    return getGuestSessionId()
  }

  const db = await getDb()
  const rows = await db
    .select({ id: chatSessions.id })
    .from(chatSessions)
    .where(and(eq(chatSessions.userId, user.id), eq(chatSessions.status, "active")))
    .orderBy(desc(chatSessions.createdAt))
    .limit(1)
    .all()

  if (rows.length > 0) {
    return rows[0].id
  }

  return await createChatSession()
}

export async function listChatSessions(): Promise<ChatSession[]> {
  const user = await getCurrentUser()
  if (!user) {
    return []
  }

  const db = await getDb()
  const rows = await db
    .select()
    .from(chatSessions)
    .where(eq(chatSessions.userId, user.id))
    .orderBy(desc(chatSessions.createdAt))
    .all()

  return rows.map((row) => ({
    id: row.id,
    user_id: row.userId,
    status: row.status,
    requirements: parseRequirements(row.requirements),
    created_at: row.createdAt,
    title: row.title ?? undefined,
    mode: (row.mode === "deep_research" ? "deep_research" : "explore") as "deep_research" | "explore",
    pinned: Boolean(row.pinned),
  }))
}

export async function deleteChatSession(sessionId: string): Promise<void> {
  const user = await getCurrentUser()
  if (!user || sessionId.startsWith("guest-")) {
    return
  }
  const session = await getOwnedSession(sessionId, user.id)
  if (!session) return

  const db = await getDb()
  await db.delete(chatMessages).where(eq(chatMessages.sessionId, sessionId)).run()
  await db
    .delete(chatSessions)
    .where(and(eq(chatSessions.id, sessionId), eq(chatSessions.userId, user.id)))
    .run()
}

export async function generateChatTitle(message: string): Promise<string> {
  const apiKey = env.GEMINI_API_KEYS[0]
  if (!apiKey) return fallbackTitle(message)

  try {
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" })

    const prompt = `Summarize the following user message into a concise 3-6 word chat title. Return only the title text, no punctuation at the end, no quotes, no explanation.\n\nUser Message: "${message.slice(0, 500)}"`

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        maxOutputTokens: 20,
      }
    })

    const response = await result.response
    const text = response.text().trim()

    let title = text.replace(/^["']|["']$/g, "").replace(/\.$/, "").trim()
    if (title.length > 50) {
      title = title.substring(0, 47) + "..."
    }

    return title || fallbackTitle(message)
  } catch (err) {
    console.error("generateChatTitle failed, falling back to truncation:", err)
    return fallbackTitle(message)
  }
}

function fallbackTitle(message: string): string {
  const max = 40
  const trimmed = message.trim()
  return trimmed.length > max ? trimmed.slice(0, max) + "…" : trimmed
}

export async function updateSessionRequirements(sessionId: string, requirements: Record<string, unknown>): Promise<void> {
  const user = await getCurrentUser()
  if (!user || sessionId.startsWith("guest-")) {
    return
  }
  const session = await getOwnedSession(sessionId, user.id)
  if (!session) return

  const merged = { ...parseRequirements(session.requirements), ...requirements }
  const db = await getDb()
  await db
    .update(chatSessions)
    .set({ requirements: JSON.stringify(merged), updatedAt: new Date().toISOString() })
    .where(and(eq(chatSessions.id, sessionId), eq(chatSessions.userId, user.id)))
    .run()
}

export async function updateChatSessionTitle(
  sessionId: string,
  title: string,
  mode?: "deep_research" | "explore"
): Promise<void> {
  const user = await getCurrentUser()
  if (!user || sessionId.startsWith("guest-") || !UUID_RE.test(sessionId)) {
    return
  }
  const session = await getOwnedSession(sessionId, user.id)
  if (!session) return

  const cleanTitle = title.trim().slice(0, 200)
  const patch: Partial<typeof chatSessions.$inferInsert> = { updatedAt: new Date().toISOString() }
  if (cleanTitle) patch.title = cleanTitle
  if (mode === "deep_research" || mode === "explore") patch.mode = mode

  const db = await getDb()
  await db
    .update(chatSessions)
    .set(patch)
    .where(and(eq(chatSessions.id, sessionId), eq(chatSessions.userId, user.id)))
    .run()
}

export async function renameChatSession(sessionId: string, title: string): Promise<void> {
  return updateChatSessionTitle(sessionId, title)
}

export async function updateChatSessionPinned(sessionId: string, pinned: boolean): Promise<void> {
  const user = await getCurrentUser()
  if (!user || sessionId.startsWith("guest-")) {
    return
  }
  const session = await getOwnedSession(sessionId, user.id)
  if (!session) return

  const db = await getDb()
  await db
    .update(chatSessions)
    .set({ pinned: Boolean(pinned), updatedAt: new Date().toISOString() })
    .where(and(eq(chatSessions.id, sessionId), eq(chatSessions.userId, user.id)))
    .run()
}

export async function getSessionRequirements(sessionId: string): Promise<Record<string, unknown>> {
  const user = await getCurrentUser()
  if (!user || sessionId.startsWith("guest-")) {
    return {}
  }
  const session = await getOwnedSession(sessionId, user.id)
  if (!session) return {}
  return parseRequirements(session.requirements)
}
