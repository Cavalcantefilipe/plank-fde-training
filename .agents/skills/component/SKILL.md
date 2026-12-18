---
name: component
description: Scaffold a WorkBot React component and colocated render test following this project's shadcn patterns. Use when adding a named reusable UI component.
---

# Component

Invocation: `$component <Name>`, for example `$component Notice`.

1. Read `AGENTS.md`, `src/components/site-header.tsx`, its colocated test,
   and the relevant installed Next.js docs. Read existing shadcn primitives.
2. Convert the requested PascalCase name to a kebab-case basename. Reject path
   traversal or a name that is not a component identifier. Do not overwrite an
   existing component or test without reconciling the requested change.
3. Create `src/components/<kebab-name>.tsx` with a named export. Compose existing
   `src/components/ui` primitives. Prefer a synchronous Server Component; add
   client behavior only when the request needs it. Preserve accessibility.
4. Create `src/components/<kebab-name>.test.tsx` using Vitest and
   `renderToStaticMarkup`, as in the header test. Assert meaningful visible
   content and props, not a snapshot of implementation details. For stateful
   behavior, explain and use a suitable interaction test instead.
5. This repository imports components directly and has no barrel files. Do not
   create an `index.ts` merely for the scaffold.
6. Run the new test and type check. Report the files and actual check results.

The Day 2 `Notice` exercise is temporary: remove its two files after validating
the demo, as requested by the course. Do not remove a real requested component.
