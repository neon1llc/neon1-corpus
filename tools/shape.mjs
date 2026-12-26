// tools/shape.mjs - Notes where a page is hard to scan: long unbroken prose, a long page without a summary box,
// and more top sections than a reader can hold. Warnings only (writing standard, Structure)

export const RUN = 150
export const PARAGRAPH = 90
export const LONG = 600
export const SECTIONS = 8

// Types that are filled in, copied, read as a story, or never shown as a page
const EXEMPT = new Set(["form", "template", "example", "post", "directive", "faq"])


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
  const words = count(doc.body)
  if (walls) notes.push(`${walls} paragraph(s) or list item(s) over ${PARAGRAPH} words`)
  if (longest > RUN) notes.push(`${longest} words with no heading, list, table, or figure`)
  if (!EXEMPT.has(doc.data.type) && words > LONG && !doc.data.short) notes.push(`${words} words and no summary box (short)`)
  const top = lines.filter((l) => l.startsWith("## ")).length
  if (top > SECTIONS && doc.data.type !== "faq") notes.push(`${top} top sections; group them under fewer`)
  return notes
}
