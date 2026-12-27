import { NextResponse } from "next/server";
import { destroyCurrentSession } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/google-oauth";

export const dynamic = "force-dynamic";

export async function POST() {
  await destroyCurrentSession();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return res;
}
