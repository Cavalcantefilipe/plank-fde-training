---
name: pr-review
description: Review a WorkBot pull request or branch with three parallel Codex subagents for bugs, performance and security, then merge their evidence into one attributed review. Use for a requested PR review.
---

# PR review

Invocation: `$pr-review [number]`.

1. Read `AGENTS.md` and the three `.codex/agents/*-*.toml` reviewer definitions.
   Validate the optional number as a positive integer. With a number, each
   reviewer independently runs `gh pr diff <number>` and reads PR metadata to
   identify base/head SHAs. Without one, each runs `git diff main...HEAD` and
   records those refs. Do not substitute the current working tree for a
   historical PR: inspect relevant files with `git show <head-sha>:<path>`.
2. **Spawn three independent subagents in parallel**, with fresh context, one
   per role: `bug-hunter`, `performance-reviewer`, `security-reviewer`. Use those
   custom agents when the client exposes them. Otherwise pass each agent the
   corresponding definition's instructions explicitly. Give all three the
   repository path and diff command, not another reviewer's findings. Inherit
   the current Codex model; never switch to Claude.
3. Reviewers must use read-only commands and must not edit, commit, publish,
   probe live systems, or spawn more agents. These are behavioral constraints:
   custom agents inherit the parent session's permissions. Their TOML files do
   not create a separate sandbox. Do not weaken the parent's permissions.
4. Wait for all three. Merge duplicates, keeping reviewer attribution and the
   strongest evidence. Group by severity (critical/high/medium/low), include
   file and line, impact/trigger and a one-line fix. Do not invent findings
   while consolidating. If evidence is incomplete, ask that reviewer to resolve
   it before including it. Explicitly report no findings when appropriate.
5. End with a verdict: changes requested for actionable defects, or no blocking
   findings within the reviewed scope. Mention any missing reviewer/result.
   Do not post a GitHub comment unless the user explicitly requests posting.
