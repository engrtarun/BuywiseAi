import { NextRequest, NextResponse } from "next/server";
import {
  OAUTH_NEXT_COOKIE,
  OAUTH_STATE_COOKIE,
  OAUTH_VERIFIER_COOKIE,
  buildGoogleAuthUrl,
  getGoogleConfig,
} from "@/lib/google-oauth";

export const dynamic = "force-dynamic";

function safeNext(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

export async function GET(req: NextRequest) {
  const origin = new URL(req.url).origin;
  const cfg = await getGoogleConfig(origin);
  if (!cfg.clientId || !cfg.clientSecret) {
    return NextResponse.redirect(new URL("/login?error=oauth_config", origin));
  }

  const { url, state, verifier } = await buildGoogleAuthUrl(cfg);
  const res = NextResponse.redirect(url);
  const secure = origin.startsWith("https://");
  const base = { httpOnly: true, sameSite: "lax" as const, secure, path: "/", maxAge: 600 };
  res.cookies.set(OAUTH_STATE_COOKIE, state, base);
  res.cookies.set(OAUTH_VERIFIER_COOKIE, verifier, base);
  res.cookies.set(OAUTH_NEXT_COOKIE, safeNext(req.nextUrl.searchParams.get("next")), base);
  return res;
}
