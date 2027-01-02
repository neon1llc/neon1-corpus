// tools/sources.test.mjs - A page is named only when a file behind it changed or went away.

import assert from "node:assert/strict"
import { test } from "node:test"
import { changed, tree } from "./sources.mjs"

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
