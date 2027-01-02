// tools/export-cli.test.mjs - Checks export command argument handling without writing to the corpus.

import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import test from "node:test"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const run = (...args) => spawnSync(process.execPath, [join(root, "tools/export.mjs"), ...args], { encoding: "utf8" })

test("export refuses an invalid target", () => {
  const result = run("--target", "unknown")
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Pick a target/)
})

test("export refuses an option without a value before writing output", () => {
  const result = run("--target", "chat", "--out")
  assert.equal(result.status, 2)
  assert.match(result.stderr, /Missing value for --out/)
})
