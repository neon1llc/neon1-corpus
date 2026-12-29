#!/usr/bin/env node

// tools/drift.mjs - Flags hand-maintained consumer sentences that copy the current corpus.
// Usage: node tools/drift.mjs --root <dir with sibling consumer checkouts>

import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs"
import { tmpdir } from "node:os"
import { basename, dirname, extname, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { spawnSync } from "node:child_process"

const TOOL_DIR = dirname(fileURLToPath(import.meta.url))
const CONFIG_PATH = join(TOOL_DIR, "drift.allow.json")
const WORDS = /[\p{L}\p{N}]+/gu
const SENTENCE = /[^.!?]+(?:[.!?]+|$)/g
const GENERATED_BLOCK = /<!--\s*corpus:[^>]+-->[\s\S]*?<!--\s*\/corpus:[^>]+-->/gi

// Normalize punctuation and case before forming the detector's four-word shingles.
export function words(text) {
  return text.toLocaleLowerCase("en").match(WORDS) ?? []
}

// Common corpus-wide phrases contribute no evidence that a surface copied a particular sentence.
function shingles(text) {
  const tokens = words(text)
  const result = new Set()
  for (let i = 0; i + 4 <= tokens.length; i += 1) result.add(tokens.slice(i, i + 4).join(" "))
  return result
}

// Remove generated blocks, comments, and markup while retaining text from accessible labels.
function clean(source, file = "") {
  let text = source.replace(/\r\n?/g, "\n")
  if (basename(file) === "index.html") text = text.replace(GENERATED_BLOCK, (block) => "\n".repeat((block.match(/\n/g) ?? []).length))
  text = text.replace(/^---\n[\s\S]*?\n---\s*\n/, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/\[([^\]]+)\]\((?:[^()]|\([^)]*\))*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/^\s*\/\/.*$/gm, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]*>/g, (tag) => [...tag.matchAll(/\b(?:aria-label|alt|title|placeholder)=["']([^"']+)["']/gi)].map((m) => m[1]).join(" "))
    .replace(/&(?:nbsp|amp|quot|#x27|#39);/gi, " ")
  return text
}

// Keep source locations so findings can be fixed without searching the whole consumer.
export function sentences(source, label, file = "") {
  return clean(source, file).split("\n").flatMap((line, index) =>
    (line.match(SENTENCE) ?? []).map((text) => ({ label, file, line: index + 1, text: text.trim() }))
      .filter((sentence) => words(sentence.text).length >= 8),
  )
}

// Read configured files and directories without following symlinks into other checkouts.
function consumerFiles(repoRoot, entry) {
  const files = new Set()
  // A listed file that no longer exists is skipped, since each consumer moves its files on its own
  const add = (path) => {
    const absolute = resolve(repoRoot, path)
    if (!absolute.startsWith(`${resolve(repoRoot)}/`)) throw new Error(`consumer path escapes repository: ${path}`)
    try { if (statSync(absolute).isFile()) files.add(absolute) } catch {}
  }
  for (const path of entry.files ?? []) add(path)
  const skip = new Set((entry.skipFiles ?? []).map((path) => resolve(repoRoot, path)))
  for (const directory of entry.directories ?? []) {
    const root = resolve(repoRoot, directory.path)
    const extensions = new Set(directory.extensions ?? [])
    const visit = (path) => {
      let names
      try { names = readdirSync(path, { withFileTypes: true }) } catch { return }
      for (const item of names) {
        const child = join(path, item.name)
        if (item.isDirectory() && !item.isSymbolicLink()) visit(child)
        else if (item.isFile() && extensions.has(extname(item.name)) && !skip.has(child)) files.add(child)
      }
    }
    visit(root)
  }
  return [...files].sort()
}

// Match surface sentences to informative corpus shingles and consume one allow entry per accepted copy.
export function compare(corpus, surfaces, config) {
  const corpusItems = corpus.map((item) => ({ ...item, shingles: shingles(item.text) }))
  const shingleDocs = new Map()
  for (const item of corpusItems) for (const shingle of item.shingles) {
    if (!shingleDocs.has(shingle)) shingleDocs.set(shingle, new Set())
    shingleDocs.get(shingle).add(item.file)
  }
  const commonLimit = Math.max(3, Math.ceil(new Set(corpusItems.map((item) => item.file)).size * 0.04))
  const allowed = new Map()
  for (const item of config.allow ?? []) {
    const key = allowKey(item.repo, item.path, item.sentence)
    allowed.set(key, (allowed.get(key) ?? 0) + 1)
  }
  const findings = []
  for (const surface of surfaces) {
    const tokens = words(surface.text)
    const own = shingles(surface.text)
    const informative = new Set([...own].filter((shingle) => (shingleDocs.get(shingle)?.size ?? 0) <= commonLimit))
    if (informative.size < 3) continue
    let best = null
    for (const source of corpusItems) {
      let shared = 0
      for (const shingle of informative) if (source.shingles.has(shingle) && (shingleDocs.get(shingle)?.size ?? 0) <= commonLimit) shared += 1
      const coverage = shared / informative.size
      if (shared >= 3 && coverage >= (config.minimumCoverage ?? 0.6) && (!best || coverage > best.coverage)) best = { source, shared, coverage }
    }
    if (!best) continue
    const repo = surface.repo
    const relPath = surface.relativePath
    const finding = {
      repo,
      path: relPath,
      line: surface.line,
      sentence: surface.text,
      corpusFile: best.source.file,
      corpusLine: best.source.line,
      corpusSentence: best.source.text,
      wordCount: tokens.length,
      sharedShingles: best.shared,
      surfaceShingleCoverage: Number(best.coverage.toFixed(3)),
    }
    const key = allowKey(repo, relPath, surface.text)
    const count = allowed.get(key) ?? 0
    if (count > 0) {
      allowed.set(key, count - 1)
      finding.allowed = true
    } else finding.allowed = false
    findings.push(finding)
  }
  return findings
}

// An allow entry applies to a sentence at one consumer path, and duplicate entries permit duplicate occurrences.
function allowKey(repo, path, sentence) {
  return `${repo}\n${path}\n${words(sentence).join(" ")}`
}

// Collect consumer sentences and report absent checkouts without stopping corpus-only CI.
export function readSurfaces(root, config) {
  const surfaces = []
  const warnings = []
  for (const [repo, entry] of Object.entries(config.consumers ?? {})) {
    const repoRoot = resolve(root, entry.directory ?? repo)
    try {
      if (!statSync(repoRoot).isDirectory()) throw new Error("not a directory")
    } catch {
      warnings.push(`drift: skipped missing consumer repo ${repo} (${relative(root, repoRoot)})`)
      continue
    }
    for (const file of consumerFiles(repoRoot, entry)) {
      const relPath = relative(repoRoot, file).split("\\").join("/")
      surfaces.push(...sentences(readFileSync(file, "utf8"), repo, relPath).map((surface) => ({ ...surface, repo, relativePath: relPath })))
    }
  }
  return { surfaces, warnings }
}

// Export adopted AI-facing corpus documents in a temporary directory for the same baseline consumers use.
function exportCorpus() {
  const output = mkdtempSync(join(tmpdir(), "neon1-drift-"))
  const result = spawnSync(process.execPath, [join(TOOL_DIR, "export.mjs"), "--target", "ai", "--out", output], { encoding: "utf8" })
  if (result.status !== 0) {
    rmSync(output, { recursive: true, force: true })
    throw new Error((result.stderr || result.stdout || "corpus export failed").trim())
  }
  const exportDir = join(output, "ai")
  const corpus = readdirSync(exportDir).filter((name) => name.endsWith(".md") && name !== "bundle.md")
    .flatMap((name) => sentences(readFileSync(join(exportDir, name), "utf8"), "corpus", name))
  return { output, corpus }
}

// Print the findings as JSON so CI and a human can inspect the source sentence and match evidence.
function report(findings, warnings) {
  const unexpected = findings.filter((item) => !item.allowed)
  for (const warning of warnings) console.warn(warning)
  console.log(JSON.stringify({
    method: "normalized four-word shingles; common corpus shingles ignored; candidate requires at least 3 informative shingles and 60% surface coverage",
    findings: findings.length,
    allowed: findings.length - unexpected.length,
    unexpected: unexpected.length,
    hits: findings,
  }, null, 2))
  return unexpected.length ? 1 : 0
}

// Parse the required root option and run the current export against configured sibling checkouts.
function main(args) {
  const index = args.indexOf("--root")
  if (index < 0 || !args[index + 1]) {
    console.error("Usage: node tools/drift.mjs --root <dir with sibling consumer checkouts>")
    return 2
  }
  const root = resolve(args[index + 1])
  const config = JSON.parse(readFileSync(CONFIG_PATH, "utf8"))
  const { output, corpus } = exportCorpus()
  try {
    const { surfaces, warnings } = readSurfaces(root, config)
    return report(compare(corpus, surfaces, config), warnings)
  } finally {
    rmSync(output, { recursive: true, force: true })
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2))
