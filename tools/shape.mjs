// tools/shape.mjs - Notes where a page is hard to scan: long unbroken prose, more
// top sections than a reader can hold, and a top that's missing or repeats itself.
// Warnings only (writing standard, Structure)

// Limits in words, except SECTIONS, which counts H2 headings
const RUN = 150
const PARAGRAPH = 90
const SECTIONS = 8
const LONG = 300
const BULLET = 25
const LINE = 25

export function shape(doc) {
  if (!(doc.data?.consumers ?? []).some((c) => c !== "ai")) return []
  const lines = doc.body.replace(/```[\s\S]*?```/g, "\n| figure |\n").split("\n")
  const count = (text) => text.split(/\s+/).filter(Boolean).length

  let run = 0, longest = 0, walls = 0
  for (const line of lines) {
    // A table row is shaped already, however long it is
    if (!line.startsWith("|") && count(line) > PARAGRAPH) walls++
    if (/^(#{2,4} |\s*([-*+]|\d+[.)]) |\s*\||>)/.test(line)) run = 0
    else longest = Math.max(longest, (run += count(line)))
  }

  const notes = []
  if (walls) notes.push(`${walls} paragraph(s) or list item(s) over ${PARAGRAPH} words`)
  if (longest > RUN) notes.push(`${longest} words with no heading, list, table, or figure`)
  const top = lines.filter((l) => l.startsWith("## ")).length
  if (top > SECTIONS && doc.data.type !== "faq") notes.push(`${top} top sections; group them under fewer`)
  // The top of the page: one short line under the title, and a Summary box on a long one
  const words = (s) => s.replace(/\]\([^)]*\)/g, "]").toLowerCase().match(/[a-z0-9]+/g) ?? []
  const box = doc.data.short ?? []
  const line = words(doc.data.summary ?? "")
  if (!box.length && !["form", "template", "example"].includes(doc.data.type) && count(lines.join(" ")) > LONG) notes.push(`over ${LONG} words with no Summary box (short)`)
  const long = box.filter((s) => words(s).length > BULLET).length
  if (long) notes.push(`${long} Summary bullet(s) over ${BULLET} words`)
  if (line.length > LINE) notes.push(`line under the title is ${line.length} words; keep it to one short sentence`)
  const boxed = new Set(words(box.join(" ")))
  const key = line.filter((w) => w.length > 3)
  if (box.length && key.length && key.filter((w) => boxed.has(w)).length / key.length > 0.6) notes.push("line under the title repeats the Summary box")
  return notes
}
