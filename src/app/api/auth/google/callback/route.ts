import { NextRequest, NextResponse } from "next/server";
import {
  OAUTH_NEXT_COOKIE,
  OAUTH_STATE_COOKIE,
  OAUTH_VERIFIER_COOKIE,
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  exchangeCodeForUser,
  getGoogleConfig,
  verifyOAuthState,
} from "@/lib/google-oauth";
import { createUserSession, findOrCreateGoogleUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

function clearOAuthCookies(res: NextResponse) {
  for (const name of [OAUTH_STATE_COOKIE, OAUTH_VERIFIER_COOKIE, OAUTH_NEXT_COOKIE]) {
    res.cookies.set(name, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  }
}

export async function GET(req: NextRequest) {
  const origin = new URL(req.url).origin;
  const secure = origin.startsWith("https://");

  if (req.nextUrl.searchParams.get("error")) {
    const res = NextResponse.redirect(new URL("/login?error=oauth_denied", origin));
    clearOAuthCookies(res);
    return res;
  }

  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const expectedState = req.cookies.get(OAUTH_STATE_COOKIE)?.value;
  const verifier = req.cookies.get(OAUTH_VERIFIER_COOKIE)?.value;
  const next = req.cookies.get(OAUTH_NEXT_COOKIE)?.value || "/";

  if (!code || !verifier || !verifyOAuthState(state, expectedState)) {
    const res = NextResponse.redirect(new URL("/login?error=oauth_state", origin));
    clearOAuthCookies(res);
    return res;
  }

  try {
    const cfg = await getGoogleConfig(origin);
    if (!cfg.clientId || !cfg.clientSecret) {
      const res = NextResponse.redirect(new URL("/login?error=oauth_config", origin));
      clearOAuthCookies(res);
      return res;
    }
    const googleUser = await exchangeCodeForUser(code, cfg.redirectUri, verifier, cfg);
    const user = await findOrCreateGoogleUser(googleUser);
    const session = await createUserSession(user.id);

    const target = next.startsWith("/") && !next.startsWith("//") ? next : "/";
    const res = NextResponse.redirect(new URL(target, origin));
    res.cookies.set(SESSION_COOKIE, session.value, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    });
    clearOAuthCookies(res);
    return res;
  } catch (err) {
    console.error("[auth/callback] Google OAuth failed:", err);
    const res = NextResponse.redirect(new URL("/login?error=oauth_failed", origin));
    clearOAuthCookies(res);
    return res;
  }
}
