---
description: Full security audit workflow for pull requests, branch diffs, and pre-deploy reviews. Use when asked to audit, pentest, hack, or review code for vulnerabilities.
---

# Security audit playbook

## Phase 1 — Reconnaissance

- List changed files and categorize: auth, API, DB, frontend, infra, deps.
- Note new external dependencies or version bumps in lockfiles.
- Identify new routes, env vars, webhooks, or third-party integrations.

## Phase 2 — Diff-centric review

For each changed file:

1. What new attack surface does this introduce?
2. Are all inputs validated at the trust boundary?
3. Are auth checks applied before business logic?
4. Are errors handled without leaking stack traces or secrets?
5. Are dangerous functions used (`eval`, `exec`, raw SQL concatenation, `dangerouslySetInnerHTML`, etc.)?

## Phase 3 — Exploitation planning

For each suspect area, write a one-paragraph exploit scenario:

- Preconditions (auth level, network access)
- Steps to trigger
- Expected impact (read, write, RCE, DoS, financial)

Do not execute attacks against production. Sandbox and local verification only.

## Phase 4 — Dependency & config sweep

When lockfiles or config are in scope:

- Flag known risky patterns (hardcoded credentials, `DEBUG=true` in prod configs, open CORS `*`, disabled TLS verification).
- Note missing security headers where relevant (CSP, HSTS, X-Frame-Options).

## Phase 5 — Deliverable

Produce the report format from `instructions.md`. End with an explicit merge recommendation for the Team Leader.

## Severity guide

| Level | Criteria |
|-------|----------|
| Critical | Exploitable remotely with high impact (RCE, auth bypass, mass data exfil) |
| High | Exploitable with moderate effort or significant data exposure |
| Medium | Requires specific conditions; limited blast radius |
| Low | Defense-in-depth gap, best-practice deviation |
| Informational | Hardening suggestion, no direct exploit path |
