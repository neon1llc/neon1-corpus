#!/usr/bin/env node

// tools/lint.mjs - Checks every corpus document's front matter, links and the public-safety rules.
// Usage: node tools/lint.mjs
//
// The repo is public, so anything that looks private fails the run instead of waiting for a reviewer to spot it.

import { createHash } from "node:crypto"
import { readFileSync, existsSync } from "node:fs"
import { join, dirname, resolve } from "node:path"
import { root, load, SECTIONS, shelfProblems } from "./corpus.mjs"
import { sections, safeHref, slug, inline } from "./markdown.mjs"
import { checkText, checkRequired } from "./facts.mjs"
import { shape } from "./shape.mjs"



const schema = JSON.parse(readFileSync(join(root, "schema/doc.schema.json"), "utf8"))
const P = schema.properties
const TYPES = schema["x-types"]

// Patterns that should never appear in a public document
const PRIVATE = [
  [/\b\d{2}-\d{7}\b/, "looks like an EIN"],
  [/\b\d{3}-\d{2}-\d{4}\b/, "looks like a Social Security number"],
  [/\b\d{9,17}\b/, "long number that could be an account or routing number"],
  [/AKIA[0-9A-Z]{16}/, "looks like an AWS access key"],
  [/\b\d{12}\b/, "looks like an AWS account ID"],
  [/[A-Za-z0-9._%+-]+@(?!neon1\.tech\b)[A-Za-z0-9.-]+\.[a-z]{2,}/, "email address outside neon1.tech"],
]

// Whose voice a page speaks in: the owner's name and first person belong on About. Everywhere else it's neon1.
// The reader's own words stay: headings of an faq, questions, quotes, titles, button names, and a statement they sign
const FIRST_PERSON_PAGES = new Set(["company/about.md"])
const READER_WORDS = /^\s*#+ .*\?\s*$|"[^"]*"|\*[^*]+\*|[Rr]emember me\b|`[^`]*`|\]\([^)]*\)/g
const READER_SIGNS = /^I (confirm|agree|authorize)\b/
const OWNER_NAME = /\bPradeep\b|\bTathineni\b/i
const FIRST_PERSON = /\bI\b(?!\/)|\bI['’](m|ve|ll|d)\b|\b([Mm]e|[Mm]y|[Mm]yself|[Mm]ine)\b/

// "We" means neon1 and the client together. A standard says how neon1 works alone, so there it's always a slip
const TOGETHER = /\b([Ww]e|[Oo]urs?)\b/

// What an origin may not name: private folders and files, or a private guide (name the source in words instead)
const ORIGIN_PRIVATE = [
  [/(^|[\s"'(])(Documents|Organization|Planning|Research|Core)\/|~\/|\/Users\//, "names a private folder"],
  [/\bCore \d{2}\b/, "names a private handbook chapter by number"],
  [/\bprivate (writing|development) guide\b/, "names a private guide"],
]

// Numbers that look private but are public record: New York Department of State file numbers on the state
// registration page, shown on the state's own public inquiry site
const PUBLIC_NUMBERS = new Set(["250724003758", "260702004758"])
const withoutPublic = (text) => text.replace(/\b\d{9,17}\b/g, (n) => (PUBLIC_NUMBERS.has(n) ? "" : n))

const errors = []
// Placeholders waiting on a confirmed fact: reported on every run, but not a failure, so other work can ship
const warnings = []
const ids = new Map()
// key and order must be unique within a type, since consumers use them for anchors and positions
const seen = new Map()
const docs = load()

// The #anchor a page gives each of a file's headings
const anchorCache = new Map()
function anchors(file) {
  if (!anchorCache.has(file)) {
    const heads = readFileSync(file, "utf8").matchAll(/^#{2,6} +(.*?)\s*$/gm)
    anchorCache.set(file, new Set([...heads].map(([, h]) => slug(inline(h)))))
  }
  return anchorCache.get(file)
}

// Per-document checks: front matter, type rules, ids, links, safety patterns and business facts
for (const doc of docs) {
  const err = (m) => errors.push(`corpus/${doc.path}: ${m}`)
  const d = doc.data

  // Front matter against the schema
  if (!d) {
    err("missing front matter")
    continue
  }
  for (const key of schema.required) if (d[key] === undefined || d[key] === "") err(`missing ${key}`)
  for (const key of Object.keys(d)) if (!P[key]) err(`unknown key ${key}`)
  if (d.id && !new RegExp(P.id.pattern).test(d.id)) err(`id "${d.id}" should be lowercase words joined by hyphens`)
  if (d.type && !P.type.enum.includes(d.type)) err(`type "${d.type}" isn't one of ${P.type.enum.join(", ")}`)
  if (d.status && !P.status.enum.includes(d.status)) err(`status "${d.status}" isn't one of ${P.status.enum.join(", ")}`)
  // A case study's kind is one of four, so a card can never be mistaken for another kind of work
  if (d.kind !== undefined && !P.kind.enum.includes(d.kind)) err(`kind "${d.kind}" isn't one of ${P.kind.enum.join(", ")}`)
  if (d.updated && !new RegExp(P.updated.pattern).test(d.updated)) err("updated should be YYYY-MM-DD")
  if (d.created && d.updated && d.created > d.updated) err("created is after updated")
  if ((d.public_on || d.covers || d.about_on || d.about) && d.type !== "post") err("public_on, covers, about_on, and about are only for a post")
  // neon1 speaks for what it owns, such as policies, agreements, services, and products. Only these carry a person's views
  if (d.byline && !["post", "guide", "comparison", "case-study"].includes(d.type)) err("byline is only for a post, guide, comparison, or case study")
  if (d.public_on && d.created && d.public_on < d.created) err("public_on is before created")
  // A "Last updated" line in the text must say the same day as updated
  const stated = doc.body.match(/Last updated (\w+) (\d{1,2}), (\d{4})/)
  if (stated && d.updated) {
    const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].indexOf(stated[1]) + 1
    const iso = `${stated[3]}-${String(month).padStart(2, "0")}-${stated[2].padStart(2, "0")}`
    if (iso !== d.updated) err(`the text says Last updated ${iso}, but updated is ${d.updated}`)
  }
  if (d.pdf !== undefined && typeof d.pdf !== "boolean") err("pdf should be true or false")
  for (const c of Array.isArray(d.consumers) ? d.consumers : [d.consumers])
    if (!P.consumers.items.enum.includes(c)) err(`unknown consumer ${c}`)
  for (const [key, rule] of Object.entries(P)) {
    if (d[key] === undefined) continue
    if (rule.type === "integer" && !Number.isInteger(d[key])) err(`${key} should be a whole number`)
    if (rule.type === "string" && typeof d[key] !== "string") err(`${key} should be text`)
    if (rule.type === "boolean" && typeof d[key] !== "boolean") err(`${key} should be true or false`)
    if (rule.type === "array" && !Array.isArray(d[key])) err(`${key} should be a [list]`)
    if (rule.type === "array" && rule.items?.pattern && Array.isArray(d[key]))
      for (const item of d[key]) if (!new RegExp(rule.items.pattern).test(item)) err(`${key} item "${item}" doesn't match ${rule.items.pattern}`)
    if (rule.minimum !== undefined && d[key] < rule.minimum) err(`${key} should be at least ${rule.minimum}`)
    if (rule.pattern && typeof d[key] === "string" && !new RegExp(rule.pattern).test(d[key]) && !["id", "updated"].includes(key)) err(`${key} "${d[key]}" doesn't match ${rule.pattern}`)
  }

  // Reading notes name a section of their own document, or "top"
  if (Array.isArray(d.section_notes)) {
    const heads = new Set(doc.body.split("\n").filter((l) => /^## /.test(l)).map((l) => l.slice(3).trim()))
    for (const n of d.section_notes) { const h = String(n).split(" | ")[0]; if (h !== "top" && !heads.has(h)) err(`section_notes names "${h}", which isn't an H2`) }
  }
  // A form printed on its own carries its own edition, so its words can't change under the same one
  const form = [d.form_section, d.form_edition, d.form_updated, d.form_words]
  if (form.some((x) => x !== undefined)) {
    const text = doc.body.split(/^(?=## )/m).find((part) => part.startsWith(`## ${d.form_section}\n`))
    if (form.some((x) => x === undefined)) err("form_section, form_edition, form_updated, and form_words go together")
    else if (!text) err(`form_section names "${d.form_section}", which isn't an H2`)
    else {
      const words = createHash("sha256").update(text.replace(/\s+/g, " ").trim()).digest("hex").slice(0, 12)
      if (words !== d.form_words) err(`the words under "${d.form_section}" changed since form_edition ${d.form_edition}: raise form_edition, set form_updated to today, and set form_words to "${words}"`)
    }
  }
  // The Summary box: one to three sentences, 60 words at most, and any #anchor must name one of its own sections
  if (d.short !== undefined && Array.isArray(d.short)) {
    if (!d.short.length || d.short.length > 3) err("short holds one to three sentences")
    if (d.short.some((s) => typeof s !== "string" || !s.trim())) err("short has an empty item")
    const words = d.short.join(" ").replace(/\]\([^)]*\)/g, "]").split(/\s+/).filter(Boolean).length
    if (words > 60) err(`short is ${words} words, over 60`)
    const keys = new Set(sections(doc.body).filter((s) => s.heading).map((s) => s.key))
    for (const [, hash] of d.short.join(" ").matchAll(/\]\(#([^)\s]+)\)/g)) if (!keys.has(hash)) err(`short links to #${hash}, which isn't a section`)
  }

  // The home page's questions: an faq's own H2s, each answered in a first paragraph short enough to stand alone
  if (Array.isArray(d.home)) {
    if (d.type !== "faq") err("home is only for an faq")
    if (d.home.length > P.home.maxItems) err(`home lists ${d.home.length} questions, over ${P.home.maxItems}`)
    const found = sections(doc.body).filter((s) => s.heading)
    for (const q of d.home) {
      const s = found.find((x) => x.heading === q)
      if (!s) { err(`home names "${q}", which isn't a question here`); continue }
      const first = (s.html.match(/<p>([\s\S]*?)<\/p>/) ?? [, ""])[1].replace(/<[^>]+>/g, "")
      const words = first.split(/\s+/).filter(Boolean).length
      if (words > 45) err(`"${q}" opens with ${words} words; the home page shows that paragraph, so keep it to 45`)
    }
  }

  // One post to a day, so the blog never shows two at once
  for (const field of ["key", "order", "about_on"]) {
    if (d[field] === undefined) continue
    const tag = `${d.type}:${field}:${d[field]}`
    if (seen.has(tag)) err(`${field} ${d[field]} is also used by ${seen.get(tag)}`)
    seen.set(tag, doc.path)
  }

  // Rules for this type: extra required keys, and the H2 sections it must have, in order
  const rules = TYPES[d.type] ?? {}
  for (const key of rules.required ?? []) if (d[key] === undefined || d[key] === "") err(`a ${d.type} needs ${key}`)
  for (const [key, v] of Object.entries(d)) if (v === "TBD") warnings.push(`corpus/${doc.path}: ${key} is TBD; confirm it before release`)
  if (rules.sections) {
    const found = sections(doc.body).filter((s) => s.heading).map((s) => s.heading)
    if (found.join("|") !== rules.sections.join("|")) err(`a ${d.type} needs the sections ${rules.sections.join(", ")} in that order, found ${found.join(", ") || "none"}`)
  }
  if (rules.last_section) {
    const found = sections(doc.body).filter((s) => s.heading).map((s) => s.heading)
    if (found.at(-1) !== rules.last_section) err(`a ${d.type} ends with a ${rules.last_section} section`)
  }
  if (!SECTIONS.includes(doc.section)) err(`section ${doc.section} isn't one of ${SECTIONS.join(", ")}`)

  // Ids are unique because they become file names in every bundle
  if (ids.has(d.id)) err(`id ${d.id} is also used by ${ids.get(d.id)}`)
  ids.set(d.id, doc.path)

  // Relative links must land on a real file
  for (const [, href] of doc.body.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (!safeHref(href)) { err(`unsafe link scheme ${href}`); continue }
    if (/^[a-z]+:/i.test(href)) continue
    const [path, hash] = href.split("#")
    const target = path ? resolve(dirname(doc.file), path) : doc.file
    if (!existsSync(target)) err(`broken link ${href}`)
    else if (hash && target.endsWith(".md") && !anchors(target).has(hash)) err(`broken anchor ${href}`)
  }

  // Public-safety patterns, checked line by line so the message points somewhere useful
  // Phone links are published on purpose, so they're left out of the number checks
  doc.body.split("\n").forEach((line, i) => {
    const text = line.replace(/\(tel:\+?\d+[^)]*\)/g, "")
    for (const [re, why] of PRIVATE) if (re.test(withoutPublic(text))) err(`line ${i + 1}: ${why}`)
  })

  // Voice: front matter the reader sees, then the body. A page under a byline says "I" in its text, never in
  // its title or summary, which the blog's index shows without the byline
  if (!FIRST_PERSON_PAGES.has(doc.path)) {
    const shown = [d.title, d.summary, ...[d.short, d.section_notes, d.home].flat()].filter((x) => typeof x === "string").map((x) => ["front matter", x])
    for (const [where, line] of [...shown, ...(d.byline ? [] : doc.body.split("\n").map((l, i) => [`line ${i + 1}`, l]))]) {
      if (OWNER_NAME.test(line)) err(`${where}: names the owner; say neon1 (his name is only on About)`)
      // A quoted line in a post is a message for the reader to copy, so "I" is the reader
      if (d.type === "post" && /^> /.test(line)) continue
      if (READER_SIGNS.test(line) || (d.type === "faq" && /^#+ /.test(line)) || (where === "front matter" && line.endsWith("?"))) continue
      if (d.type === "standard" && TOGETHER.test(line.replace(READER_WORDS, ""))) err(`${where}: says "we" for neon1; say neon1`)
      if (FIRST_PERSON.test(line.replace(READER_WORDS, ""))) err(`${where}: speaks in the first person; say neon1 ("I" is only on About)`)
    }
  }

  // The business facts every page states the same way (tools/facts.mjs)
  for (const p of checkText(doc.body)) err(p)

  // origin is published in the raw repository too, so it names sources in words, never a private folder or file
  if (typeof d.origin === "string") for (const [re, why] of ORIGIN_PRIVATE) if (re.test(d.origin)) err(`origin ${why}`)
}

// References between documents, checked once every id is known
for (const doc of docs) {
  const d = doc.data ?? {}
  const err = (m) => errors.push(`corpus/${doc.path}: ${m}`)
  for (const id of d.related ?? []) if (!ids.has(id)) err(`related id ${id} isn't a document`)
  if (d.example_of) {
    const blank = docs.find((x) => x.data?.id === d.example_of)
    if (!blank) err(`example_of ${d.example_of} isn't a document`)
    else if (!["template", "form"].includes(blank.data.type)) err(`example_of ${d.example_of} is a ${blank.data.type}, not a template or form`)
  }
}

// Every Knowledge Center document sits on one shelf, and no shelf holds only one
errors.push(...shelfProblems(docs.filter((d) => d.data)))

// Documents that must state a business fact in so many words
errors.push(...checkRequired(docs))

if (warnings.length) console.warn(`${warnings.join("\n")}\n${warnings.length} TBD placeholder(s); exports leave them out, and show a case study's missing role or year as not yet confirmed.\n`)
if (errors.length) {
  console.error(errors.join("\n"))
  console.error(`\n${errors.length} problem(s) in ${docs.length} document(s).`)
  process.exit(1)
}
// Scannability notes never fail the run
const hard = docs.flatMap((doc) => shape(doc).map((note) => `corpus/${doc.path}: ${note}`))
if (hard.length) console.warn(`${hard.join("\n")}\n${hard.length} readability note(s), not failures.\n`)

console.log(`${docs.length} document(s) look good.`)
