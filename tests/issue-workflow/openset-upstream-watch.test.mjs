import assert from "node:assert/strict";
import test from "node:test";
import {
  buildIssueBody,
  findOpenWatcherIssue,
  runWatcher,
  UPSTREAM_ISSUE_LABELS,
  UPSTREAM_ISSUE_MARKER,
  UPSTREAM_ISSUE_MILESTONE,
  UPSTREAM_ISSUE_TITLE,
  UPSTREAM_ISSUE_TYPE,
  validateBaseline,
} from "../../scripts/check-openset-upstream.mjs";

const BASELINE = {
  upstream: "engrtarun/OpenMySet",
  ref: "main",
  sha: "a".repeat(40),
  syncedAt: "2026-12-28T00:00:00Z",
};
const LATEST_SHA = "b".repeat(40);
const REPO = "engrtarun/BuywiseAi";
const COMPARE = {
  html_url: `https://github.com/engrtarun/OpenMySet/compare/${BASELINE.sha}...${LATEST_SHA}`,
  status: "ahead",
  ahead_by: 2,
  total_commits: 2,
  commits: [
    {
      sha: LATEST_SHA,
      html_url: `https://github.com/engrtarun/OpenMySet/commit/${LATEST_SHA}`,
      commit: { message: "feat(workflow): add upstream watcher\n\nDetails" },
    },
  ],
  files: [
    {
      filename: "scripts/apply-workflow.mjs",
      status: "modified",
      additions: 4,
      deletions: 1,
    },
  ],
};

function createMockRequest(handler) {
  const calls = [];
  async function request(method, endpoint, body) {
    calls.push({ method, endpoint, body });
    return handler(method, endpoint, body);
  }
  return { request, calls };
}

function createHandler({
  latestSha = LATEST_SHA,
  issues = [],
  milestones = [{ number: 2, title: UPSTREAM_ISSUE_MILESTONE, state: "open" }],
} = {}) {
  return (method, endpoint, body) => {
    if (
      method === "GET" &&
      endpoint === `/repos/engrtarun/OpenMySet/commits/main`
    ) {
      return { sha: latestSha };
    }
    if (
      method === "GET" &&
      endpoint.startsWith("/repos/engrtarun/OpenMySet/compare/")
    ) {
      return COMPARE;
    }
    if (method === "GET" && endpoint.startsWith(`/repos/${REPO}/issues?`)) {
      return issues;
    }
    if (
      method === "GET" &&
      endpoint.startsWith(`/repos/${REPO}/milestones?`)
    ) {
      return milestones;
    }
    if (method === "POST" && endpoint === `/repos/${REPO}/issues`) {
      return { number: 99, ...body };
    }
    if (method === "PATCH" && endpoint.startsWith(`/repos/${REPO}/issues/`)) {
      return { number: 42, ...body };
    }
    throw new Error(`Unexpected request: ${method} ${endpoint}`);
  };
}

test("baseline match exits up to date without listing or writing issues", async () => {
  for (const dryRun of [false, true]) {
    const { request, calls } = createMockRequest(
      createHandler({ latestSha: BASELINE.sha }),
    );
    const logs = [];
    const result = await runWatcher({
      repo: REPO,
      baseline: BASELINE,
      request,
      dryRun,
      log: (line) => logs.push(line),
    });
    assert.equal(result.status, "up-to-date");
    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "GET");
    assert.match(logs.join("\n"), /up to date/);
  }
});

test("new upstream commits create one Task issue with labels, milestone, and compare details", async () => {
  const { request, calls } = createMockRequest(createHandler());
  const logs = [];
  const result = await runWatcher({
    repo: REPO,
    baseline: BASELINE,
    request,
    log: (line) => logs.push(line),
  });
  assert.equal(result.status, "created");
  const writes = calls.filter((call) => call.method !== "GET");
  assert.equal(writes.length, 1);
  const post = writes[0];
  assert.equal(post.method, "POST");
  assert.equal(post.endpoint, `/repos/${REPO}/issues`);
  assert.equal(post.body.title, UPSTREAM_ISSUE_TITLE);
  assert.equal(post.body.type, UPSTREAM_ISSUE_TYPE);
  assert.deepEqual(post.body.labels, UPSTREAM_ISSUE_LABELS);
  assert.equal(post.body.milestone, 2);
  assert.ok(post.body.body.startsWith(UPSTREAM_ISSUE_MARKER));
  assert.match(post.body.body, new RegExp(BASELINE.sha));
  assert.match(post.body.body, new RegExp(LATEST_SHA));
  assert.match(post.body.body, /scripts\/apply-workflow\.mjs/);
  assert.match(post.body.body, /feat\(workflow\): add upstream watcher/);
  assert.match(post.body.body, /\.github\/openset-sync\.json/);
  assert.match(post.body.body, /Closes #<n>/);
  assert.match(post.body.body, /npm test/);
  assert.match(logs.join("\n"), /Created OpenMySet upstream issue #99/);
});

test("existing rolling issue is updated instead of creating a duplicate", async () => {
  const existing = {
    number: 42,
    state: "open",
    body: `${UPSTREAM_ISSUE_MARKER}\nold summary`,
  };
  const { request, calls } = createMockRequest(
    createHandler({ issues: [existing] }),
  );
  const result = await runWatcher({
    repo: REPO,
    baseline: BASELINE,
    request,
    log: () => {},
  });
  assert.equal(result.status, "updated");
  const writes = calls.filter((call) => call.method !== "GET");
  assert.equal(writes.length, 1);
  assert.equal(writes[0].method, "PATCH");
  assert.equal(writes[0].endpoint, `/repos/${REPO}/issues/42`);
  assert.equal(writes[0].body.type, UPSTREAM_ISSUE_TYPE);
  assert.deepEqual(writes[0].body.labels, UPSTREAM_ISSUE_LABELS);
  assert.equal(writes[0].body.milestone, 2);
  assert.match(writes[0].body.body, new RegExp(LATEST_SHA));
});

test("rolling issue with the same generated body is left untouched (no duplicate writes)", async () => {
  const body = buildIssueBody({
    baseline: BASELINE,
    latestSha: LATEST_SHA,
    compare: COMPARE,
  });
  const existing = { number: 42, state: "open", body };
  const { request, calls } = createMockRequest(
    createHandler({ issues: [existing] }),
  );
  const result = await runWatcher({
    repo: REPO,
    baseline: BASELINE,
    request,
    log: () => {},
  });
  assert.equal(result.status, "unchanged");
  assert.equal(calls.filter((call) => call.method !== "GET").length, 0);
});

test("marker text in a pull request entry is ignored when finding the rolling issue", async () => {
  const pullRequestEntry = {
    number: 12,
    body: `${UPSTREAM_ISSUE_MARKER}\nlooks like an issue but is a PR`,
    pull_request: {},
  };
  const { request, calls } = createMockRequest(
    createHandler({ issues: [pullRequestEntry] }),
  );
  const result = await runWatcher({
    repo: REPO,
    baseline: BASELINE,
    request,
    log: () => {},
  });
  assert.equal(result.status, "created");
  assert.equal(
    calls.filter((call) => call.method === "POST").length,
    1,
  );
});

test("dry run with a new upstream commit reports the plan without writes", async () => {
  const existing = {
    number: 42,
    state: "open",
    body: `${UPSTREAM_ISSUE_MARKER}\nold summary`,
  };
  const { request, calls } = createMockRequest(
    createHandler({ issues: [existing] }),
  );
  const logs = [];
  const result = await runWatcher({
    repo: REPO,
    baseline: BASELINE,
    request,
    dryRun: true,
    log: (line) => logs.push(line),
  });
  assert.equal(result.status, "dry-run-update");
  assert.equal(calls.filter((call) => call.method !== "GET").length, 0);
  assert.match(logs.join("\n"), /\[dry-run\] would update issue #42/);
  assert.match(logs.join("\n"), new RegExp(LATEST_SHA));
});

test("validateBaseline rejects invalid upstream, SHA, ref, and timestamp", () => {
  assert.throws(() => validateBaseline(null), /JSON object/);
  assert.throws(
    () => validateBaseline({ ...BASELINE, upstream: "not-a-repo" }),
    /upstream/,
  );
  assert.throws(
    () => validateBaseline({ ...BASELINE, sha: "abc123" }),
    /40-character/,
  );
  assert.throws(
    () => validateBaseline({ ...BASELINE, ref: "bad ref" }),
    /ref/,
  );
  assert.throws(
    () => validateBaseline({ ...BASELINE, syncedAt: "not a date" }),
    /syncedAt/,
  );
});

test("findOpenWatcherIssue ignores issues without the marker", () => {
  assert.equal(
    findOpenWatcherIssue([{ number: 1, body: "unrelated" }]),
    null,
  );
});
