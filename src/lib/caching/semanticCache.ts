import type { SearchedProduct } from "@/lib/agents/search";

export interface CachedResponse {
  responseTexts: string[];
  products: SearchedProduct[] | null;
}

export interface SemanticCacheHit {
  type: "HARD_HIT" | "SOFT_HIT" | "MISS";
  payload: CachedResponse | null;
  score: number;
}

/**
 * Vector cache is disabled until an embedding model is available on the
 * self-hosted Qwen endpoint. Qwen2.5-Coder is a chat model, not an embedding
 * model, so we keep the public API stable and return cache misses.
 */
export async function checkSemanticCache(
  _query: string,
  _sessionId: string
): Promise<SemanticCacheHit> {
  return { type: "MISS", payload: null, score: 0 };
}

export async function storeInSemanticCache(
  _query: string,
  _payload: CachedResponse,
  _sessionId: string
): Promise<void> {
  // No-op while semantic cache is disabled.
}
