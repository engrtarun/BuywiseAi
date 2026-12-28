import { NextRequest, NextResponse } from "next/server";
import { buildPushIssue, verifyGitHubSignature, type GitHubPushPayload } from "@/lib/github-webhook";

export const dynamic = "force-dynamic";

const REPOSITORY = "engrtarun/BuywiseAi";
const GITHUB_API = "https://api.github.com";
const AUTO_ISSUE_MILESTONE = 2;
const MAX_BODY_BYTES = 2 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET;
  const token = process.env.GITHUB_AUTO_ISSUE_TOKEN;
  if (!secret || !token) {
    return NextResponse.json({ error: "Webhook is not configured" }, { status: 500 });
  }

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  const rawBody = await req.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  const signatureValid = await verifyGitHubSignature(
    secret,
    rawBody,
    req.headers.get("x-hub-signature-256"),
  );
  if (!signatureValid) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = req.headers.get("x-github-event");
  if (event === "ping") {
    return NextResponse.json({ ok: true, event: "ping" });
  }
  if (event !== "push") {
    return NextResponse.json({ ok: true, ignored: `event:${event || "unknown"}` });
  }

  let payload: GitHubPushPayload;
  try {
    payload = JSON.parse(rawBody) as GitHubPushPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (payload.repository?.full_name !== REPOSITORY) {
    return NextResponse.json({ ok: true, ignored: "repository" });
  }

  const deliveryId = req.headers.get("x-github-delivery") || "";
  const issue = buildPushIssue(payload, deliveryId);
  if (!issue) {
    return NextResponse.json({ ok: true, ignored: "push" });
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "buywiseai-github-webhook",
  };

  const createRes = await fetch(`${GITHUB_API}/repos/${REPOSITORY}/issues`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      title: issue.title,
      body: issue.body,
      labels: issue.labels,
      milestone: AUTO_ISSUE_MILESTONE,
      type: "Task",
    }),
  });

  if (!createRes.ok) {
    console.error("[github-webhook] issue create failed", createRes.status, await createRes.text());
    return NextResponse.json({ error: "GitHub issue creation failed" }, { status: 502 });
  }

  const created = (await createRes.json()) as {
    number?: number;
    html_url?: string;
    type?: { name?: string } | null;
  };

  if (created.number && created.type?.name !== "Task") {
    const typeRes = await fetch(`${GITHUB_API}/repos/${REPOSITORY}/issues/${created.number}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ type: "Task" }),
    });
    if (!typeRes.ok) {
      console.error("[github-webhook] issue type update failed", typeRes.status, await typeRes.text());
    }
  }

  return NextResponse.json(
    { ok: true, issue: created.number, url: created.html_url },
    { status: 201 },
  );
}
