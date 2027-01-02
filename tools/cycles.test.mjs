// tools/cycles.test.mjs - Checks formatting and validation of cycles maps.

import { test } from "node:test"
import assert from "node:assert/strict"
import { cycles } from "./cycles.mjs"

test("a complete cycle map formats its phases, tool, and part", () => {
  const lines = [
    "Work: The work cycle",
    "- Start: Begin. | work | Check",
    "- Check: Review. | work | Check",
    "- Finish: Close. | work | Check",
    "+ Check (tool): A useful check. | Work",
    "* Work: The work part",
  ]
  const html = cycles(lines, { inline: (text) => text, attr: (text) => text })

  assert.match(html, /<strong data-name>Work<\/strong>/)
  assert.match(html, /data-step data-who="ai" data-moves="ai"/)
  assert.match(html, /<strong data-name>Check<\/strong>/)
  assert.match(html, /<strong data-name>Work<\/strong>\. <span data-line>The work part<\/span>/)
})

test("incomplete cycles and references to undefined tools are refused", () => {
  assert.equal(cycles(["Work: The work cycle", "- Start: Begin. | work | Check"], { inline: String, attr: String }), null)
  assert.equal(cycles([
    "Work: The work cycle",
    "- Start: Begin. | work | Missing",
    "- Check: Review. | work | Missing",
    "- Finish: Close. | work | Missing",
  ], { inline: String, attr: String }), null)
})
