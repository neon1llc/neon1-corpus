// tools/diagram-check.mjs - Distinguish missing drawings from other diagram check failures.

import { spawnSync } from "node:child_process";
import { appendFileSync } from "node:fs";

const MISSING = /^corpus\/.*: diagram .* isn't drawn; run node tools\/diagrams\.mjs draw$|^diagrams\/.*: no diagram uses it; run node tools\/diagrams\.mjs draw$/;

export function missingDrawingsOnly(status, output) {
  const lines = output.trim().split("\n").filter(Boolean);
  return status === 1 && lines.length > 0 && lines.every((line) => MISSING.test(line));
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const result = spawnSync(process.execPath, ["tools/diagrams.mjs", "check"], { encoding: "utf8" });
  const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
  process.stdout.write(output);
  if (result.status === 0) process.exit(0);
  if (missingDrawingsOnly(result.status, output)) {
    appendFileSync(process.env.GITHUB_OUTPUT, "missing=true\n");
    process.exit(0);
  }
  process.exit(result.status ?? 1);
}
