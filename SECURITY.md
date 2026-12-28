# Security

## Threat Model

### Overview

BuyWise AI is a Next.js 16 App Router application deployed to Cloudflare
Workers through OpenNext, with Cloudflare D1 as its only database, custom Google
OAuth (PKCE + D1 sessions), a self-hosted Qwen LLM endpoint, and Serper product
search. The repository also ships issue-first governance: issue forms, PR
template, label catalog, branch ruleset setup, and a PR gate that validates
linked issues, milestones, and labels. Governance scripts do not run as hosted
services. The only hosted automation is `POST /api/webhooks/github`: it verifies
GitHub's `X-Hub-Signature-256` HMAC using Worker secret `GITHUB_WEBHOOK_SECRET`
(rejects missing/invalid signatures with 401, payloads over 2 MB with 413),
ignores events other than signed `ping`/`push`, and uses Worker secret
`GITHUB_AUTO_ISSUE_TOKEN` only to create a Task issue for pushes to head branches
with commits. It never returns either secret or accepts arbitrary issue content
from unauthenticated callers.

### Local and CI Scripts

- The `Issue & label gate` workflow runs
  `.github/scripts/validate-pr-governance.mjs` from the trusted base branch with
  read-only `contents`, `issues`, and `pull-requests` permissions. It reads PR,
  issue, label, and milestone metadata; it does not write to the repository.
- `scripts/sync-labels.mjs` and `scripts/setup-ruleset.mjs` change repository
  configuration only when a maintainer runs them with their own `gh`
  authentication. `sync-labels.mjs` upserts labels from `config/labels.json` and
  deletes nothing; `setup-ruleset.mjs` creates or updates the active `main`
  ruleset requiring `Issue & label gate`, non-fast-forward protection, and
  deletion protection.
- `scripts/check-readmes.mjs` validates README translations, and
  `scripts/with-go-routes.mjs` stages/cleans the opt-in experimental Go example
  route for local `dev:go`/`build:go`/`start:go` runs. Neither handles
  credentials.
- `GITHUB_WEBHOOK_SECRET` and `GITHUB_AUTO_ISSUE_TOKEN` are production Worker
  secrets synced by `.github/workflows/deploy.yml` from repository secrets
  `GITHUB_WEBHOOK_SECRET` and `AUTO_ISSUE_TOKEN`. Prefer a fine-grained PAT with
  `issues: write` scoped to `engrtarun/BuywiseAi` only; rotate by updating both
  the repo secret/webhook config and redeploying. Never commit either value.

### Out of Scope

| Category                       | Rationale                                                                 |
| ------------------------------ | ------------------------------------------------------------------------- |
| Application runtime code       | The governance scripts do not audit app code; report app vulnerabilities privately using the advisory link below |
| Forked or edited workflow files | Downstream copies are controlled by their own maintainers                 |
| Compromised tokens or runners  | Local `gh` sessions, `GITHUB_TOKEN`, Cloudflare credentials, and GitHub-hosted runners are outside the workflow trust boundary |
| Social engineering             | Reports that rely on manipulating maintainers are not vulnerabilities     |

---

# Reporting Security Issues

We appreciate your efforts to responsibly disclose your findings, and will make
every effort to acknowledge your contributions.

To report a security issue, please use the GitHub Security Advisory
["Report a Vulnerability"](https://github.com/engrtarun/BuywiseAi/security/advisories/new)
tab.

The maintainer will send a response indicating the next steps in handling your
report. After the initial reply to your report, you will be kept informed of the
progress towards a fix and full announcement, and may be asked for additional
information or guidance. Never include live secrets, tokens, cookies, or
personal data in a report; redact logs and screenshots.

## Escalation

If you do not receive an acknowledgement of your report within 6 business days,
you may send an email to engr.tarundilwal@gmail.com
