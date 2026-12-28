export interface GitHubPushCommit {
  id?: string;
  message?: string;
  author?: { name?: string; username?: string };
  url?: string;
}

export interface GitHubPushPayload {
  ref?: string;
  before?: string;
  after?: string;
  created?: boolean;
  deleted?: boolean;
  forced?: boolean;
  compare?: string;
  commits?: GitHubPushCommit[];
  repository?: {
    full_name?: string;
    html_url?: string;
  };
  pusher?: { name?: string };
  sender?: { login?: string };
}

export interface PushIssue {
  title: string;
  body: string;
  labels: string[];
}

const MAX_TITLE_LENGTH = 200;
const MAX_COMMITS_IN_BODY = 20;

function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, Math.max(0, max - 1))}…`;
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> | null {
  if (hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) return null;
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i += 1) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

export async function verifyGitHubSignature(
  secret: string,
  payload: string,
  signatureHeader: string | null,
): Promise<boolean> {
  if (!secret || !signatureHeader?.startsWith("sha256=")) return false;
  const signature = hexToBytes(signatureHeader.slice("sha256=".length));
  if (!signature) return false;
  try {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
    return await crypto.subtle.verify(
      "HMAC",
      key,
      signature,
      new TextEncoder().encode(payload),
    );
  } catch {
    return false;
  }
}

export function buildPushIssue(payload: GitHubPushPayload, deliveryId: string): PushIssue | null {
  if (payload.deleted) return null;
  if (!Array.isArray(payload.commits) || payload.commits.length === 0) return null;
  if (!payload.ref || !payload.ref.startsWith("refs/heads/")) return null;

  const branch = payload.ref.slice("refs/heads/".length);
  const after = payload.after || payload.commits[payload.commits.length - 1]?.id || "unknown";
  const shortSha = after.slice(0, 7);
  const repoUrl = payload.repository?.html_url || "https://github.com/engrtarun/BuywiseAi";
  const compareUrl = payload.compare || `${repoUrl}/compare/${payload.before || "unknown"}...${after}`;
  const actor = payload.sender?.login
    ? `@${payload.sender.login}`
    : payload.pusher?.name || "unknown";
  const commits = payload.commits.filter((commit): commit is GitHubPushCommit => Boolean(commit));
  const first = commits[0];
  const firstMessage = (first?.message || after).split("\n")[0].trim();
  const title = truncate(
    `Update pushed to ${branch}: ${shortSha} — ${firstMessage || "repository update"}`,
    MAX_TITLE_LENGTH,
  );

  const lines: string[] = [
    "Automated issue created by the repository push webhook.",
    "",
    "## Push details",
    "",
    `- **Repository:** ${repoUrl}`,
    `- **Branch:** \`${branch}\``,
    `- **Head commit:** [\`${shortSha}\`](${repoUrl}/commit/${after})`,
    `- **Compare:** ${compareUrl}`,
    `- **Pushed by:** ${actor}`,
    `- **Commits:** ${commits.length}`,
    "",
    "## Commits",
    "",
  ];

  for (const commit of commits.slice(0, MAX_COMMITS_IN_BODY)) {
    const sha = (commit.id || "unknown").slice(0, 7);
    const message = truncate((commit.message || "").split("\n")[0].trim(), 160);
    const author = commit.author?.username || commit.author?.name;
    const suffix = author ? ` (${author})` : "";
    lines.push(`- [\`${sha}\`](${repoUrl}/commit/${commit.id || ""}) ${message}${suffix}`);
  }
  if (commits.length > MAX_COMMITS_IN_BODY) {
    lines.push(`- …and ${commits.length - MAX_COMMITS_IN_BODY} more commits`);
  }

  lines.push(
    "",
    "## Triage",
    "",
    "This issue is created automatically for visibility. Close it if no follow-up work is needed, or link it from a PR with `Closes #N` if the push needs a tracked change.",
    "",
    `<!-- github-push-webhook delivery=${truncate(deliveryId || "unknown", 80)} -->`,
  );

  return {
    title,
    body: lines.join("\n"),
    labels: ["type/chore", "area/ci", "status/needs-triage", "priority/low"],
  };
}
