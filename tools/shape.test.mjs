// tools/shape.test.mjs - Checks the document shape notes for reader-facing pages.

import { test } from "node:test"
import assert from "node:assert/strict"
import { shape } from "./shape.mjs"

test("AI-only pages are skipped and short reader pages pass", () => {
  assert.deepEqual(shape({ data: { consumers: ["ai"] }, body: "A short page." }), [])
  assert.deepEqual(shape({ data: { consumers: ["site"] }, body: "A short page." }), [])
})

test("long paragraphs and summary lines produce their matching notes", () => {
  const paragraph = Array(91).fill("word").join(" ")
  const summary = Array(26).fill("word").join(" ")
  assert.deepEqual(shape({
    data: { consumers: ["site"], summary, short: [] },
    body: paragraph,
  }), [
    "1 paragraph(s) or list item(s) over 90 words",
    "line under the title is 26 words; keep it to one short sentence",
  ])
})

test("a long page can use a Summary box and FAQ pages can keep extra top sections", () => {
  const body = `## One\n${Array(301).fill("word").join(" ")}\n${Array.from({ length: 9 }, (_, i) => `## Section ${i}`).join("\n")}`
  assert.deepEqual(shape({ data: { consumers: ["knowledge"], type: "faq", short: ["A useful summary."] }, body }), [
    "1 paragraph(s) or list item(s) over 90 words",
    "301 words with no heading, list, table, or figure",
  ])
})
