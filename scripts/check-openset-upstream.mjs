#!/usr/bin/env node
/**
 * Check whether OpenMySet main has moved past the pinned baseline in
 * `.github/openset-sync.json`. Creates or updates one rolling Task issue when
 * it has, or exits 0 with no issue writes when the baseline is current.
 *
 * Usage:
 *   node scripts/check-openset-upstream.mjs [--repo owner/repo]
 *     [--baseline path] [--dry-run]
 *
 * Requires GITHUB_TOKEN or GH_TOKEN with access to read the upstream repo and
 * write issues in the target repo. In GitHub Actions, use the built-in token
 * with `issues: write` and `contents: read` permissions.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KIT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const DEFAULT_REPO = "engrtarun/BuywiseAi";
const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const SHA_PATTERN = /^[0-9a-f]{40}$/;

export const UPSTREAM_ISSUE_MARKER = "<!-- openset-upstream-watch -->";
export const UPSTREAM_ISSUE_TITLE =
  "[Task] OpenMySet upstream update available";
export const UPSTREAM_ISSUE_TYPE = "Task";
export const UPSTREAM_ISSUE_MILESTONE = "Repository updates";
export const UPSTREAM_ISSUE_LABELS = [
  "type/chore",
  "area/workflow",
  "area/ci",
  "status/needs-triage",
  "priority/medium",
];
const COMMIT_PREVIEW_LIMIT = 10;
const FILE_PREVIEW_LIMIT = 25;

export function parseArgs(argv, env = process.env) {
  const options = {
    repo: env.GITHUB_REPOSITORY || "",
    baseline: "",
    dryRun: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--repo") {
      options.repo = argv[++i] || "";
      if (!options.repo) throw new Error("--repo requires owner/repo.");
    } else if (arg === "--baseline") {
      options.baseline = argv[++i] || "";
      if (!options.baseline) throw new Error("--baseline requires a path.");
    } else if (arg === "--dry-run") {
      options.dryRun = true;
    } else if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return options;
}

export function resolveRepo(explicitRepo = "", env = process.env) {
  const repo = (explicitRepo || env.GITHUB_REPOSITORY || DEFAULT_REPO).trim();
  if (!REPO_PATTERN.test(repo)) {
    throw new Error(`Repository must be in owner/repo form; got "${repo}".`);
  }
  return repo;
}

export function validateBaseline(baseline) {
  if (!baseline || typeof baseline !== "object" || Array.isArray(baseline)) {
    throw new Error("Baseline must be a JSON object.");
  }
  const upstream =
    typeof baseline.upstream === "string" ? baseline.upstream.trim() : "";
  if (!REPO_PATTERN.test(upstream)) {
    throw new Error(
      `Baseline upstream must be owner/repo; got "${baseline.upstream ?? ""}".`,
    );
  }
  const ref = typeof baseline.ref === "string" ? baseline.ref.trim() : "";
  if (!ref || /\s/.test(ref)) {
    throw new Error(`Baseline ref is invalid: "${baseline.ref ?? ""}".`);
  }
  const sha =
    typeof baseline.sha === "string" ? baseline.sha.trim().toLowerCase() : "";
  if (!SHA_PATTERN.test(sha)) {
    throw new Error(
      `Baseline sha must be a 40-character commit SHA; got "${baseline.sha ?? ""}".`,
    );
  }
  const syncedAt =
    typeof baseline.syncedAt === "string" ? baseline.syncedAt.trim() : "";
  if (!syncedAt || Number.isNaN(Date.parse(syncedAt))) {
    throw new Error(
      `Baseline syncedAt must be an ISO date; got "${baseline.syncedAt ?? ""}".`,
    );
  }
  return { upstream, ref, sha, syncedAt };
}

export function getCompareUrl({ baseline, latestSha, compare }) {
  if (compare && typeof compare.html_url === "string" && compare.html_url) {
    return compare.html_url;
  }
  return `https://github.com/${baseline.upstream}/compare/${baseline.sha}...${latestSha}`;
}

export function buildIssueBody({ baseline, latestSha, compare = {} }) {
  const upstreamUrl = `https://github.com/${baseline.upstream}`;
  const compareUrl = getCompareUrl({ baseline, latestSha, compare });
  const commits = Array.isArray(compare.commits) ? compare.commits : [];
  const files = Array.isArray(compare.files) ? compare.files : [];
  const totalCommits =
    Number.isFinite(compare.total_commits)
      ? compare.total_commits
      : Number.isFinite(compare.ahead_by)
        ? compare.ahead_by
        : commits.length;

  const commitLines = commits.slice(0, COMMIT_PREVIEW_LIMIT).map((commit) => {
    const sha = typeof commit?.sha === "string" ? commit.sha : "";
    const title = String(commit?.commit?.message || "")
      .split("\n")[0]
      .trim();
    const url =
      typeof commit?.html_url === "string" && commit.html_url
        ? commit.html_url
        : `${upstreamUrl}/commit/${sha}`;
    return `- [\`${sha.slice(0, 7) || "unknown"}\`](${url}) ${title || "(no message)"}`;
  });
  if (commits.length > COMMIT_PREVIEW_LIMIT) {
    commitLines.push(
      `- ...and ${commits.length - COMMIT_PREVIEW_LIMIT} more in the compare view.`,
    );
  }
  if (commitLines.length === 0) {
    commitLines.push("- No commit details returned by the compare API.");
  }

  const fileLines = files.slice(0, FILE_PREVIEW_LIMIT).map((file) => {
    const status = String(file?.status || "modified");
    const stats = [];
    if (Number.isFinite(file?.additions)) stats.push(`+${file.additions}`);
    if (Number.isFinite(file?.deletions)) stats.push(`-${file.deletions}`);
    return `- \`${status}\` \`${file?.filename || "unknown"}\`${stats.length ? ` (${stats.join("/")})` : ""}`;
  });
  if (files.length > FILE_PREVIEW_LIMIT) {
    fileLines.push(
      `- ...and ${files.length - FILE_PREVIEW_LIMIT} more in the compare view.`,
    );
  }
  if (fileLines.length === 0) {
    fileLines.push("- No changed-file details returned by the compare API.");
  }

  const lines = [
    UPSTREAM_ISSUE_MARKER,
    "## Upstream OpenMySet update available",
    "",
    `Pinned baseline: \`${baseline.sha}\` (synced ${baseline.syncedAt})`,
    `Latest \`${baseline.upstream}@${baseline.ref}\`: \`${latestSha}\``,
    `Compare: ${compareUrl}`,
  ];
  if (typeof compare.status === "string" && compare.status) {
    lines.push(
      `Compare status: \`${compare.status}\`${Number.isFinite(compare.ahead_by) ? ` (ahead by ${compare.ahead_by})` : ""}`,
    );
  }
  lines.push(
    "",
    "This is a rolling watcher issue. It is created or updated when OpenMySet changes and stays open until an adopting PR updates `.github/openset-sync.json`.",
    "",
    `### Commits (${totalCommits})`,
    ...commitLines,
    "",
    `### Changed files (${files.length})`,
    ...fileLines,
    "",
    "### How to adopt",
    "1. Review the compare link and the changed files above.",
    `2. Use or open an adopting branch for this issue (for example \`chore/issue-<n>-openset-upstream-${latestSha.slice(0, 7)}\`), following the issue-first workflow.`,
    "3. Adapt only the relevant kit changes. Preserve BuyWise-specific edits in `AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/SETUP.md`, `docs/TRANSLATIONS.md`, and application code; do not copy upstream application code, README branding, or installers blindly.",
    `4. In the adopting PR, update \`.github/openset-sync.json\`: set \`sha\` to \`${latestSha}\` and \`syncedAt\` to the adoption date.`,
    "5. Run `npm run check`, `npm test`, `node scripts/check-readmes.mjs`, and the relevant CI checks. Open a PR with `Closes #<n>`, the issue labels, and the milestone.",
    "6. After the adopting PR merges, the next watcher run reports up to date; close this issue once no further changes remain.",
  );
  if (commits.length >= 250 || files.length >= 300) {
    lines.push(
      "",
      "> Note: the GitHub compare API caps commit and file lists (250 commits / 300 files); use the compare link for the complete diff.",
    );
  }
  return lines.join("\n");
}

export function findOpenWatcherIssue(issues) {
  if (!Array.isArray(issues)) return null;
  return (
    issues.find(
      (issue) =>
        issue &&
        !issue.pull_request &&
        typeof issue.body === "string" &&
        issue.body.includes(UPSTREAM_ISSUE_MARKER),
    ) || null
  );
}

export function buildIssuePayload({ baseline, latestSha, compare, milestone }) {
  return {
    title: UPSTREAM_ISSUE_TITLE,
    body: buildIssueBody({ baseline, latestSha, compare }),
    labels: [...UPSTREAM_ISSUE_LABELS],
    milestone,
    type: UPSTREAM_ISSUE_TYPE,
  };
}

export function createGitHubRequest({
  token,
  fetchImpl = fetch,
  apiBase = process.env.GITHUB_API_URL || "https://api.github.com",
}) {
  if (!token) {
    throw new Error(
      "GITHUB_TOKEN or GH_TOKEN is required to call the GitHub API.",
    );
  }
  const base = apiBase.replace(/\/+$/, "");
  return async function request(method, endpoint, body) {
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "buywise-openset-watcher",
      "X-GitHub-Api-Version": "2026-03-10",
    };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const response = await fetchImpl(`${base}${endpoint}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(30000),
    });
    const text = await response.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          `GitHub API ${method} ${endpoint} returned non-JSON (${response.status}).`,
        );
      }
    }
    if (!response.ok) {
      const detail =
        data && typeof data === "object" && typeof data.message === "string"
          ? data.message
          : text.slice(0, 200);
      throw new Error(
        `GitHub API ${method} ${endpoint} failed (${response.status}): ${detail}`,
      );
    }
    return data;
  };
}

async function resolveMilestoneNumber(request, repo) {
  const milestones = await request(
    "GET",
    `/repos/${repo}/milestones?state=open&per_page=100`,
  );
  const match = (Array.isArray(milestones) ? milestones : []).find(
    (milestone) =>
      typeof milestone?.title === "string" &&
      milestone.title.toLowerCase() === UPSTREAM_ISSUE_MILESTONE.toLowerCase(),
  );
  if (!match || !Number.isInteger(match.number)) {
    throw new Error(
      `Milestone "${UPSTREAM_ISSUE_MILESTONE}" not found or closed in ${repo}; create or reopen it before the watcher runs.`,
    );
  }
  return match.number;
}

export async function runWatcher({
  repo,
  baseline,
  request,
  dryRun = false,
  log = console.log,
}) {
  const config = validateBaseline(baseline);
  const repoName = resolveRepo(repo);
  if (typeof request !== "function") {
    throw new Error("runWatcher requires a request(method, endpoint, body) function.");
  }

  const latest = await request(
    "GET",
    `/repos/${config.upstream}/commits/${encodeURIComponent(config.ref)}`,
  );
  const latestSha =
    typeof latest?.sha === "string" ? latest.sha.trim().toLowerCase() : "";
  if (!SHA_PATTERN.test(latestSha)) {
    throw new Error(
      `Upstream commit response for ${config.upstream}@${config.ref} did not include a valid SHA.`,
    );
  }
  if (latestSha === config.sha) {
    log(
      `OpenMySet ${config.upstream}@${config.ref} is up to date at ${latestSha}.`,
    );
    return { status: "up-to-date", latestSha, issue: null };
  }

  let compare;
  try {
    compare = await request(
      "GET",
      `/repos/${config.upstream}/compare/${encodeURIComponent(`${config.sha}...${config.ref}`)}`,
    );
  } catch (error) {
    if (!/\b404\b/.test(String(error?.message || ""))) throw error;
    compare = {
      html_url: getCompareUrl({ baseline: config, latestSha }),
      status: "unknown",
      commits: [],
      files: [],
    };
    log(
      `Warning: compare ${config.sha}...${config.ref} returned 404; summary is limited to the compare link.`,
    );
  }
  compare = compare && typeof compare === "object" ? compare : {};
  const compareUrl = getCompareUrl({
    baseline: config,
    latestSha,
    compare,
  });

  const issues = await request(
    "GET",
    `/repos/${repoName}/issues?state=open&sort=updated&direction=desc&per_page=100`,
  );
  const existing = findOpenWatcherIssue(issues);
  const body = buildIssueBody({ baseline: config, latestSha, compare });

  if (dryRun) {
    const action = existing
      ? `would update issue #${existing.number}`
      : "would create a new issue";
    log(
      `[dry-run] OpenMySet update detected: ${config.sha} -> ${latestSha}`,
    );
    log(
      `[dry-run] ${action} "${UPSTREAM_ISSUE_TITLE}" with labels ${UPSTREAM_ISSUE_LABELS.join(", ")} and milestone "${UPSTREAM_ISSUE_MILESTONE}".`,
    );
    log(body);
    return {
      status: existing ? "dry-run-update" : "dry-run-create",
      latestSha,
      compareUrl,
      body,
      existingIssueNumber: existing?.number ?? null,
    };
  }

  const milestone = await resolveMilestoneNumber(request, repoName);
  const payload = buildIssuePayload({
    baseline: config,
    latestSha,
    compare,
    milestone,
  });

  if (existing) {
    if (existing.body === body) {
      log(
        `OpenMySet update ${latestSha} is already tracked in issue #${existing.number}.`,
      );
      return {
        status: "unchanged",
        latestSha,
        compareUrl,
        issue: existing,
      };
    }
    const updated = await request(
      "PATCH",
      `/repos/${repoName}/issues/${existing.number}`,
      payload,
    );
    log(`Updated OpenMySet upstream issue #${existing.number}: ${latestSha}`);
    return { status: "updated", latestSha, compareUrl, issue: updated };
  }

  const created = await request("POST", `/repos/${repoName}/issues`, payload);
  log(`Created OpenMySet upstream issue #${created.number}: ${latestSha}`);
  return { status: "created", latestSha, compareUrl, issue: created };
}

export async function main(argv = process.argv.slice(2), env = process.env) {
  const options = parseArgs(argv, env);
  if (options.help) {
    console.log(
      "Usage: node scripts/check-openset-upstream.mjs [--repo owner/repo] [--baseline path] [--dry-run]",
    );
    return null;
  }
  const repo = resolveRepo(options.repo, env);
  const baselinePath = options.baseline
    ? path.resolve(options.baseline)
    : path.join(KIT_ROOT, ".github", "openset-sync.json");
  const baseline = JSON.parse(await readFile(baselinePath, "utf8"));
  const token = env.GITHUB_TOKEN || env.GH_TOKEN;
  const request = createGitHubRequest({
    token,
    apiBase: env.GITHUB_API_URL,
  });
  return runWatcher({
    repo,
    baseline,
    request,
    dryRun: options.dryRun,
    log: console.log,
  });
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  main().catch((error) => {
    console.error(`check-openset-upstream failed: ${error.message}`);
    process.exitCode = 1;
  });
}
