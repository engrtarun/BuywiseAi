import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "@/db/schema";

export interface AppEnv {
  DB?: any;
  NEXT_PUBLIC_SITE_URL?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  QWEN_API_KEY?: string;
  QWEN_BASE_URL?: string;
  QWEN_MODEL?: string;
  QWEN_ENDPOINT_URL?: string;
  SERPER_API_KEY?: string;
  [key: string]: unknown;
}

let cachedEnv: AppEnv | null = null;

export async function getAppEnv(): Promise<AppEnv> {
  if (cachedEnv) return cachedEnv;
  try {
    const ctx = await getCloudflareContext({ async: true });
    if (ctx?.env) {
      cachedEnv = ctx.env as unknown as AppEnv;
      return cachedEnv;
    }
  } catch {
    // Outside the Workers runtime (build, scripts) fall back to process.env.
  }
  return process.env as unknown as AppEnv;
}

export async function getDb() {
  const env = await getAppEnv();
  if (!env.DB) {
    throw new Error("D1 binding DB is not configured");
  }
  return drizzle(env.DB, { schema });
}
