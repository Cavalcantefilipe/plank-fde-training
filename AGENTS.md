# WorkBot

Personal training project for Plank's AI FDE Course: an enterprise workflow
platform built incrementally. Use Codex for implementation and code review.

- Stack: Next.js App Router, strict TypeScript, Tailwind CSS, shadcn/ui, pnpm.
- Commands: `pnpm dev`, `pnpm check`, `pnpm format`, `pnpm build`, `pnpm start`.
- Routes belong in `src/app`, shared UI in `src/components`, utilities in `src/lib`.
- Prefer Server Components; add `"use client"` only for browser interaction.
- Keep Cache Components enabled. Wrap request-time UI in `Suspense` when needed.
- In application code, only `src/lib/config.ts` may read `process.env`; never
  expose credentials. Development checks may inspect variable names/presence.
- Keep changes small: one feature branch and pull request per feature.
- Before merging: run `pnpm check`, review the diff, check CI and the Vercel preview
  at desktop and phone sizes. Merge with a merge commit, preserving feature commits.
- Record actual branch-to-merge times in timed PRs. Never invent reviews or results.
- After local checks, push early and review the diff while CI and Vercel run.
  Inspect the preview as soon as it is ready; merge only after both checks pass.
- Codex skills live in `.agents/skills`: `$component`, `$api-route`,
  `$pre-deploy` and `$pr-review`. The review skill delegates to the three
  reviewers in `.codex/agents`: bug-hunter, performance-reviewer and
  security-reviewer. They inherit permissions and follow read-only instructions.
- `.codex/hooks.json` formats `apply_patch` edits with Prettier after the tool
  completes. Review/trust it through Codex `/hooks` before first use. Use
  `apply_patch` for edits; shell writes do not trigger this formatting hook.
  `pnpm check` remains the CI gate for edits made with any editor or tool.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
