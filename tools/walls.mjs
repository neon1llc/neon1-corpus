// tools/walls.mjs - counts long blocks of prose. A paragraph or list line over LIMIT words should be a list, a table,
// or shorter paragraphs (writing standard, Structure). walls.json holds what each older document still has: a count may
// only go down, and a document not listed there may have none
import { readFileSync } from "node:fs"

export const LIMIT = 90
export const allowed = JSON.parse(readFileSync(new URL("./walls.json", import.meta.url), "utf8"))

export function walls(markdown) {
  const prose = markdown.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/```[\s\S]*?```/g, "")
  return prose.split("\n").filter((line) => !line.startsWith("|") && line.split(/\s+/).filter(Boolean).length > LIMIT).length
}
