// tools/markdown.test.mjs - Checks the renderer: its safety rules (raw HTML is escaped, links use safe schemes) and the
// document blocks (steps, key figures, number columns, before-and-after bars). Run with: node --test tools/markdown.test.mjs

import { test } from "node:test"
import assert from "node:assert/strict"
import { inline, render, safeHref, quantity } from "./markdown.mjs"

// --- Address schemes ---

test("page, email, phone, and same-site links are allowed", () => {
  for (const href of ["https://neon1.tech", "http://example.com", "mailto:hello@neon1.tech", "tel:+14243263661",
    "../company/pricing.md", "#section", "/knowledge/"]) assert.ok(safeHref(href), href)
})

test("script, data, and other schemes are refused, however they're disguised", () => {
  for (const href of ["javascript:alert(1)", "JavaScript:alert(1)", "java\tscript:alert(1)", " javascript:alert(1)",
    "\u0000javascript:alert(1)", "data:text/html;base64,PHNjcmlwdD4=", "vbscript:msgbox(1)", "file:///etc/passwd"])
    assert.equal(safeHref(href), false, JSON.stringify(href))
})

test("a refused link keeps its text and loses the anchor", () => {
  assert.equal(inline("[click](javascript:void0)"), "click")
  assert.match(inline("[pricing](../company/pricing.md)"), /^<a href="\.\.\/company\/pricing\.md">pricing<\/a>$/)
})

// --- Raw HTML ---

test("raw HTML is escaped, never passed through", () => {
  const html = render("<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>")
  assert.doesNotMatch(html, /<script|<img/)
})


test("steps: a numbered list whose every item opens in bold", () => {
  assert.match(render("1. **Call.** Talk.\n2. **Estimate.** Write."), /^<ol class="steps">/)
  assert.match(render("1. **Call.** Talk.\n2. Then write."), /^<ol>/)
  assert.match(render("- **Call.** Talk.\n- **Write.** Now."), /^<ul>/)
})

test("key figures: values over labels, or an ordinary callout when an item doesn't fit", () => {
  const html = render("> [!figures] Results\n> - **~14 s** median lookup\n> - **90%+** right passage")
  assert.match(html, /<div class="figures"><p class="figures-title">Results<\/p><dl><div><dt>median lookup<\/dt><dd>~14 s<\/dd><\/div>/)
  assert.match(render("> [!figures]\n> - just words"), /<aside class="callout note">/)
})

test("tables: number columns sit right, and Before and After gain paired bars when comparable", () => {
  const nums = render("| Item | Hours |\n|---|---|\n| A | 4 |\n| B | 6–8 |")
  assert.match(nums, /<th class="num">Hours<\/th>/)
  assert.match(nums, /<td>A<\/td><td class="num">4<\/td>/)
  const cmp = render("| Measure | Before | After |\n|---|---|---|\n| Lookup | ~5 min | ~14 s |\n| Mood | grim | fine |")
  assert.match(cmp, /^<table class="compare">/)
  assert.match(cmp, /width="100" height="5" rx="1"\/><rect class="pair-after" x="0" y="8" width="4.7"/)
  assert.match(cmp, /<td>grim<\/td><td class="after">fine<\/td><td class="bars"><\/td>/)
  assert.doesNotMatch(render("| A | Before | After |\n|---|---|---|\n| x | red | blue |"), /compare|<svg/)
  assert.doesNotMatch(render("| A | B |\n|:-:|--:|\n| x | 1 |"), /style=/)
})

test("quantity: one family per value, words and ranges refused", () => {
  assert.deepEqual(quantity("~5 min"), { family: "time", n: 300 })
  assert.deepEqual(quantity("90%+"), { family: "share", n: 90 })
  assert.deepEqual(quantity("$1,200"), { family: "money", n: 1200 })
  assert.equal(quantity("6–8 hours"), null)
  assert.equal(quantity("weekly"), null)
  assert.deepEqual(quantity("7 h 12 min"), { family: "time", n: 25920 })
})

test("bar lists: one scale for values of one kind, or an ordinary callout when they differ", () => {
  const html = render("> [!bars] Downtime\n> - **7 h 12 min** 99%\n> - **43 min** 99.9%")
  assert.match(html, /^<div class="barlist"><p class="figures-title">Downtime<\/p><dl><div><dt>99%<\/dt><dd>7 h 12 min<\/dd>/)
  assert.match(html, /width="100"/)
  assert.match(html, /width="10"/)
  assert.match(render("> [!bars]\n> - **3 min** a\n> - **40%** b"), /^<aside class="callout note">/)
})

test("callouts: GitHub's alert words, caution drawn as a warning", () => {
  assert.match(render("> [!important]\n> Read."), /<aside class="callout important"><p class="callout-title">Important<\/p>/)
  assert.match(render("> [!caution]\n> Careful."), /<aside class="callout warning"><p class="callout-title">Caution<\/p>/)
})

test("lists: an indented paragraph or list after a blank line stays in its item, and the numbering carries on", () => {
  assert.equal(
    render("1. One\n2. Two\n\n   More on two.\n\n   And more.\n\n3. Three\n\n   - Sub\n\nAfter."),
    "<ol><li>One</li><li><p>Two</p><p>More on two.</p><p>And more.</p></li><li>Three<ul><li>Sub</li></ul></li></ol>\n<p>After.</p>",
  )
  assert.equal(render("- One\n\nNot in the list."), "<ul><li>One</li></ul>\n<p>Not in the list.</p>")
})

test("a cycles fence is nested lists the site draws as rings, and any other shape stays code", () => {
  const map = "Build: How it's made.\n- Plan (a person): Settle it. | Scope, Cost | Notes\n- Make (AI, then both; One drafts, one agrees.): Do it. | Code | Editor, Notes\n- Check: Try it. | Tests | Editor | Make\n=> A tested build.\n\n+ Notes (practice): Written first. | Everything\n+ Editor (tool): Where it's typed. | Site\n\n* Site: The pages.\n* Shop: The till."
  const fence = (text) => render("```cycles\n" + text + "\n```"), html = fence(map)
  assert.match(html, /^<div class="cy"><details class="cy-list" open>/)
  assert.equal(html.match(/data-step/g).length, 3)
  assert.match(html, /<li data-step data-who="person" data-moves="person" data-person><strong data-word>Plan<\/strong>.*?<b>Who<\/b> <span data-whose>A person does it, and moves it on\./)
  // Who does each phase and who moves it on, with its note, and both ways back: a person's to the phase before, a failed check's to the one named
  assert.match(html, /<li data-step data-who="ai" data-moves="both"><strong data-word>Make<\/strong>.*<b>Who<\/b> <span data-whose>AI does it\. AI and a person together move it on\.<\/span> <span data-note>One drafts, one agrees\.<\/span>/)
  assert.match(html, /data-who="ai" data-moves="ai" data-back="Make" data-backs="ai\|Make">.*<b>Who<\/b> <span data-whose>AI does it, and moves it on by itself\..*<span data-sent>A person can steer it at any point, or send it back to Make\.<\/span> A failed check sends it back to Make\./)
  assert.match(html, /Plan<\/strong>.*?or send it back to Build\.<\/span>/)
  // Several ways back, each with who sends it: the first of AI's is all an older site reads, and one that names nothing leaves a code block
  const more = fence(map.replace("| Editor | Make", "| Editor | Make; Plan (a person); Build (both)"))
  assert.match(more, /data-back="Make" data-backs="ai\|Make;person\|Plan;both\|Build">.*A failed check sends it back to Make\. A person can also send it back to Plan\. AI and a person together can send it back to Build\./)
  assert.match(fence(map.replace("| Editor | Make", "| Editor | Mend")), /^<pre><code class="language-cycles">/)
  assert.match(html, /<p>Then Build gets: <span data-hands>A tested build\.<\/span><\/p>/)
  assert.match(html, /<b>Covers<\/b> <span data-piece>Scope<\/span>, <span data-piece>Cost<\/span>\.<\/span><span class="cy-row"><b>Uses<\/b> <span data-uses>Notes<\/span>\./)
  assert.match(html, /data-kind="practice"><strong data-name>Notes<\/strong>.*In every part/)
  // Tools come grouped by kind
  assert.match(html, /<strong>Tools<\/strong><\/p><ul class="cy-cols"><li data-tool data-kind="tool"><strong data-name>Editor.*<strong>Practices<\/strong><\/p><ul class="cy-cols"><li data-tool data-kind="practice">/)
  assert.match(html, /In <span data-in>Site<\/span>\./)
  assert.match(html, /<li data-part><strong data-name>Shop<\/strong>\. <span data-line>The till\.<\/span> <small class="cy-covers">Uses Notes\./)
  // A tool nobody defined, a tool no phase uses, and a part that isn't there
  for (const bad of [map.replace("+ Editor", "+ Edits"), map.replace("| Scope, Cost | Notes", "| Scope, Cost | Editor").replace("Editor, Notes", "Editor"), map.replace("| Site", "| Stie"), "Build: How.\n- Plan without its pieces", map.replace("(AI, then both;", "(AI, then nobody;")]) assert.match(fence(bad), /^<pre><code class="language-cycles">/)
})
