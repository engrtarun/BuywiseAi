export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  picture: string | null;
}

export interface AuthProfile {
  id: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
  size: string | null;
  budget: number | null;
  theme_preference?: string | null;
  mode_preference?: string | null;
  custom_seed_color?: string | null;
  custom_primary_hsl?: string | null;
  tokens_used?: number;
  last_reset_at?: string | null;
}

export interface MeResponse {
  user: AuthUser | null;
  profile: AuthProfile | null;
}

export async function fetchMe(): Promise<MeResponse> {
  try {
    const res = await fetch("/api/auth/me", { cache: "no-store" });
    if (!res.ok) return { user: null, profile: null };
    const data = (await res.json()) as Partial<MeResponse>;
    return { user: data.user ?? null, profile: data.profile ?? null };
  } catch {
    return { user: null, profile: null };
  }
}

export async function updateMyProfile(patch: Record<string, unknown>): Promise<AuthProfile> {
  const res = await fetch("/api/profile", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string; profile?: AuthProfile };
  if (!res.ok || !data.profile) {
    throw new Error(data.error || "Failed to update profile");
  }
  return data.profile;
}

export async function signOutClient(): Promise<void> {
  try {
    await fetch("/api/auth/signout", { method: "POST" });
  } finally {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("bw-auth-changed"));
    }
  }
}
