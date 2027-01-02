// tools/sources.test.mjs - A page is named only when a file behind it changed or went away.

import assert from "node:assert/strict"
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { spawnSync } from "node:child_process"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { test } from "node:test"
import { changed, tree } from "./sources.mjs"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const list = { "a.md": { "site/x": "1", "site/y": "2" }, "b.md": { "site/x": "1" } }

test("unchanged files name no page", () => {
  assert.deepEqual(changed(list, new Map([["site/x", "1"], ["site/y", "2"]])), [])
})

test("a changed file names every page it stands behind", () => {
  assert.deepEqual(changed(list, new Map([["site/x", "9"], ["site/y", "2"]])), [{ page: "a.md", files: ["site/x"] }, { page: "b.md", files: ["site/x"] }])
})

test("a removed file counts as a change", () => {
  assert.deepEqual(changed(list, new Map([["site/x", "1"]])), [{ page: "a.md", files: ["site/y"] }])
})

test("a failed repository response is reported", async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => ({ ok: false, status: 503 })
  try {
    await assert.rejects(tree("site"), /site answered 503/)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test("a malformed repository tree is reported", async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ tree: [{ path: "x" }] }) })
  try {
    await assert.rejects(tree("site"), /site returned an invalid tree/)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test("the sources check fails when a repository cannot be checked", () => {
  const dir = mkdtempSync(join(tmpdir(), "corpus-sources-"))
  try {
    const preload = join(dir, "fetch.mjs")
    writeFileSync(preload, "globalThis.fetch = async () => { throw new Error('offline fixture') }\n")
    const result = spawnSync(process.execPath, ["--import", preload, join(root, "tools/sources.mjs")], { encoding: "utf8" })
    assert.equal(result.status, 1, result.stderr)
    assert.match(result.stdout, /Pages not checked: offline fixture/)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test("the sources check fails when a listed page is missing", () => {
  const dir = mkdtempSync(join(tmpdir(), "corpus-sources-"))
  try {
    const preload = join(dir, "missing.mjs")
    writeFileSync(preload, `import fs from "node:fs"\nimport { syncBuiltinESMExports } from "node:module"\nconst existsSync = fs.existsSync\nfs.existsSync = (path) => String(path).endsWith("/corpus/company/architecture.md") ? false : existsSync(path)\nsyncBuiltinESMExports()\nglobalThis.fetch = async () => ({ ok: true, json: async () => ({ tree: [] }) })\n`)
    const result = spawnSync(process.execPath, ["--import", preload, join(root, "tools/sources.mjs")], { encoding: "utf8" })
    assert.equal(result.status, 1, result.stderr)
    assert.match(result.stdout, /Pages not checked: corpus\/company\/architecture\.md is listed in tools\/sources\.json but doesn't exist/)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test("the sources check runs through a symlink", () => {
  const dir = mkdtempSync(join(tmpdir(), "corpus-sources-"))
  try {
    const preload = join(dir, "fetch.mjs")
    const alias = join(dir, "check.mjs")
    writeFileSync(preload, "globalThis.fetch = async () => ({ ok: true, json: async () => ({ tree: [] }) })\n")
    symlinkSync(join(root, "tools/sources.mjs"), alias)
    const result = spawnSync(process.execPath, ["--import", preload, alias], { encoding: "utf8" })
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /changed since it was last checked/)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
