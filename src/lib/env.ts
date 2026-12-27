function clean(value: string | undefined): string {
  return (value ?? "").trim().replace(/^["']|["']$/g, "").trim();
}

function gatherKeys(prefix: string, filterFn?: (value: string) => boolean): string[] {
  const keys: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const val = clean(process.env[`${prefix}_${i}`] || process.env[`${prefix}${i}`]);
    if (val) keys.push(val);
  }
  if (keys.length === 0) {
    const legacy = process.env[`${prefix}S`] || process.env[prefix];
    if (legacy) {
      for (const item of legacy.split(",")) {
        const val = clean(item);
        if (val) keys.push(val);
      }
    }
  }
  return Array.from(new Set(keys)).filter((key) => !filterFn || filterFn(key));
}

export const env = {
  get GEMINI_API_KEYS(): string[] {
    return gatherKeys("GEMINI_API_KEY");
  },
  get GROQ_API_KEY(): string[] {
    return gatherKeys("GROQ_API_KEY", (key) => key.startsWith("gsk_"));
  },
  get SERPER_API_KEYS(): string[] {
    return gatherKeys("SERPER_API_KEY");
  },
  get SERPER_API_KEY(): string {
    return gatherKeys("SERPER_API_KEY")[0] || "";
  },
  get UPSTASH_VECTOR_REST_URL(): string {
    return clean(process.env.UPSTASH_VECTOR_REST_URL);
  },
  get UPSTASH_VECTOR_REST_TOKEN(): string {
    return clean(process.env.UPSTASH_VECTOR_REST_TOKEN);
  },
  get NEXT_PUBLIC_SITE_URL(): string {
    return clean(process.env.NEXT_PUBLIC_SITE_URL) || "https://buywiseai.pages.dev";
  },
  get GOOGLE_CLIENT_ID(): string {
    return clean(process.env.GOOGLE_CLIENT_ID);
  },
  get GOOGLE_CLIENT_SECRET(): string {
    return clean(process.env.GOOGLE_CLIENT_SECRET);
  },
};

export type Env = typeof env;
