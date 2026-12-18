# WorkBot

Personal training project for Plank's AI FDE Course: an enterprise workflow
platform built incrementally. Use Codex for implementation and code review.

- Stack: Next.js App Router, strict TypeScript, Tailwind CSS, shadcn/ui, pnpm.
- Commands: `pnpm dev`, `pnpm check`, `pnpm format`, `pnpm build`, `pnpm start`.
- Routes belong in `src/app`, shared UI in `src/components`, utilities in `src/lib`.
- Prefer Server Components; add `"use client"` only for browser interaction.
- Keep Cache Components enabled. Wrap request-time UI in `Suspense` when needed.
- Only `src/lib/config.ts` may read `process.env`; never expose credentials.
- Keep changes small: one feature branch and pull request per feature.
- Before merging: run `pnpm check`, review the diff, check CI and the Vercel preview
  at desktop and phone sizes. Merge with a merge commit, preserving feature commits.
- Record actual branch-to-merge times in timed PRs. Never invent reviews or results.
- After local checks, push early and review the diff while CI and Vercel run.
  Inspect the preview as soon as it is ready; merge only after both checks pass.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
