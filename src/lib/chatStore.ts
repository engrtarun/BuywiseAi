import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "./auth";
import { getDb } from "./cloudflare";
import { chatSessions } from "@/db/schema";
import { UUID_RE } from "./security";

export interface ChatHistoryItem {
  role: string;
  content: string;
}

export interface BackendContext {
  chatId: string;
  messageCount: number;
  lastActive: string;
  history: ChatHistoryItem[];
  context: Record<string, any>;
  memory: {
    userLanguagePreference?: string;
    generalProfileSummary?: string;
    preferredCategories?: string[];
  };
}

function parseRequirements(raw: unknown): Record<string, any> {
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed as Record<string, any>;
    } catch {
      return {};
    }
  }
  return {};
}

async function getOwnedSession(chatId: string) {
  if (!UUID_RE.test(chatId)) return null;
  const user = await getCurrentUser();
  if (!user) return null;
  const db = await getDb();
  const row = await db
    .select()
    .from(chatSessions)
    .where(and(eq(chatSessions.id, chatId), eq(chatSessions.userId, user.id)))
    .get();
  return row ?? null;
}

export async function loadBackendContext(
  chatId: string,
  fallback: BackendContext,
  overrideHistory?: ChatHistoryItem[]
): Promise<BackendContext> {
  try {
    const row = await getOwnedSession(chatId);
    if (!row) return fallback;
    const saved = parseRequirements(row.requirements).__context as Partial<BackendContext> | undefined;
    if (!saved || typeof saved !== "object") return fallback;
    return {
      ...fallback,
      ...saved,
      chatId: saved.chatId || chatId,
      history: overrideHistory ?? saved.history ?? fallback.history,
      context: { ...(saved.context || {}), ...(fallback.context || {}) },
      memory: saved.memory || fallback.memory,
    };
  } catch (err) {
    console.warn("[chatStore] loadBackendContext failed:", err);
    return fallback;
  }
}

export async function saveBackendContext(chatId: string, context: BackendContext): Promise<void> {
  try {
    const row = await getOwnedSession(chatId);
    if (!row) return;
    const stored = parseRequirements(row.requirements);
    stored.__context = context;
    const db = await getDb();
    await db
      .update(chatSessions)
      .set({ requirements: JSON.stringify(stored), updatedAt: new Date().toISOString() })
      .where(eq(chatSessions.id, chatId))
      .run();
  } catch (err) {
    console.warn("[chatStore] saveBackendContext failed:", err);
  }
}
