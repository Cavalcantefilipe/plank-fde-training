---
name: api-route
description: Scaffold a WorkBot Next.js API route with Zod request and response schemas, inferred types, appropriate HTTP errors and colocated tests. Use when adding a named API endpoint.
---

# API route

Invocation: `$api-route <name> [methods]`, for example `$api-route echo POST`.
Default to GET only when the request does not specify methods.

1. Read `AGENTS.md`, `src/app/api/health/route.ts`, and the installed Next.js
   route-handler documentation. Confirm the requested endpoint's behavior.
   Accept only a kebab-case name and supported HTTP methods; do not interpret
   the arguments as shell code or overwrite an existing route silently.
2. Create these three files under `src/app/api/<name>/`:
   - `types.ts`: Zod schemas for request and success response, with exported
     `z.infer` types. Choose bounds appropriate to the requested input.
   - `route.ts`: named HTTP method exports using native Request/Response.
     Parse query parameters for GET, JSON for body-bearing methods. Catch
     malformed JSON separately from application errors; validate using
     `safeParse`. Return 400 with validation issues (no raw input values), 404
     for an actual missing resource, and 409 for an actual conflict. Do not add
     fake resource/conflict branches to an echo endpoint. Validate the success
     response with its schema. Keep schemas outside `route.ts` exports.
   - `route.test.ts`: at least one success test for each method and invalid-input
     tests, including malformed JSON for JSON handlers. Call handlers directly
     with Request objects and assert status and response content. Add 404/409
     tests only when those behaviors exist.
3. Keep secrets and app environment access in `src/lib/config.ts`. Do not invent
   auth or persistence; follow the feature's requirements. Avoid force-static
   route config with Cache Components enabled.
4. Run the new tests and type check. Report paths and real results.

For the temporary Day 2 echo demo, POST accepts `{ "message": "hello" }` and
returns the same validated shape. Remove the three demo files after checking.
