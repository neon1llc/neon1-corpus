// tools/cycles.mjs - Renders a ```cycles fence (tools/markdown.mjs) as the nested lists that the site's js/cycles.js draws

// A ```cycles fence is a map in four levels, and every line has one shape:
//   Name: what it asks                                          a cycle
//   - Phase (who; note): what it does. | covers | tools | back  one of its phases. who says who does it: "a person", "both", or "AI", which is
//                                                               also what no mark means. "AI, then both" says AI does it and both move the
//                                                               work on from it; with one name, the same one moves it on. The note after
//                                                               ";" is optional and says how. back is where the work can be sent back
//                                                               to: a phase of the same cycle or another cycle, "; " between several,
//                                                               each by AI after a failed check unless "(a person)" or "(both)" follows
//   => what it hands the next cycle
//   + Tool (kind): why it's used. | parts                       a tool, practice, service, or standard, in one part of neon1 or more
//   * Part: what it is                                          a part of neon1
// "Everything" stands for every part. It renders as nested lists, which the site's js/cycles.js draws. A line of any other shape, or a
// name that nothing defines, leaves it a code block
const WHO = { "a person": "person", both: "both", AI: "ai" }, DOER = { ai: "AI", person: "a person", both: "AI and a person together" }
// Who does a phase and who moves the work on from it, in one sentence when they are the same
const whose = (does, moves) => (does === moves ? { ai: "AI does it, and moves it on by itself.", person: "A person does it, and moves it on.", both: "AI and a person do it together." }[does] : `${DOER[does][0].toUpperCase()}${DOER[does].slice(1)} does it. ${DOER[moves][0].toUpperCase()}${DOER[moves].slice(1)} ${moves === "both" ? "move" : "moves"} it on.`)
// Where a phase's work can be sent back to, and by whom
const returns = (back) => (back ? back.split("; ").map((b) => { const m = b.match(/^(.+?)(?: \((a person|both|AI)\))?$/); return { text: m[1], to: m[1].split(",")[0], who: WHO[m[2]] ?? "ai" } }) : [])
const SENT = { ai: (to) => ` A failed check sends it back to ${to}.`, person: (to) => ` A person can also send it back to ${to}.`, both: (to) => ` AI and a person together can send it back to ${to}.` }
const KINDS = [["tool", "Tools"], ["practice", "Practices"], ["standard", "Standards"], ["service", "Services"]]
// inline and attr are the caller's: how it renders a run of text, and how it escapes an attribute
function cycles(lines, { inline, attr }) {
  const all = [], tools = [], parts = [], split = (s) => s.split(", ")
  for (const line of lines.filter((l) => l.trim())) {
    const step = line.match(/^- ([^:|(]+?)(?: \((a person|both|AI)(?:, then (a person|both|AI))?(?:; ([^)|]+))?\))?: ([^|]+) \| ([^|]+?) \| ([^|]+?)(?: \| ([^|]+))?$/), tool = line.match(/^\+ ([^:|(]+) \(([^)]+)\): ([^|]+) \| ([^|]+)$/)
    const part = line.match(/^\* ([^:|]+): ([^|]+)$/), hands = line.match(/^=> ([^|]+)$/), name = line.match(/^([^-+*=:|][^:|]*): ([^|]+)$/)
    if (step && all.length) all.at(-1).steps.push({ word: step[1], who: WHO[step[2]] ?? "ai", moves: WHO[step[3] ?? step[2]] ?? "ai", note: step[4] ?? "", does: step[5], pieces: split(step[6]), uses: split(step[7]), backs: returns(step[8]) })
    else if (tool) tools.push({ name: tool[1], kind: tool[2], line: tool[3], parts: tool[4] })
    else if (part) parts.push({ name: part[1], line: part[2] })
    else if (hands && all.length) all.at(-1).hands = hands[1]
    else if (name) all.push({ name: name[1], line: name[2], steps: [] })
    else return null
  }
  const names = parts.map((p) => p.name), used = new Set(all.flatMap((c) => c.steps.flatMap((s) => s.uses)))
  for (const t of tools) t.parts = t.parts === "Everything" ? names : split(t.parts)
  if (all.some((c) => c.steps.some((s) => s.backs.some((b) => !c.steps.some((o) => o.word === b.to) && !all.some((o) => o.name === b.to))))) return null
  if (!all.length || all.some((c) => c.steps.length < 3) || tools.some((t) => !used.has(t.name) || t.parts.some((p) => !names.includes(p))) || [...used].some((n) => !tools.find((t) => t.name === n))) return null
  const list = (words, tag) => words.map((w) => `<span ${tag}>${inline(w)}</span>`).join(", ")
  const row = (label, text) => `<span class="cy-row"><b>${label}</b> ${text}</span>`
  // Each phase says the same four things in the same order: whose it is, how a person steers it, what it covers, and what it uses
  // data-back is AI's first way back, which is all that a site built before the others were added draws
  const fail = (s) => s.backs.find((b) => b.who === "ai")
  const step = (c, k) => (s, i) => {
    const before = i ? c.steps[i - 1].word : all[(k + all.length - 1) % all.length].name
    const backs = `<span data-sent>A person can steer it at any point, or send it back to ${inline(before)}.</span>${s.backs.map((b) => SENT[b.who](inline(b.text))).join("")}`
    return `<li data-step data-who="${s.who}" data-moves="${s.moves}"${s.moves === "person" ? " data-person" : ""}${fail(s) ? ` data-back="${attr(fail(s).text)}"` : ""}${s.backs.length ? ` data-backs="${attr(s.backs.map((b) => `${b.who}|${b.text}`).join(";"))}"` : ""}><strong data-word>${inline(s.word)}</strong>. <span data-does>${inline(s.does)}</span> <small class="cy-covers">${row("Who", `<span data-whose>${whose(s.who, s.moves)}</span>${s.note ? ` <span data-note>${inline(s.note)}</span>` : ""}`)}${row("Steering", backs)}${row("Covers", `${list(s.pieces, "data-piece")}.`)}${row("Uses", `${list(s.uses, "data-uses")}.`)}</small></li>`
  }
  const lists = all.map((c, k) => `<li data-cycle><strong data-name>${inline(c.name)}</strong>: <span data-line>${inline(c.line)}</span><ol>${c.steps.map(step(c, k)).join("")}</ol>${c.hands ? `<p>Then ${inline(all[(k + 1) % all.length].name)} gets: <span data-hands>${inline(c.hands)}</span></p>` : ""}</li>`).join("")
  const inside = (p) => tools.filter((t) => t.parts.includes(p.name)).map((t) => t.name).join(", ")
  const tool = (t) => `<li data-tool data-kind="${attr(t.kind)}"><strong data-name>${inline(t.name)}</strong>. <span data-line>${inline(t.line)}</span> <small class="cy-covers">In ${t.parts.length === names.length ? `every part<span data-every></span>` : list(t.parts, "data-in")}.</small></li>`
  // Grouped by kind, in the order above, with any other kind after them under its own name
  const kinds = [...KINDS, ...[...new Set(tools.map((t) => t.kind))].filter((k) => !KINDS.some(([known]) => known === k)).map((k) => [k, `${k[0].toUpperCase()}${k.slice(1)}s`])]
  const why = kinds.map(([kind, title]) => [title, tools.filter((t) => t.kind === kind)]).filter(([, of]) => of.length).map(([title, of]) => `<p class="cy-group"><strong>${title}</strong></p><ul class="cy-cols">${of.map(tool).join("")}</ul>`).join("")
  const where = `<p class="cy-group"><strong>Parts of neon1</strong></p><ul class="cy-cols">${parts.map((p) => `<li data-part><strong data-name>${inline(p.name)}</strong>. <span data-line>${inline(p.line)}</span> <small class="cy-covers">Uses ${inline(inside(p))}.</small></li>`).join("")}</ul>`
  return `<div class="cy"><details class="cy-list" open><summary>The whole map in words</summary><p class="cy-group"><strong>Cycles and their phases</strong></p><ul class="cy-cycles">${lists}</ul>${tools.length ? why + where : ""}</details></div>`
}

export { cycles }
