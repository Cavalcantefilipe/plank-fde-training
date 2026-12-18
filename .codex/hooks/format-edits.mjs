import { readFile, writeFile, realpath, stat } from "node:fs/promises";
import { resolve, relative, isAbsolute, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as prettier from "prettier";

function within(root, path) {
  const part = relative(root, path);
  return (
    part !== "" && part !== ".." && !part.startsWith("../") && !isAbsolute(part)
  );
}

export async function formatEdits(event, root) {
  if (
    event.hook_event_name !== "PostToolUse" ||
    event.tool_name !== "apply_patch"
  )
    return 0;
  const patch = event.tool_input?.command;
  if (typeof patch !== "string") return 0;

  const repository = await realpath(root);
  const cwd = await realpath(event.cwd || repository);
  if (cwd !== repository && !within(repository, cwd)) return 0;

  const paths = [
    ...patch.matchAll(/^\*\*\* (?:Add File|Update File|Move to): (.+)$/gm),
  ].map((match) => match[1]);
  let formatted = 0;
  for (const name of new Set(paths)) {
    const candidate = resolve(cwd, name);
    if (!within(repository, candidate)) continue;
    let file;
    try {
      file = await realpath(candidate);
    } catch (error) {
      if (error.code === "ENOENT") continue; // Deleted or moved source.
      throw error;
    }
    if (!within(repository, file) || !(await stat(file)).isFile()) continue;
    const relativeName = relative(repository, file);
    if (
      relativeName
        .split("/")
        .some(
          (part) =>
            part === ".git" ||
            part === "node_modules" ||
            part.startsWith(".env"),
        )
    )
      continue;

    const info = await prettier.getFileInfo(file, {
      ignorePath: resolve(repository, ".prettierignore"),
    });
    if (info.ignored || !info.inferredParser) continue;
    const original = await readFile(file, "utf8");
    const options = await prettier.resolveConfig(file);
    const output = await prettier.format(original, {
      ...options,
      filepath: file,
    });
    if (output !== original) {
      await writeFile(file, output);
      formatted++;
    }
  }
  return formatted;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    let input = "";
    for await (const chunk of process.stdin) input += chunk;
    const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
    const count = await formatEdits(JSON.parse(input), root);
    if (count)
      process.stdout.write(
        JSON.stringify({
          hookSpecificOutput: {
            hookEventName: "PostToolUse",
            additionalContext: `Prettier formatted ${count} edited file(s).`,
          },
        }),
      );
  } catch {
    process.stderr.write(
      "WorkBot formatting hook failed; run pnpm format:check for details.\n",
    );
    process.exitCode = 1;
  }
}
