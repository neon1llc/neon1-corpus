// tools/sources.test.mjs - A page is named only when a file behind it changed or went away.

import assert from "node:assert/strict"
import { test } from "node:test"
import { changed } from "./sources.mjs"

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
