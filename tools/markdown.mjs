// tools/markdown.mjs - Turns the Markdown the corpus uses into HTML, with no dependencies.
//
// Supported: headings, paragraphs, bullet and numbered lists (nested by indent), task lists (- [ ] and - [x]),
// tables, block quotes, callouts (> [!note] Title), fenced code, rules, and inline code, links, bold, italics and
// fill-in blanks (four or more underscores). Four document blocks come from plain Markdown that still reads well
// on GitHub (corpus/standards/documentation.md lists them): steps (a numbered list whose every item opens in bold), key figures
// (> [!figures] over "- **value** label" items), a bar list (> [!bars], the same items drawn to one scale), number columns (right-aligned), and before-and-after tables
// (a Before and an After column gain a row of paired bars when both values are comparable). Raw HTML in a document is escaped, never passed through.
// A ```cycles fence is a set of cycles, each a name, its steps in order, who moves each on, and what each step covers (cycles below). A ```mermaid fence becomes its diagram, drawn ahead of time by tools/diagrams.mjs into diagrams/<key>.svg,
// as an image with its alt text; without a drawing it stays a code block. Exports
// copy the drawings their documents use into <bundle>/diagrams/.

import { createHash } from "node:crypto"
import { existsSync, readFileSync } from "node:fs"


// Escaping for text and attribute values
const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }
const escape = (text) => text.replace(/[&<>]/g, (c) => ESC[c])
const attr = (text) => text.replace(/[&<>"]/g, (c) => ESC[c])

// --- Link safety ---

// The address schemes a link may use. Anything else (javascript:, data:, vbscript:, file:, and the rest) is
// refused, so a link can only ever go to a page, an email, or a phone number. A relative path, a #fragment,
// and a /path on the same site have no scheme and are always fine. The check ignores case and the spaces,
// tabs, and control characters a browser drops before reading the scheme.
const SAFE_SCHEMES = new Set(["http", "https", "mailto", "tel"])
export function safeHref(href) {
  const bare = href.replace(/[\u0000-\u0020\u007f]/g, "")
  const scheme = bare.match(/^([a-z][a-z0-9+.-]*):/i)?.[1]
  return scheme === undefined || SAFE_SCHEMES.has(scheme.toLowerCase())
}

// --- Diagrams ---

// Drawn diagrams by key (tools/diagrams.mjs loadDiagrams), and the address their files are served from, set
// once by a tool before rendering. The Knowledge Center serves them at /knowledge/diagrams/<key>.svg
let DIAGRAMS = {}
let DIAGRAM_BASE = "/knowledge/diagrams/"
export const useDiagrams = (map, base = DIAGRAM_BASE) => { DIAGRAMS = map; DIAGRAM_BASE = base }

// A diagram's key: its source's hash, so an edited diagram needs a new drawing
export const diagramKey = (source) => createHash("sha256").update(source.trim()).digest("hex").slice(0, 12)

// The "%% alt: ..." line that describes a diagram for anyone who can't see it
export const diagramAlt = (source) => (source.match(/^\s*%%\s*alt:\s*(.+)$/m) || [])[1]?.trim() ?? ""

// The drawing as an image file (its own styles stay inside it, under the page's strict CSP), sized so the
// page doesn't shift as it loads, with its alt text and a link to open it full size (to zoom on a phone)
function diagram(source) {
  const key = diagramKey(source)
  const svg = DIAGRAMS[key]
  if (!svg) return null
  const w = svg.match(/<svg[^>]* width="(\d+)"/)?.[1]
  const h = svg.match(/<svg[^>]* height="(\d+)"/)?.[1]
  const size = w && h ? ` width="${w}" height="${h}"` : ""
  return `<figure class="diagram"><div class="diagram-scroll" tabindex="0" role="group" aria-label="Diagram"><img src="${DIAGRAM_BASE}${key}.svg"${size} alt="${attr(diagramAlt(source))}" loading="lazy" decoding="async"></div>` +
    `<p class="diagram-open"><a href="${DIAGRAM_BASE}${key}.svg">Open full size</a></p></figure>`
}


// --- Pictures ---

// A line holding only ![alt](../../images/name.png "Caption") is a picture from images/; lines in a row share one
// group, side by side where there is room. Served beside the diagrams, with its size read from the PNG so the page
// doesn't shift as it loads
export const PICTURE = /^!\[([^\]]+)\]\((?:\.\.\/)*images\/([a-z0-9-]+\.png) "([^"]+)"\)$/
function picture([, alt, name, caption]) {
  const file = new URL(`../images/${name}`, import.meta.url)
  if (!existsSync(file)) return `<p>${escape(alt)}</p>`
  const head = readFileSync(file)
  const src = DIAGRAM_BASE.replace(/diagrams\/$/, "images/") + name
  return `<figure class="shot"><a href="${src}"><img src="${src}" width="${head.readUInt32BE(16)}" height="${head.readUInt32BE(20)}" alt="${attr(alt)}" loading="lazy" decoding="async"></a><figcaption>${escape(caption)}</figcaption></figure>`
}


// Lowercase words joined by hyphens, used for heading ids and section keys
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")



// Inline formatting inside one block of text
export function inline(text) {
  const kept = []
  const keep = (html) => `\u0000${kept.push(html) - 1}\u0000`
  let s = text
    // Code spans first, so nothing inside them is formatted
    .replace(/`([^`]+)`/g, (_, code) => keep(`<code>${escape(code)}</code>`))
    // Links and autolinks, with their text formatted and their address escaped
    // An address with an unsafe scheme keeps its text and loses the link (lint.mjs also refuses it)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) =>
      keep(safeHref(href) ? `<a href="${attr(href)}">${inline(label)}</a>` : inline(label)))
    .replace(/<(https?:\/\/[^>\s]+)>/g, (_, href) => keep(`<a href="${attr(href)}">${escape(href)}</a>`))
    // A run of four or more underscores is a line to write on, in forms and templates
    .replace(/_{4,}/g, () => keep('<span class="blank" role="img" aria-label="blank to fill in"></span>'))
  s = escape(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\w*])\*(?!\s)(.+?)\*(?!\w)/g, "$1<em>$2</em>")
    .replace(/(^|[^\w])_(?!\s)(.+?)_(?!\w)/g, "$1<em>$2</em>")
    .replace(/ {2,}\n/g, "<br>\n")
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => kept[i])
}



// Line tests for where a block starts; any of them ends a paragraph
const isRule = (line) => /^ {0,3}([-*_])( *\1){2,} *$/.test(line)
const isFence = (line) => /^ {0,3}```/.test(line)
const isHeading = (line) => /^ {0,3}#{1,6} /.test(line)
const isQuote = (line) => /^ {0,3}> ?/.test(line)
const listItem = (line) => line.match(/^( *)([-*+]|\d+[.)]) +(.*)$/)
const isTableStart = (lines, i) => /^\s*\|/.test(lines[i]) && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(lines[i + 1] ?? "")
const cells = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim())
const startsBlock = (lines, i) =>
  PICTURE.test(lines[i].trim()) || isRule(lines[i]) || isFence(lines[i]) || isHeading(lines[i]) || isQuote(lines[i]) || listItem(lines[i]) || isTableStart(lines, i)


// A list starting at line i, nested lists taken from deeper-indented items. Returns [html, next line]
function list(lines, i) {
  const indent = listItem(lines[i])[1].length
  const ordered = /\d/.test(listItem(lines[i])[2])
  const items = []
  while (i < lines.length) {
    const m = listItem(lines[i])
    if (!m || m[1].length !== indent || /\d/.test(m[2]) !== ordered) break
    const text = [m[3]]
    let nested = ""
    i++
    while (i < lines.length && lines[i].trim()) {
      const sub = listItem(lines[i])
      if (sub && sub[1].length > indent) {
        const [html, next] = list(lines, i)
        nested += html
        i = next
      } else if (!sub && !startsBlock(lines, i)) {
        text.push(lines[i].trim())
        i++
      } else break
    }
    // After a blank line, a paragraph or list indented to the item's text still belongs to the item, so numbering carries on
    const inside = indent + m[0].length - m[1].length - m[3].length
    let loose = false
    while (i < lines.length) {
      let next = i
      while (next < lines.length && !lines[next].trim()) next++
      if (next === i || next === lines.length || lines[next].search(/\S/) < inside) break
      if (listItem(lines[next])) {
        const [html, end] = list(lines, next)
        nested += html
        i = end
      } else if (!startsBlock(lines, next)) {
        const para = []
        for (i = next; i < lines.length && lines[i].trim() && !startsBlock(lines, i); i++) para.push(lines[i].trim())
        nested += `<p>${inline(para.join("\n"))}</p>`
        loose = true
      } else break
    }
    // "[ ] " or "[x] " at the start makes a checkbox to tick, on screen or on paper
    const task = text[0].match(/^\[( |x|X)\] +(.*)$/)
    if (task) {
      text[0] = task[2]
      const box = `<input type="checkbox"${task[1] === " " ? "" : " checked"}>`
      items.push(`<li class="task"><label>${box} ${inline(text.join("\n"))}</label>${nested}</li>`)
    } else {
      const lead = inline(text.join("\n"))
      items.push(`<li>${loose ? `<p>${lead}</p>` : lead}${nested}</li>`)
    }
    // A blank line between items keeps the list going
    if (!lines[i]?.trim() && listItem(lines[i + 1] ?? "")?.[1].length === indent) i++
  }
  const tag = ordered ? "ol" : "ul"
  // A numbered list whose every item opens with a bold lead is a run of steps: each lead is the step's name
  const steps = ordered && items.length > 1 && items.every((li) => /^<li>(<p>)?<strong>/.test(li))
  return [`<${tag}${steps ? ' class="steps"' : ""}>${items.join("")}</${tag}>`, i]
}



// --- Document blocks ---

// A figure's value as a number in one family (time in seconds, a share in percent, money, or a count), so two
// values compare only when they measure the same thing. "~5 min", "under 80%", "90%+", "$1,200", "~18".
// Anything else (a word, a range, a date) gives null and the row keeps its words alone
const TIME = { s: 1, sec: 1, secs: 1, second: 1, seconds: 1, min: 60, mins: 60, minute: 60, minutes: 60, h: 3600, hr: 3600, hrs: 3600, hour: 3600, hours: 3600, day: 86400, days: 86400, week: 604800, weeks: 604800 }
export function quantity(text) {
  const t = String(text).replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").trim().toLowerCase()
    .replace(/^(?:~|about|around|under|over|below|above|nearly|almost|up to|less than|more than|<|>|≈)\s*/, "").replace(/\+$/, "")
  // A compound time such as "7 h 12 min" is one quantity, in seconds
  const parts = [...t.matchAll(/(\d+(?:\.\d+)?)\s*([a-z]+)/g)]
  if (parts.length > 1 && parts.map((p) => p[0]).join(" ").replace(/\s+/g, "") === t.replace(/\s+/g, "") && parts.every((p) => TIME[p[2]]))
    return { family: "time", n: parts.reduce((sum, p) => sum + Number(p[1]) * TIME[p[2]], 0) }
  const m = t.match(/^(\$)?(\d[\d,]*(?:\.\d+)?)\s*(%|[a-z]+)?$/)
  if (!m) return null
  const n = Number(m[2].replace(/,/g, ""))
  if (m[1]) return m[3] ? null : { family: "money", n }
  if (m[3] === "%") return { family: "share", n }
  if (m[3]) return TIME[m[3]] ? { family: "time", n: n * TIME[m[3]] } : null
  return { family: "count", n }
}

// A cell that reads as a number, alone or with its unit, sits right so the digits line up (GOV.UK's tables)
const numeric = (text) => quantity(text) !== null || /^[-+]?[$€£]?\d[\d,.]*\s*[–-]\s*[$€£]?\d[\d,.]*\s*%?$/.test(text.trim())

// A bar's width out of 100, never too thin to see. Shares run on the whole 0 to 100 scale; other values to the largest
const scaleTop = (all) => (all[0].family === "share" ? Math.max(100, ...all.map((q) => q.n)) : Math.max(...all.map((q) => q.n)))
const barWidth = (n, top) => Math.max(1.5, Math.round((n / top) * 1000) / 10)

// Two values as paired bars on one scale: before muted above, after in the accent below. Drawn with SVG
// attributes only, so no inline style is needed
function pair(before, after) {
  const a = quantity(before), b = quantity(after)
  if (!a || !b || a.family !== b.family || (a.n === 0 && b.n === 0)) return ""
  const top = scaleTop([a, b])
  return `<svg class="pair" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">` +
    `<rect class="pair-before" x="0" y="1" width="${barWidth(a.n, top)}" height="5" rx="1"/><rect class="pair-after" x="0" y="8" width="${barWidth(b.n, top)}" height="5" rx="1"/></svg>`
}

// A table. Columns whose body cells are all numbers sit right (or as the separator row says). A table with a
// Before and an After column is a comparison: it gains a last column of paired bars, one pair per row
function table(lines, start) {
  const head = cells(lines[start])
  const said = cells(lines[start + 1]).map((c) => (c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "num" : ""))
  const body = []
  for (let i = start + 2; i < lines.length && /^\s*\|/.test(lines[i]); i++) body.push(cells(lines[i]))
  const align = head.map((_, n) => said[n] || (body.length && body.every((r) => (r[n] ?? "").trim() && numeric(r[n])) ? "num" : ""))
  const before = head.findIndex((h) => /^before$/i.test(h.trim()))
  const after = head.findIndex((h) => /^after$/i.test(h.trim()))
  const bars = before >= 0 && after >= 0 ? body.map((r) => pair(r[before] ?? "", r[after] ?? "")) : []
  const compare = bars.some(Boolean)
  // The After column carries the result, so it's marked to read first
  const classes = (n) => [align[n], compare && n === after ? "after" : ""].filter(Boolean).join(" ")
  const cell = (tag, text, n) => `<${tag}${classes(n) ? ` class="${classes(n)}"` : ""}>${inline(text)}</${tag}>`
  const rows = body.map((r, k) => `<tr>${r.map((c, n) => cell("td", c, n)).join("")}${compare ? `<td class="bars">${bars[k]}</td>` : ""}</tr>`)
  const extra = compare ? '<th class="bars" aria-label="Before and after, drawn to scale"></th>' : ""
  return `<table${compare ? ' class="compare"' : ""}><thead><tr>${head.map((c, n) => cell("th", c, n)).join("")}${extra}</tr></thead><tbody>${rows.join("")}</tbody></table>`
}

// The "- **value** label" items of a figures or bars block, as [value, label] pairs, or null when any line is something else
function valueItems(inner) {
  const parsed = inner.map((l) => l.trim()).filter(Boolean).map((l) => l.match(/^[-*+] +\*\*(.+?)\*\* +(.+)$/))
  return parsed.length && parsed.every(Boolean) ? parsed.map(([, value, label]) => [value, label]) : null
}
const figuresTitle = (title) => (title ? `<p class="figures-title">${inline(title)}</p>` : "")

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
function cycles(lines) {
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

// "> [!figures] Optional title" over "- **value** label" items: a row of key figures, each a value over its label.
// Any other line makes it an ordinary callout's list, so nothing is lost
function figures(inner, title) {
  const items = valueItems(inner)
  if (!items) return null
  return `<div class="figures">${figuresTitle(title)}<dl>${items.map(([value, label]) => `<div><dt>${inline(label)}</dt><dd>${inline(value)}</dd></div>`).join("")}</dl></div>`
}

// "> [!bars] Optional title" over "- **value** label" items: one bar a row, every bar on one scale, for a few
// values of one kind side by side (Tufte's word-sized graphics). Values that don't measure
// the same thing leave an ordinary callout's list
function barList(inner, title) {
  const items = valueItems(inner)
  if (!items || items.length < 2) return null
  const q = items.map(([value]) => quantity(value))
  if (q.some((x) => !x || x.family !== q[0].family)) return null
  const top = scaleTop(q)
  if (!top) return null
  const bar = (n) => `<svg class="bar" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect x="0" y="0" width="${barWidth(n, top)}" height="6" rx="1"/></svg>`
  return `<div class="barlist">${figuresTitle(title)}<dl>${items.map(([value, label], k) => `<div><dt>${inline(label)}</dt><dd>${inline(value)}</dd><dd class="bar-cell">${bar(q[k].n)}</dd></div>`).join("")}</dl></div>`
}

// The whole document. Headings get ids from their text
export function render(markdown) {
  const lines = markdown.replace(/\r\n?/g, "\n").replace(/\t/g, "    ").split("\n")
  const out = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
    } else if (isFence(line)) {
      const lang = line.trim().slice(3).trim()
      const code = []
      for (i++; i < lines.length && !isFence(lines[i]); i++) code.push(lines[i])
      i++
      const drawn = lang === "mermaid" ? diagram(code.join("\n")) : lang === "cycles" ? cycles(code) : null
      out.push(drawn ?? `<pre><code${lang ? ` class="language-${attr(lang)}"` : ""}>${escape(code.join("\n"))}</code></pre>`)
    } else if (isHeading(line)) {
      const [, hashes, text] = line.trim().match(/^(#+) +(.*?)( +#+)?$/)
      const html = inline(text)
      out.push(`<h${hashes.length} id="${slug(html)}">${html}</h${hashes.length}>`)
      i++
    } else if (PICTURE.test(line.trim())) {
      const shots = []
      for (; i < lines.length && PICTURE.test(lines[i].trim()); i++) shots.push(picture(lines[i].trim().match(PICTURE)))
      out.push(`<div class="kc-shots">${shots.join("")}</div>`)
    } else if (isRule(line)) {
      out.push("<hr>")
      i++
    } else if (isQuote(line)) {
      const inner = []
      for (; i < lines.length && lines[i].trim() && (isQuote(lines[i]) || !startsBlock(lines, i)); i++) inner.push(lines[i].replace(/^ {0,3}> ?/, ""))
      // "> [!kind] Title" is a callout box: note, tip, important, warning, caution or example (GitHub's alert words,
      // with caution drawn as a warning). "> [!figures]" over "- **value** label" items is a row of key figures, and
      // "> [!bars]" the same items as bars on one scale
      const callout = inner[0].match(/^\[!(note|tip|important|warning|caution|example|figures|bars)\] *(.*)$/i)
      const shape = callout?.[1].toLowerCase()
      const figs = shape === "figures" ? figures(inner.slice(1), callout[2]) : shape === "bars" ? barList(inner.slice(1), callout[2]) : null
      if (figs) out.push(figs)
      else if (callout) {
        const said = callout[1].toLowerCase()
        const kind = said === "caution" ? "warning" : said === "figures" || said === "bars" ? "note" : said
        const title = callout[2] || said[0].toUpperCase() + said.slice(1)
        out.push(`<aside class="callout ${kind}"><p class="callout-title">${inline(title)}</p>${render(inner.slice(1).join("\n"))}</aside>`)
      } else out.push(`<blockquote>${render(inner.join("\n"))}</blockquote>`)
    } else if (isTableStart(lines, i)) {
      out.push(table(lines, i))
      for (i += 2; i < lines.length && /^\s*\|/.test(lines[i]); i++);
    } else if (listItem(line)) {
      const [html, next] = list(lines, i)
      out.push(html)
      i = next
    } else {
      const para = []
      for (; i < lines.length && lines[i].trim() && !startsBlock(lines, i); i++) para.push(lines[i].trim())
      out.push(`<p>${inline(para.join("\n"))}</p>`)
    }
  }
  return out.join("\n")
}


// The document split at its H2 headings. Text before the first H2 is the lead
export function sections(markdown) {
  const parts = []
  let current = { key: "lead", heading: "", lines: [] }
  for (const line of markdown.split("\n")) {
    const h2 = line.match(/^## +(.*?)\s*$/)
    if (h2) {
      parts.push(current)
      current = { key: slug(inline(h2[1])), heading: h2[1], lines: [] }
    } else current.lines.push(line)
  }
  parts.push(current)
  return parts
    .map(({ key, heading, lines }) => ({ key, heading, markdown: lines.join("\n").trim() }))
    .filter((s) => s.heading || s.markdown)
    .map((s) => ({ ...s, html: render(s.markdown) }))
}
