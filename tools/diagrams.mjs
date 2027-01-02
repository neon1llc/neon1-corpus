#!/usr/bin/env node

// tools/diagrams.mjs - Draws every ```mermaid fence in the corpus into diagrams/<key>.svg, or checks they're drawn.
// Usage: node tools/diagrams.mjs draw     (needs Playwright and Mermaid; see below)
//        node tools/diagrams.mjs check    (no dependencies: every diagram has a drawing and alt text, no strays)
//
// The drawings are committed, so exporting and every consumer stay dependency-free; only drawing needs a
// browser. Drawing uses Playwright's Chromium and Mermaid's browser build, found at MERMAID_JS or in
// tools/.diagram-deps (npm i --prefix tools/.diagram-deps mermaid@11 playwright). A key is the source's hash
// (markdown.mjs diagramKey), so an edited diagram gets a new drawing and the old one is removed.

import { readFileSync, writeFileSync, readdirSync, mkdirSync, unlinkSync, existsSync, realpathSync } from "node:fs"
import { join } from "node:path"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import { root, load } from "./corpus.mjs"
import { diagramKey, diagramAlt } from "./markdown.mjs"


const diagramsDir = join(root, "diagrams")

// Labels stay readable where a drawing is shown smallest. 12px is the design system's smallest type step
// (--fs-xs). neon1.tech scales a drawing down to its column, which is narrowest, 706px, at a 1024px-wide
// screen; on a phone it scrolls sideways and is never narrower than that
const MIN_LABEL_PX = 12
const NARROWEST_COLUMN_PX = 706

/** The smallest label in a drawing as it renders in the narrowest column, in CSS pixels */
function smallestLabel(svg) {
  const width = Number(svg.match(/viewBox="[^"]*?\s([\d.]+)\s[\d.]+"/)?.[1])
  const sizes = [...svg.matchAll(/<(?:text|tspan)\b[^>]*?\sfont-size="([\d.]+)px"[^>]*>(?=[^<]*[^<\s])/g)].map((m) => Number(m[1]))
  if (!width || !sizes.length) return undefined
  return Math.min(...sizes) * Math.min(1, NARROWEST_COLUMN_PX / width)
}


// --- Finding and loading diagrams ---


/** Every mermaid fence in the corpus, with where it is */
export function fences() {
  const found = []
  for (const doc of load()) {
    const lines = doc.body.replace(/\r\n?/g, "\n").split("\n")
    for (let i = 0; i < lines.length; i++) {
      if (!/^ {0,3}```mermaid\s*$/.test(lines[i])) continue
      const code = []
      for (i++; i < lines.length && !/^ {0,3}```/.test(lines[i]); i++) code.push(lines[i])
      const source = code.join("\n")
      found.push({ path: doc.path, source, key: diagramKey(source), alt: diagramAlt(source) })
    }
  }
  return found
}


/** The committed drawings by key, for markdown.mjs useDiagrams */
export function loadDiagrams() {
  if (!existsSync(diagramsDir)) return {}
  return Object.fromEntries(readdirSync(diagramsDir).filter((f) => f.endsWith(".svg"))
    .map((f) => [f.slice(0, -4), readFileSync(join(diagramsDir, f), "utf8")]))
}


// --- Drawing ---


// One look for every diagram: Arial (on every device, so labels measured here fit there), white
// ground, and AWS-like colours set per node in each diagram's classDef lines
const CONFIG = {
  startOnLoad: false,
  securityLevel: "strict",
  theme: "base",
  fontFamily: "Arial, Helvetica, sans-serif",
  themeVariables: {
    fontFamily: "Arial, Helvetica, sans-serif",
    fontSize: "15px",
    background: "#ffffff",
    primaryColor: "#eef6f0",
    primaryBorderColor: "#2f6b3f",
    primaryTextColor: "#16201a",
    lineColor: "#4a5a50",
    secondaryColor: "#f4f6f8",
    tertiaryColor: "#ffffff",
    clusterBkg: "#f8faf9",
    clusterBorder: "#9fb3a6",
    actorBkg: "#eef6f0",
    actorBorder: "#2f6b3f",
    noteBkgColor: "#fff8e6",
    noteBorderColor: "#d9b44a",
  },
  // Text drawn as SVG text, not HTML in a foreignObject, so it shows inside an <img> and opened on its own in
  // every browser. Mermaid 11 reads the top-level switch; the flowchart one is kept for older builds
  htmlLabels: false,
  flowchart: { htmlLabels: false, curve: "basis", padding: 12 },
  // Messages wrap to the space between lifelines, so a sequence stays narrow enough to read on a phone
  sequence: { useMaxWidth: false, mirrorActors: false, wrap: true, width: 96, actorMargin: 20, messageMargin: 32, noteMargin: 8, diagramMarginX: 8 },
  state: { useMaxWidth: false },
}

function mermaidPath() {
  if (process.env.MERMAID_JS) return process.env.MERMAID_JS
  const local = join(root, "tools/.diagram-deps/node_modules/mermaid/dist/mermaid.min.js")
  if (existsSync(local)) return local
  throw new Error("diagrams: set MERMAID_JS or run npm i --prefix tools/.diagram-deps mermaid@11 playwright")
}

// Playwright from the local diagram install, else from wherever Node resolves it
function playwright() {
  const require = createRequire(join(root, "tools/.diagram-deps/"))
  try { return require("playwright") } catch { return createRequire(import.meta.url)("playwright") }
}

/** In the page: Mermaid's SVG as a self-contained image. Mermaid styles its drawing with a <style> element and
 * style attributes, which a strict Content-Security-Policy refuses when the SVG is opened on its own (neon1.tech
 * sends one), leaving black shapes. So the drawing is laid out in the page, every computed style that matters is
 * written onto its element as a presentation attribute, and the <style> element and style attributes are removed.
 * It also gets real width and height from its viewBox (an <img> shows nothing for a width of 100%) and a white
 * rectangle behind it, since a background style would be refused too */
function asImage(svg) {
  const holder = document.createElement("div")
  holder.innerHTML = svg
  document.body.appendChild(holder)
  const el = holder.querySelector("svg")
  const [x, y, w, h] = el.getAttribute("viewBox").split(/[\s,]+/).map(Number)
  el.removeAttribute("style")
  el.setAttribute("width", String(Math.ceil(w)))
  el.setAttribute("height", String(Math.ceil(h)))

  const SHAPE = ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-opacity", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "opacity"]
  const TEXT = ["fill", "fill-opacity", "stroke", "stroke-width", "opacity", "font-family", "font-size", "font-weight", "font-style", "text-anchor", "dominant-baseline", "letter-spacing"]
  const keep = { "stroke-dasharray": "none", "letter-spacing": "normal", opacity: "1", "fill-opacity": "1", "stroke-opacity": "1" }
  // Computed first, written after, so writing one element's attributes can't change what another computes
  const writes = []
  for (const node of el.querySelectorAll("rect, circle, ellipse, path, line, polyline, polygon, text, tspan")) {
    const cs = getComputedStyle(node)
    const props = node.tagName === "text" || node.tagName === "tspan" ? TEXT : SHAPE
    const attrs = {}
    for (const p of props) {
      const v = cs.getPropertyValue(p)
      if (v && v !== keep[p]) attrs[p] = v
    }
    if (cs.display === "none") attrs.display = "none"
    if (cs.visibility === "hidden") attrs.visibility = "hidden"
    writes.push([node, attrs])
  }
  for (const [node, attrs] of writes) for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v)
  for (const node of el.querySelectorAll("style")) node.remove()
  for (const node of [el, ...el.querySelectorAll("[style]")]) node.removeAttribute("style")

  const ground = document.createElementNS("http://www.w3.org/2000/svg", "rect")
  for (const [k, v] of Object.entries({ x, y, width: w, height: h, fill: "#ffffff" })) ground.setAttribute(k, String(v))
  el.insertBefore(ground, el.firstChild)

  // Coordinates to one decimal place: Mermaid writes up to fifteen, which only adds bytes
  const round = (v) => v.replace(/-?\d+\.\d{2,}/g, (n) => String(Math.round(Number(n) * 10) / 10))
  for (const node of el.querySelectorAll("[d], [points], [transform]")) {
    for (const name of ["d", "points", "transform"]) if (node.hasAttribute(name)) node.setAttribute(name, round(node.getAttribute(name)))
  }
  holder.remove()
  return new XMLSerializer().serializeToString(el) + "\n"
}

async function draw() {
  const all = fences()
  mkdirSync(diagramsDir, { recursive: true })
  const browser = await playwright().chromium.launch()
  const page = await browser.newPage()
  await page.setContent("<!doctype html><html><body></body></html>")
  await page.addScriptTag({ path: mermaidPath() })
  await page.evaluate((config) => window.mermaid.initialize(config), CONFIG)
  for (const [n, { key, source, path }] of all.entries()) {
    const file = join(diagramsDir, `${key}.svg`)
    if (existsSync(file)) continue
    const svg = await page.evaluate(async ([id, src, fix]) => {
      const asImage = new Function(`return (${fix})`)()
      return asImage((await window.mermaid.render(id, src)).svg)
    }, [`d${n}`, source, asImage.toString()])
      .catch((e) => { throw new Error(`corpus/${path}: ${e.message}`) })
    writeFileSync(file, svg)
    console.log(`drew ${key} (corpus/${path})`)
  }
  await browser.close()
  // Drawings no diagram uses any more
  const keys = new Set(all.map((f) => f.key))
  for (const f of readdirSync(diagramsDir)) {
    if (f.endsWith(".svg") && !keys.has(f.slice(0, -4))) { unlinkSync(join(diagramsDir, f)); console.log(`removed ${f}`) }
  }
}


// --- Checking ---


function check() {
  const all = fences()
  const drawn = loadDiagrams()
  const errors = []
  for (const { path, key, alt } of all) {
    if (!alt) errors.push(`corpus/${path}: a mermaid diagram needs a "%% alt: ..." line describing it`)
    if (!drawn[key]) errors.push(`corpus/${path}: diagram ${key} isn't drawn; run node tools/diagrams.mjs draw`)
  }
  for (const { path, key } of all) {
    if (!drawn[key]) continue
    const px = smallestLabel(drawn[key])
    if (px === undefined) errors.push(`diagrams/${key}.svg: its label sizes can't be read`)
    // A tenth of a pixel is rounding, not a smaller label
    else if (px < MIN_LABEL_PX - 0.05) errors.push(`corpus/${path}: diagram ${key} draws labels at ${px.toFixed(1)}px in a ${NARROWEST_COLUMN_PX}px column; the least is ${MIN_LABEL_PX}px. Narrow it: split it, stack it, or shorten its labels`)
  }
  const keys = new Set(all.map((f) => f.key))
  for (const key of Object.keys(drawn)) if (!keys.has(key)) errors.push(`diagrams/${key}.svg: no diagram uses it; run node tools/diagrams.mjs draw`)
  for (const [key, svg] of Object.entries(drawn)) {
    if (/<script|on\w+=/i.test(svg)) errors.push(`diagrams/${key}.svg: holds script`)
    // Opened on its own under a strict Content-Security-Policy, styles and HTML labels don't draw
    if (/<style|\sstyle=|<foreignObject/i.test(svg)) errors.push(`diagrams/${key}.svg: uses a style element, style attribute, or HTML label; run node tools/diagrams.mjs draw`)
  }
  if (errors.length) { console.error(errors.join("\n")); process.exit(1) }
  console.log(`diagrams: ${all.length} drawn`)
}


if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const mode = process.argv[2]
  if (process.argv.length !== 3) { console.error("usage: node tools/diagrams.mjs draw|check"); process.exit(2) }
  else if (mode === "draw") await draw()
  else if (mode === "check") check()
  else { console.error("usage: node tools/diagrams.mjs draw|check"); process.exit(2) }
}
