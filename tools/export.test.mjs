// tools/export.test.mjs - Protect ordinary exports from unpublished documents.

import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { load, root } from "./corpus.mjs"


const targets = ["chat", "site", "knowledge", "ai", "portal", "blog"]
const sha = (text) => createHash("sha256").update(text).digest("hex")


// Exercise real documents alongside unpublished copies addressed to every consumer
test("ordinary exports include only adopted documents and their files", () => {
  const fixture = mkdtempSync(join(tmpdir(), "neon1-corpus-status-"))
  try {
    for (const dir of ["tools", "corpus", "diagrams"]) {
      cpSync(join(root, dir), join(fixture, dir), { recursive: true })
    }

    const source = readFileSync(join(fixture, "corpus/company/about.md"), "utf8")
    for (const status of ["draft", "retired"]) {
      const copy = source
        .replace(/^id: .+$/m, "id: export-test-" + status)
        .replace(/^status: .+$/m, "status: " + status)
        .replace(/^consumers: .+$/m, "consumers: [" + targets.join(", ") + "]")
      assert.notEqual(copy, source)
      writeFileSync(join(fixture, "corpus/company/export-test-" + status + ".md"), copy)
    }

    const docs = load()
    const excluded = [
      ...docs.filter((doc) => doc.data.status !== "adopted").map((doc) => doc.data.id),
      "export-test-draft",
      "export-test-retired",
    ]
    for (const target of targets) {
      const result = spawnSync(process.execPath, [
        join(fixture, "tools/export.mjs"), "--target", target, "--out", join(fixture, "out"),
      ], { encoding: "utf8" })
      assert.equal(result.status, 0, result.stderr)

      const output = join(fixture, "out", target)
      const read = (file) => readFileSync(join(output, file), "utf8")
      const manifest = JSON.parse(read("manifest.json"))
      const bundle = JSON.parse(read("bundle.json"))
      const expected = docs.filter((doc) =>
        doc.data.status === "adopted" && doc.data.consumers.includes(target)
      ).map((doc) => doc.data.id)
      assert.ok(expected.length > 0, target)
      for (const id of excluded) {
        assert.ok(!manifest.files.some((file) => file.id === id), target + ": " + id)
        assert.ok(!bundle.files.some((file) => file.id === id), target + ": " + id)
      }
      assert.deepEqual(manifest.files.map((file) => file.id), expected)
      assert.deepEqual(bundle.files.map((file) => file.id), expected)
      assert.deepEqual(
        readdirSync(output).filter((file) => file.endsWith(".md") || file.endsWith(".json")).sort(),
        ["manifest.json", "bundle.json", ...expected.flatMap((id) => [id + ".md", id + ".json"])].sort(),
      )
      for (const [index, file] of manifest.files.entries()) {
        const markdown = read(file.file)
        const json = read(file.json)
        assert.equal(sha(markdown), file.sha256)
        assert.equal(sha(json), file.jsonSha256)
        assert.equal(JSON.parse(json).id, file.id)
        assert.equal(bundle.files[index].text, markdown)
      }
    }
  } finally {
    rmSync(fixture, { recursive: true, force: true })
  }
})
