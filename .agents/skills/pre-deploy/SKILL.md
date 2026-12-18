---
name: pre-deploy
description: Run WorkBot's explicit pre-deployment gate and report TypeScript, tests, console.log and required-environment checks in a pass/fail table. Use when the user asks for the pre-deploy check.
---

# Pre-deploy

Invocation: `$pre-deploy`.

Run `pnpm pre-deploy` from the repository root. The deterministic script lives at
`scripts/pre-deploy.mjs`; it runs TypeScript, tests, the source console.log scan,
and the required-variable check from `.env.example`, loading `.env.local`.

Read the actual exit code and output. Return only the four-row pass/fail table
and a verdict. If a check cannot run, mark it FAIL with the concrete reason;
never imply success from missing output. Show variable names, never values.
Do not auto-fix, commit, deploy, or change environment files in this skill.

Codex does not need Claude's inline shell interpolation: execute the script
through the shell tool, then interpret its results.
