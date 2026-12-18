import {
  mkdtemp,
  mkdir,
  writeFile,
  readFile,
  symlink,
  rm,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { afterEach, expect, test } from "vitest";
import { formatEdits } from "../.codex/hooks/format-edits.mjs";

const temporary: string[] = [];
async function fixture() {
  const root = await mkdtemp(join(tmpdir(), "workbot-hook-"));
  temporary.push(root);
  await writeFile(join(root, ".prettierignore"), "ignored.ts\n");
  return root;
}
const event = (cwd: string, patch: string) => ({
  hook_event_name: "PostToolUse",
  tool_name: "apply_patch",
  cwd,
  tool_input: { command: patch },
});
afterEach(async () => {
  await Promise.all(
    temporary
      .splice(0)
      .map((path) => rm(path, { recursive: true, force: true })),
  );
});

test("formats multiple edited files including spaces and a move destination", async () => {
  const root = await fixture();
  for (const name of ["a file.ts", "moved.ts"])
    await writeFile(join(root, name), "export const value={a:1}");
  const count = await formatEdits(
    event(
      root,
      "*** Add File: a file.ts\n*** Update File: old.ts\n*** Move to: moved.ts",
    ),
    root,
  );
  expect(count).toBe(2);
  expect(await readFile(join(root, "a file.ts"), "utf8")).toBe(
    "export const value = { a: 1 };\n",
  );
});

test("does not follow a symlink outside the repo or a traversal path", async () => {
  const root = await fixture();
  const outside = await fixture();
  const target = join(outside, "outside.ts");
  await writeFile(target, "const x=1");
  await symlink(target, join(root, "linked.ts"));
  await formatEdits(
    event(
      root,
      `*** Update File: linked.ts\n*** Update File: ${target}\n*** Update File: ${relative(root, target)}`,
    ),
    root,
  );
  expect(await readFile(target, "utf8")).toBe("const x=1");
});

test("skips ignored files, env files, unknown file types and non-edit events", async () => {
  const root = await fixture();
  await mkdir(join(root, ".env-cache"));
  for (const name of ["ignored.ts", "opaque.blob", ".env-cache/file.ts"])
    await writeFile(join(root, name), "const x=1");
  expect(
    await formatEdits(
      event(
        root,
        "*** Add File: ignored.ts\n*** Add File: opaque.blob\n*** Add File: .env-cache/file.ts",
      ),
      root,
    ),
  ).toBe(0);
  expect(
    await formatEdits(
      { ...event(root, "*** Update File: ignored.ts"), tool_name: "Bash" },
      root,
    ),
  ).toBe(0);
});
