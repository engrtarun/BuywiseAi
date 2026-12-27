import { getAppEnv } from "./cloudflare";
import { pkceChallenge, randomToken, safeEqual } from "./security";

export const OAUTH_STATE_COOKIE = "bw_oauth_state";
export const OAUTH_VERIFIER_COOKIE = "bw_oauth_verifier";
export const OAUTH_NEXT_COOKIE = "bw_oauth_next";
export const SESSION_COOKIE = "bw_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

export interface GoogleConfig {
  clientId: string;
  clientSecret: string;
  siteUrl: string;
  redirectUri: string;
}

export interface GoogleUser {
  sub: string;
  email: string;
  name?: string;
  picture?: string;
}

export async function getGoogleConfig(origin?: string): Promise<GoogleConfig> {
  const appEnv = await getAppEnv();
  const clientId = String(appEnv.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID || "");
  const clientSecret = String(appEnv.GOOGLE_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET || "");
  const siteUrl = String(
    process.env.NEXT_PUBLIC_SITE_URL || appEnv.NEXT_PUBLIC_SITE_URL || origin || "https://buywiseai.pages.dev"
  ).replace(/\/+$/, "");
  return {
    clientId,
    clientSecret,
    siteUrl,
    redirectUri: `${siteUrl}/api/auth/google/callback`,
  };
}

export async function buildGoogleAuthUrl(cfg: GoogleConfig): Promise<{ url: string; state: string; verifier: string }> {
  const state = randomToken(24);
  const verifier = randomToken(48);
  const challenge = await pkceChallenge(verifier);

  const params = new URLSearchParams({
    client_id: cfg.clientId,
    redirect_uri: cfg.redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
    prompt: "select_account",
    access_type: "online",
  });

  return {
    url: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`,
    state,
    verifier,
  };
}

export function verifyOAuthState(received: string | null, expected: string | undefined): boolean {
  return Boolean(received && expected && safeEqual(received, expected));
}

export async function exchangeCodeForUser(
  code: string,
  redirectUri: string,
  codeVerifier: string,
  cfg: GoogleConfig
): Promise<GoogleUser> {
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
      code_verifier: codeVerifier,
    }).toString(),
  });

  const tokenData = (await tokenRes.json().catch(() => ({}))) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };
  if (!tokenRes.ok || !tokenData.access_token) {
    throw new Error(`Google token exchange failed (${tokenRes.status}): ${tokenData.error || tokenData.error_description || "unknown error"}`);
  }

  const userRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  const userData = (await userRes.json().catch(() => ({}))) as {
    sub?: string;
    email?: string;
    email_verified?: boolean;
    name?: string;
    picture?: string;
  };
  if (!userRes.ok || !userData.sub || !userData.email) {
    throw new Error(`Google userinfo failed (${userRes.status})`);
  }
  if (userData.email_verified === false) {
    throw new Error("Google account email is not verified");
  }

  return {
    sub: userData.sub,
    email: userData.email,
    name: userData.name,
    picture: userData.picture,
  };
}
