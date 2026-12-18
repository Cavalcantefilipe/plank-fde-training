import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseEnv } from "node:util";
import { spawnSync } from "node:child_process";

export function missingVariables(example, local, environment) {
  const required = Object.keys(parseEnv(example));
  const values = { ...parseEnv(local), ...environment };
  return required.filter((key) => !values[key]?.trim());
}

export function runPreDeploy(root) {
  const rows = [];
  for (const [label, script] of [
    ["TypeScript", "typecheck"],
    ["Tests", "test"],
  ]) {
    const result = spawnSync("pnpm", [script], { cwd: root, stdio: "inherit" });
    rows.push([
      label,
      result.status === 0,
      result.error ? "Command unavailable" : "",
    ]);
  }

  const scan = spawnSync(
    "rg",
    ["--files-with-matches", "console\\s*\\.\\s*log\\s*\\(", "src/"],
    { cwd: root, encoding: "utf8" },
  );
  rows.push([
    "console.log",
    scan.status === 1,
    scan.status === 0
      ? "Found in source"
      : scan.status === 1
        ? "None"
        : "Scan failed (requires rg)",
  ]);

  try {
    const example = readFileSync(resolve(root, ".env.example"), "utf8");
    const localPath = resolve(root, ".env.local");
    const local = existsSync(localPath) ? readFileSync(localPath, "utf8") : "";
    const missing = missingVariables(example, local, process.env);
    rows.push([
      "Environment",
      missing.length === 0,
      missing.length
        ? `Missing: ${missing.join(", ")}`
        : "All required names present",
    ]);
  } catch {
    rows.push(["Environment", false, "Cannot read environment configuration"]);
  }

  process.stdout.write("\n| Check | Result | Detail |\n| --- | --- | --- |\n");
  for (const [label, passed, detail] of rows) {
    process.stdout.write(
      `| ${label} | ${passed ? "PASS" : "FAIL"} | ${detail} |\n`,
    );
  }
  const passed = rows.every(([, ok]) => ok);
  process.stdout.write(`\nVerdict: ${passed ? "PASS" : "FAIL"}\n`);
  return passed ? 0 : 1;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  process.exitCode = runPreDeploy(
    resolve(dirname(fileURLToPath(import.meta.url)), ".."),
  );
}
