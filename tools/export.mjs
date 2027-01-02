#!/usr/bin/env node

// tools/export.mjs - Writes the bundle a consumer reads: adopted documents for that consumer, plus a manifest.
// Usage: node tools/export.mjs --target chat|site|knowledge|ai|portal|blog [--sections standards,policies] [--out dist] [--drafts]
//
// Every document is written twice, flat and named by id: <id>.md to read whole (matching neon1-chat's rule,
// ^[a-z0-9-]+\.md$), and <id>.json with its front matter, its body as HTML and its H2 sections, so no consumer
// ever parses Markdown. The manifest lists both, in export order, with each file's sha256 and length and a digest
// of the whole bundle, so consumers can tell when it changed and fetch only the documents they need.
// bundle.json holds the manifest and every Markdown text in one file, for a consumer that takes the whole set
// in one download, such as neon1-chat's refresh. Tagged releases attach it as <target>.bundle.json.

import { writeFileSync, mkdirSync, rmSync, copyFileSync } from "node:fs"
import { join, resolve, relative } from "node:path"
import { createHash } from "node:crypto"
import { root, load, SHELVES, GROUPS } from "./corpus.mjs"
import { render as toHtml, sections, inline, useDiagrams, diagramKey, PICTURE } from "./markdown.mjs"
import { loadDiagrams } from "./diagrams.mjs"



// Command-line options: --target picks the consumer, --out the parent folder, --sections narrows the documents
const args = process.argv.slice(2)
const option = (name, fallback) => {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}

const TARGETS = ["chat", "site", "knowledge", "ai", "portal", "blog"]
const target = option("--target", "")
if (!TARGETS.includes(target)) {
  console.error(`Pick a target: --target ${TARGETS.join("|")}`)
  process.exit(1)
}
const outDir = resolve(root, option("--out", "dist"), target)

// Content digests for the bundle manifest
const sha = (text) => createHash("sha256").update(text).digest("hex")



// The body without its H1, since the title travels in the front matter
const bodyOf = (doc) => doc.body.trim().replace(/^# .+\n+/, "")

// A front-matter value that has been confirmed, as opposed to the TBD placeholder
const confirmed = (v) => typeof v === "string" && v.trim() !== "" && v.trim() !== "TBD"

// The kinds of case study, labeled on every card and page so one is never mistaken for another: work contracted
// through neon1 LLC, work delivered as a subcontractor, the founder's previous employment, personal or volunteer work,
// independent projects, reconstructed demonstrations, and fictional examples
const KINDS = {
  neon1: "neon1 engagement",
  own: "neon1 as its own client",
  partner: "neon1 subcontracted engagement",
  employment: "Founder's previous employment",
  founder: "Personal or volunteer work",
  community: "Community education",
  demonstration: "Independent project",
  reconstructed: "Reconstructed demonstration",
  fictional: "Fictional example",
}
// An unconfirmed role or year says so plainly instead of disappearing, so a reader always has the context
const UNCONFIRMED = { role: "role not yet confirmed", when: "year not yet confirmed" }
const shown = (d, key) => (confirmed(d[key]) ? d[key] : UNCONFIRMED[key])

// A case study's kind, role, and years in one line, such as "neon1 subcontracted engagement, 2026"
// A neon1 or subcontracted engagement's role is left to the label, which already says it (Client work assumes neon1)
const caseLine = (d) => {
  const label = KINDS[d.kind] ?? KINDS.founder
  return ["neon1", "partner", "own", "community"].includes(d.kind) ? `${label}, ${shown(d, "when")}` : `${label}: ${shown(d, "role")}, ${shown(d, "when")}`
}

// What a type keeps in front matter, written out as Markdown so the .md file reads whole on its own
function lead(d) {
  if (d.type !== "case-study") return ""
  const row = (name, text) => `| **${name}** | ${text} |`
  return [
    `*${d.client} · ${d.area}*`,
    "",
    d.engagement ? `${caseLine(d)} · ${d.engagement}` : caseLine(d),
    "",
    `**${d.stat_key}** ${d.stat}`,
    ...(d.highlights?.length ? ["", d.highlights.join(" · ")] : []),
    "",
    "| | In short |",
    "|---|---|",
    row("Needs", d.short_problem),
    row("Execute", d.short_work),
    row("Observe", d.short_results),
    row("Normalize", d.short_after),
    "",
    "",
  ].join("\n")
}

// Front matter as a bundle carries it. TBD placeholders stay in the source for lint to flag, never in a bundle a
// reader can see; a case study's unconfirmed role or year is replaced by the plain words above, and its kind
// travels with its label
function dataOf(d) {
  const data = Object.fromEntries(Object.entries(d).filter(([, v]) => v !== "TBD"))
  if (d.type === "case-study") Object.assign(data, { role: shown(d, "role"), when: shown(d, "when"), kind_label: KINDS[d.kind] ?? KINDS.founder })
  else if (d.kind) data.kind_label = KINDS[d.kind]
  return data
}

// The Summary box, when a document has one, as a labeled list under the summary
const shortOf = (d) => (d.short?.length ? `**Summary**\n\n${d.short.map((s) => `- ${s}`).join("\n")}\n\n` : "")

// A reader of the text alone, such as Neo, needs to know that "I" is the author and never itself. A post names its own
const bylineOf = (d) => (d.byline && d.type !== "post" ? `*By ${d.byline}. "I" in this document is ${d.byline}.*\n\n` : "")

// Each exported file starts with its title, summary, and Summary box so it reads on its own
function render(doc) {
  return `# ${doc.data.title}\n\n${doc.data.summary}\n\n${bylineOf(doc.data)}${shortOf(doc.data)}${lead(doc.data)}${withNotes(doc)}\n`
}

// section_notes: "Heading | note" lines written into the Markdown under that H2, or first when the heading is "top"
function withNotes(doc) {
  let body = bodyOf(doc)
  for (const item of doc.data.section_notes ?? []) {
    const [heading, ...rest] = item.split(" | ")
    const note = `*Reading note: ${rest.join(" | ")}*`
    if (heading === "top") body = `${note}\n\n${body}`
    else body = body.replace(new RegExp(`^(## ${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\n`, "m"), `$1\n\n${note}\n`)
  }
  return body
}

// The same document as data: front matter, the short version and body as HTML, and the body split at its H2 headings
function json(doc) {
  const body = bodyOf(doc)
  return {
    id: doc.data.id,
    type: doc.data.type,
    section: doc.section,
    title: doc.data.title,
    summary: doc.data.summary,
    ...(doc.data.short?.length ? { shortHtml: doc.data.short.map(inline) } : {}),
    source: `corpus/${doc.path}`,
    data: dataOf(doc.data),
    html: toHtml(body),
    sections: sections(body).map(({ key, heading, html }) => ({ key, heading, headingHtml: heading ? inline(heading) : "", html })),
  }
}


// Mermaid fences render as their committed drawings (tools/diagrams.mjs)
const drawn = loadDiagrams()
useDiagrams(drawn)

// --sections narrows a bundle to some folders, such as only the standards as context for development work
const only = option("--sections", "").split(",").filter(Boolean)
// A post nobody has published yet (no public_on) stays out of every bundle, so a release carries only the posts it means to.
// --drafts keeps them in, for a dev build that shows them before they go out
const drafts = args.includes("--drafts")
const waiting = (d) => d.data.type === "post" && !d.data.public_on && !drafts
const docs = load().filter((d) => !waiting(d) && ["adopted", "draft"].includes(d.data.status) && d.data.consumers.includes(target) && (!only.length || only.includes(d.section)))
rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir, { recursive: true })

// The drawings these documents use, beside them, for consumers that serve the HTML (the Knowledge Center)
const used = new Set(docs.flatMap((d) => [...d.body.matchAll(/^ {0,3}```mermaid\s*\n([\s\S]*?)\n {0,3}```/gm)].map((m) => diagramKey(m[1]))))
for (const key of used) if (drawn[key]) {
  mkdirSync(join(outDir, "diagrams"), { recursive: true })
  writeFileSync(join(outDir, "diagrams", `${key}.svg`), drawn[key])
}

// And the pictures
for (const name of new Set(docs.flatMap((d) => d.body.split("\n").map((l) => l.trim().match(PICTURE)?.[2]).filter(Boolean)))) {
  mkdirSync(join(outDir, "images"), { recursive: true })
  copyFileSync(join(root, "images", name), join(outDir, "images", name))
}

const files = docs.map((doc, order) => {
  const text = render(doc)
  const data = JSON.stringify(json(doc), null, 2) + "\n"
  const file = `${doc.data.id}.md`
  const jsonFile = `${doc.data.id}.json`
  writeFileSync(join(outDir, file), text)
  writeFileSync(join(outDir, jsonFile), data)
  const { id, type, title } = doc.data
  const entry = { file, order, id, type, section: doc.section, title, source: `corpus/${doc.path}`, sha256: sha(text), chars: text.length, json: jsonFile, jsonSha256: sha(data) }
  // Neo shows a post as a short card, so it needs the date without the text: the day it went public, or the
  // day it was written until then
  if (type === "post") entry.created = doc.data.public_on ?? doc.data.created
  return { entry, text, published: doc.data.published }
})

// Where a link between documents leads. The documents link each other by file ("../engagement/pricing.md"), which
// means nothing to a reader of one exported file. Neo is such a reader, so its bundle lists every document that has
// a page on the site, by corpus path, with what names that page: its id and its folder. That covers documents Neo
// doesn't carry, such as the templates, so it can still link them
const hasPage = (d) => ["adopted", "draft"].includes(d.data.status) && !waiting(d) && (d.data.consumers.includes("knowledge") || d.data.consumers.includes("blog")) && d.data.listed !== false
const pages = Object.fromEntries(load().filter(hasPage).map((d) => [`corpus/${d.path}`, { id: d.data.id, section: d.section }]))

const manifest = {
  target,
  ...(target === "chat" ? { pages } : {}),
  groups: Object.fromEntries(Object.entries(GROUPS).map(([k, [label, description]]) => [k, { label, description }])),
  shelves: Object.fromEntries(Object.entries(SHELVES).map(([k, s]) => [k, { ...s, docs: s.docs.filter((id) => files.some((f) => f.entry.id === id)) }]).filter(([, s]) => s.docs.length)),
  digest: "sha256:" + sha(files.map((f) => f.entry.sha256).join("\n")),
  chars: files.reduce((n, f) => n + f.entry.chars, 0),
  files: files.map((f) => f.entry),
}
writeFileSync(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n")
const bundle = { ...manifest, files: files.map(({ entry, text, published }) => ({ ...entry, ...(published ? { published } : {}), text })) }
writeFileSync(join(outDir, "bundle.json"), JSON.stringify(bundle, null, 2) + "\n")
console.log(`Exported ${files.length} document(s), ${manifest.chars} characters, to ${relative(root, outDir)}.`)
