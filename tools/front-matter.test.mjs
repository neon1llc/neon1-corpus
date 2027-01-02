// tools/front-matter.test.mjs - Checks parsing of the corpus front matter subset.

import { test } from "node:test"
import assert from "node:assert/strict"
import { parse } from "./front-matter.mjs"

test("front matter parses scalar types, inline lists, block lists, and leaves the body intact", () => {
  const source = `---
title: "A title"
order: 12
listed: false
tags: [one, two]
consumers:
  - site
  - knowledge
---
# Body
`
  assert.deepEqual(parse(source), {
    data: { title: "A title", order: 12, listed: false, tags: ["one", "two"], consumers: ["site", "knowledge"] },
    body: "# Body\n",
  })
})

test("text without front matter is returned unchanged", () => {
  assert.deepEqual(parse("# Body\n"), { data: null, body: "# Body\n" })
})

test("malformed lines, repeated keys, and block items without a list fail", () => {
  assert.throws(() => parse("---\nnot a key\n---\n"), /can't read front matter line/)
  assert.throws(() => parse("---\ntitle: first\ntitle: second\n---\n"), /front matter repeats title/)
  assert.throws(() => parse("---\n  - item\n---\n"), /list item outside a list/)
})
