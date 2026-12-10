// tools/drift.test.mjs - Checks copy detection, generated blocks, allow entries, and missing checkouts.
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import assert from "node:assert/strict"
import { test } from "node:test"
import { compare, readSurfaces, sentences } from "./drift.mjs"

const config = { minimumCoverage: 0.6, consumers: {}, allow: [] }
const copied = "A free account holds up to three projects and keeps your work available after signup."

test("a copied corpus sentence is reported", () => {
  const corpus = sentences(copied, "corpus", "guide.md")
  const surface = sentences(copied, "sample", "help.md").map((item) => ({ ...item, repo: "sample", relativePath: "help.md" }))
  const hits = compare(corpus, surface, config)
  assert.equal(hits.length, 1)
  assert.equal(hits[0].allowed, false)
})

test("generated landing blocks are excluded", () => {
  const text = `Before the generated block, there is distinct text for readers.\n<!-- corpus:services -->\n${copied}\n<!-- /corpus:services -->\nAfter the generated block, more distinct text remains.`
  assert.deepEqual(sentences(text, "site", "index.html").map((item) => item.text), [
    "Before the generated block, there is distinct text for readers.",
    "After the generated block, more distinct text remains.",
  ])
})

test("an allowlisted copy passes once", () => {
  const corpus = sentences(copied, "corpus", "guide.md")
  const surface = sentences(copied, "sample", "help.md").map((item) => ({ ...item, repo: "sample", relativePath: "help.md" }))
  const hits = compare(corpus, surface, { ...config, allow: [{ repo: "sample", path: "help.md", sentence: copied, reason: "Accepted copy." }] })
  assert.equal(hits[0].allowed, true)
})

test("phrases repeated across corpus documents do not become candidates", () => {
  const repeated = "Measured the same way before and after, then compare the result with the original measure."
  const corpus = Array.from({ length: 20 }, (_, index) => ({ file: `doc-${index}.md`, line: 1, text: repeated }))
  const surface = sentences(repeated, "sample", "example.md").map((item) => ({ ...item, repo: "sample", relativePath: "example.md" }))
  assert.deepEqual(compare(corpus, surface, config), [])
})

test("a missing repository warns and does not stop scanning", () => {
  const root = mkdtempSync(join(tmpdir(), "drift-test-"))
  try {
    const present = join(root, "present")
    mkdirSync(present)
    writeFileSync(join(present, "copy.md"), "A sentence unrelated to any source and written only here.")
    const result = readSurfaces(root, { consumers: { missing: { files: ["copy.md"] }, present: { files: ["copy.md"] } } })
    assert.equal(result.warnings.length, 1)
    assert.match(result.warnings[0], /missing consumer repo missing/)
    assert.equal(result.surfaces.length, 1)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
