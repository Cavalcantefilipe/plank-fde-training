# Day 2 — Skills, reviewers and formatting with Codex

Completed the technical exercises on 17 December 2026 (America/Sao_Paulo),
using Codex only. This adapts the
[Plank Day 2 exercise](https://joinplank.com/ai-fde-course/claude-code-skills-subagents-day-2)
to supported Codex configuration rather than installing Claude Code.

## Delivered

- Vitest with the `@/` alias, the automatic JSX runtime for Vite 8/Oxc, and a
  server-render test asserting WorkBot and the home/settings links.
- `pnpm test` in `pnpm check`, after type checking and before the build. GitHub
  Actions inherits the test gate. Node 24 type definitions match the runtime.
- Four repository skills in `.agents/skills`: component, api-route, pre-deploy,
  and pr-review. Zod is installed for the API scaffold.
- Three Codex reviewer definitions in `.codex/agents`, with distinct angles and
  instructions to inspect only. They inherit the parent model and permissions;
  these instructions are not a separate sandbox.
- A trusted `PostToolUse` formatting hook in `.codex/hooks.json`, using
  `.codex/hooks/format-edits.mjs`. No hook-trust bypass was used.

## Using the skills

Open Codex in this repository. Invoke `$component Notice`, `$api-route echo POST`,
`$pre-deploy` or `$pr-review 1`. In the desktop skill picker, select the named
skill and supply the same arguments. If a session predates the new files, open
a new session to load them. Pre-deploy is explicit-only; the other skills can
also be discovered by their descriptions.

`pnpm pre-deploy` works without a model. It runs TypeScript and tests, searches
`src/` for console.log, and checks required names from `.env.example`. Values in
`.env.local` are loaded for this check; existing environment values take
precedence. Only names and pass/fail status are reported, never values.
Currently the app has no required environment variables: Vercel's optional
deployment metadata has local fallbacks. Add real required names to the example
when later features need them. The source scan requires `rg` (ripgrep).

## Exercise evidence

Applied the component and api-route skills in the Codex session:

- `Notice` created a component composed from shadcn Card and a colocated render
  test, including HTML escaping of text props.
- `echo POST` created `types.ts`, `route.ts`, and `route.test.ts`. The handler
  validated bounded messages with Zod and returned 400 for invalid data and
  malformed JSON. There is no resource lookup or conflict, so 404/409 do not
  apply to this demo.
- All 14 tests passed with the demos present. Type checking passed. Pre-deploy
  reported PASS for TypeScript, tests, console.log and environment.
- Removed all five demo files after verification, as the exercise requests.
  The permanent suite retains the header and development-automation tests.
- All four skill definitions passed the skill-creator `quick_validate.py`
  validator. Reviewer TOML and hook JSON are valid configuration documents.

### Three-agent review of Day 1 PR #1

Three independent Codex subagents each ran `gh pr diff 1`, read the PR metadata,
and inspected the historical files at the head commit. They ran in parallel
with fresh contexts and did not edit files or post comments.

- PR: [#1 — Set up WorkBot and automated quality checks](https://github.com/Cavalcantefilipe/plank-fde-training/pull/1)
- Base: `cfddda5d0ce3ce8dc4dac21dfcc41fd86fecd0ad`
- Head: `d79a29b6bc29eea6b24744ef02a1a472406a1732`

| Severity | Reviewer             | Finding                                                                                                                                             | Fix/status                                                                                                                 |
| -------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Low (P3) | bug-hunter           | Historical `src/app/globals.css:10` made `--font-sans` refer to itself, so the configured Geist font was not used; `--font-heading` depended on it. | Point both to `--font-geist-sans`. Already corrected later on Day 1 in `a67a6ee975a6cdebf243a499bcd417a59c30c1ba` (PR #3). |
| —        | performance-reviewer | No evidenced performance regressions in the reviewed diff.                                                                                          | No action.                                                                                                                 |
| —        | security-reviewer    | No evidenced security defects in the reviewed diff.                                                                                                 | No action.                                                                                                                 |

**Verdict:** PR #1 contained one low-severity defect. The current branch already
contains its fix; no unresolved findings from this review. This is a source
review, not an exploitation test or a guarantee that all defects are absent.
The guide's example health-route finding was not copied: that endpoint was not
part of this repository's PR #1.

### Real hook acceptance test

Codex CLI 0.177.1 loaded the project hook. Reviewed the exact command in `/hooks`,
trusted that hook through the normal interface, and confirmed PostToolUse showed
one installed and one active hook. Then a fresh Codex CLI run used `apply_patch`
to write an intentionally unformatted temporary TypeScript file. Its only shell
commands were `cat` before and after; it did not invoke a formatter manually.

Input written by the edit tool:

```text
export const hookDemo={message:"hook automatico confirmado",values:[1,2,3,4]}
```

The immediate read after the edit returned:

```ts
export const hookDemo = {
  message: "hook automatico confirmado",
  values: [1, 2, 3, 4],
};
```

The hook formatted the file automatically. Removed the temporary file afterward.
Automated tests also cover multiple edited paths, spaces, move destinations,
ignored/unknown files, non-edit events and symlinks outside the repository.

On another machine or after changing the hook definition, use Codex CLI `/hooks`
to review and trust it again; trust is local, not committed. Start a new session
when an existing session has not loaded new hook configuration. The matcher is
`apply_patch`: arbitrary shell writes and other editors do not trigger it.
Prettier in `pnpm check` remains the shared CI enforcement for all edits.

## Study material and implementation references

The three Anthropic Academy courses are personal study items. This technical
implementation does not claim the learner watched lessons, passed quizzes or
earned certificates. Per the user's choice, the project uses only Codex.

- [Codex skills](https://learn.chatgpt.com/docs/build-skills)
- [Codex custom agents and subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- [Codex hooks, payloads and trust](https://learn.chatgpt.com/docs/hooks)
- Installed Next.js guides: `node_modules/next/dist/docs/app/guides/testing/vitest.md`
  and `node_modules/next/dist/docs/app/getting-started/route-handlers.md`.
