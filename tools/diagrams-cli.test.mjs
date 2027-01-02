// tools/diagrams-cli.test.mjs - Checks diagram command argument handling without launching a renderer.

import assert from "node:assert/strict"
import { mkdtempSync, rmSync, symlinkSync } from "node:fs"
import { tmpdir } from "node:os"
import { spawnSync } from "node:child_process"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import test from "node:test"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const run = (...args) => spawnSync(process.execPath, [join(root, "tools/diagrams.mjs"), ...args], { encoding: "utf8" })

test("diagrams rejects a missing or unknown command", () => {
  for (const args of [[], ["unknown"]]) {
    const result = run(...args)
    assert.equal(result.status, 2)
    assert.match(result.stderr, /usage: node tools\/diagrams.mjs draw\|check/)
  }
})

test("diagrams refuses extra arguments", () => {
  const result = run("check", "unexpected")
  assert.equal(result.status, 2)
  assert.match(result.stderr, /usage: node tools\/diagrams.mjs draw\|check/)
})

test("diagrams check runs offline against committed drawings", () => {
  const result = run("check")
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout.trim(), /^diagrams: \d+ drawn$/)
})

test("diagrams check runs through a symlink", () => {
  const dir = mkdtempSync(join(tmpdir(), "corpus-diagrams-"))
  try {
    const alias = join(dir, "check.mjs")
    symlinkSync(join(root, "tools/diagrams.mjs"), alias)
    const result = spawnSync(process.execPath, [alias, "check"], { encoding: "utf8" })
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout.trim(), /^diagrams: \d+ drawn$/)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
