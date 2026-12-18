# WorkBot

Enterprise workflow platform built through Plank's AI FDE Course, using Codex.

[Live WorkBot](https://plank-fde-training-ivory.vercel.app) ·
[Day 1 delivery and measured PR loops](docs/day-1.md)
· [Day 2 skills, reviews and hook evidence](docs/day-2.md)

## Local development

Use Node.js 24 and pnpm 12.28.0 (pinned in `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. Run `pnpm check` before committing: ESLint with zero
warnings, Prettier, route type generation and TypeScript, Vitest, then a production build.
Use `pnpm format` to format changes. GitHub Actions runs the same checks on every
pull request and push to `main`.

## Project conventions

Routes live in `src/app`, reusable UI in `src/components`, and shared utilities in
`src/lib`. Server Components are the default. `AGENTS.md` holds the instructions
for Codex. Cache Components stays enabled for later course days.

## Delivery workflow

### Deployment configuration

`src/lib/config.ts` is the only application module that reads environment variables. Vercel
provides `VERCEL_ENV` and `VERCEL_GIT_COMMIT_SHA`; the app exposes the environment
and the first seven characters of the commit. Both fall back to `local` during
local development. `GET /api/health` returns `{ "status": "ok", "commit": "local" }`
locally, and the deployment commit on Vercel.

### Codex routines

Repository skills: `$component <Name>`, `$api-route <name> [methods]`,
`$pre-deploy`, and `$pr-review [number]`. They live in `.agents/skills`;
the review trio lives in `.codex/agents`. `pnpm pre-deploy` checks types,
tests, source debug logs and required environment names without exposing values.
Install ripgrep (`rg`) to run the source scan. No environment variables are
required for the current app; `.env.example` documents this.

The `.codex/hooks.json` PostToolUse hook formats `apply_patch` edits. Review and
trust it in Codex CLI `/hooks`, then open a fresh session if needed. Other editors
can use `pnpm format`; CI always checks formatting. See the Day 2 report for
the completed demos, review findings and live hook test.

### Pull requests

Create one branch per feature, run checks, open a PR, review the diff with Codex,
and inspect the Vercel preview at desktop and phone widths. Merge with a merge
commit once checks pass. Vercel should deploy `main` to production automatically
after the repository is connected. Timed PRs record actual branch-to-merge duration.

## Course

Your project for Plank's [AI FDE Course](https://joinplank.com/ai-fde-course).

One repository for the whole course. Day 1 scaffolds it, and every day after
adds to it: WorkBot, an enterprise workflow platform, grows here week by week.
There are no per-day folders. The project is the deliverable.

## How verification works

When you finish a day, open the day's page in the course and press
**Verify Day N**. Plank reads this public repository (it never writes to it)
and checks whether the commits since your last verified day are broadly that
day's work. What the day ships is the yardstick, and partial progress counts.
Days verify in order.

Keep commits small and messages honest. They are what the check reads.

## Structure

Yours to decide. From Week 6 the course moves WorkBot into a config-first
monorepo, so a layout with room for several apps and shared packages saves a
move later.

## Your profile

Every verified day appears on your public profile at
`joinplank.com/fde/<your-github-login>`, with what you shipped and the skills
it added. The repository description links to it; add the same link as the
repository's website so it shows under the name.
