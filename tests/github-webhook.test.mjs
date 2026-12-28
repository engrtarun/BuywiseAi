import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { buildPushIssue, verifyGitHubSignature } from "../src/lib/github-webhook.ts";

test("verifyGitHubSignature accepts a valid sha256 signature and rejects tampering", async () => {
  const secret = "test-secret";
  const payload = JSON.stringify({ hello: "world" });
  const signature = `sha256=${createHmac("sha256", secret).update(payload).digest("hex")}`;

  assert.equal(await verifyGitHubSignature(secret, payload, signature), true);
  assert.equal(await verifyGitHubSignature(secret, `${payload} `, signature), false);
  assert.equal(await verifyGitHubSignature("wrong-secret", payload, signature), false);
  assert.equal(await verifyGitHubSignature(secret, payload, null), false);
  assert.equal(await verifyGitHubSignature(secret, payload, "sha256=not-hex"), false);
});

test("buildPushIssue formats branch commits and skips deleted or empty pushes", () => {
  const base = {
    ref: "refs/heads/main",
    before: "1111111111111111111111111111111111111111",
    after: "2222222222222222222222222222222222222222",
    compare: "https://github.com/engrtarun/BuywiseAi/compare/111...222",
    repository: { full_name: "engrtarun/BuywiseAi", html_url: "https://github.com/engrtarun/BuywiseAi" },
    sender: { login: "engrtarun" },
    commits: [
      {
        id: "2222222222222222222222222222222222222222",
        message: "fix: update docs\n\nlong body",
        author: { username: "engrtarun" },
      },
    ],
  };

  const issue = buildPushIssue(base, "delivery-1");
  assert.ok(issue);
  assert.match(issue.title, /Update pushed to main: 2222222 — fix: update docs/);
  assert.match(issue.body, /Branch:\*\* `main`/);
  assert.match(issue.body, /@engrtarun/);
  assert.match(issue.body, /delivery=delivery-1/);
  assert.deepEqual(issue.labels, ["type/chore", "area/ci", "status/needs-triage", "priority/low"]);

  assert.equal(buildPushIssue({ ...base, deleted: true }, "delivery-2"), null);
  assert.equal(buildPushIssue({ ...base, commits: [] }, "delivery-3"), null);
  assert.equal(buildPushIssue({ ...base, ref: "refs/tags/v1" }, "delivery-4"), null);
});
