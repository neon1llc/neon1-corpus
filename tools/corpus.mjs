// tools/corpus.mjs - Finds every corpus document and reads it, shared by lint and export.

import { readFileSync, readdirSync, statSync } from "node:fs"
import { join, dirname, relative } from "node:path"
import { fileURLToPath } from "node:url"
import { parse } from "./front-matter.mjs"


export const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const corpusDir = join(root, "corpus")

// Export order, so bundles read like the site: who, what, how, proof, products, then the paperwork and fine print.
// A folder sets a document's address (/knowledge/<folder>/<name>/), never which shelf it sits on, so a document
// can change shelves and keep its address
export const SECTIONS = ["company", "engagement", "standards", "guides", "faq", "case-studies", "products", "landscape", "templates", "forms", "examples", "policies", "neo", "1neon", "blog"]

// Shelves fall into two groups in the Knowledge Center: resources a reader can use, and what neon1 is
export const GROUPS = {
  resources: ["For you", "Guides to follow yourself, and documents to copy."],
  about: ["About neon1", "What neon1 does, how to hire it, what it has made, and its policies."],
}

// The Knowledge Center's shelves, by what a reader came to do. docs names every document by id, in the order its cards
// show. tools/lint.mjs fails when a Knowledge Center document is on no shelf, or on two, or when a shelf holds only one
export const SHELVES = {
  security: {
    group: "resources", label: "Security and accounts",
    description: "Protect accounts, money, and files, and know what to do when something goes wrong.",
    docs: ["guides-security-baseline", "guides-first-hour", "guides-payment-fraud", "guides-backups-you-can-trust", "guides-own-your-accounts", "guides-joiners-and-leavers", "guides-email-authentication", "guides-password-manager-for-family"],
  },
  technology: {
    group: "resources", label: "Technology choices",
    description: "What to check before you buy, hire, or sign, and how to run AI and cloud tools without surprises.",
    docs: ["guides-before-you-buy", "landscape-where-else-to-get-help", "guides-changing-it-providers", "guides-do-you-need-a-baa", "guides-ai-at-work", "guides-cloud-bills"],
  },
  templates: {
    group: "resources", label: "Templates and forms",
    description: "Blank documents to fill in here, copy, or print. Some come with a filled-out example.",
    docs: [
      "templates-proposal", "templates-decision-review", "templates-care-plan", "templates-business-associate-agreement", "templates-baa-request",
      "forms-intake", "forms-discovery", "forms-change-request", "forms-release-and-handover", "forms-service-and-recovery-profile", "forms-incident-and-restore", "forms-publication-permission",
      "examples-proposal", "examples-proposal-options", "examples-baa-request", "examples-intake", "examples-release-and-handover",
    ],
  },
  services: {
    group: "about", label: "Services",
    description: "What neon1 does, when each service is worth it, and what you get.",
    docs: ["services", "guides-use-case-custom-software", "guides-use-case-workflows", "guides-use-case-cloud", "guides-use-case-modernization", "guides-use-case-networks", "guides-use-case-security-readiness", "guides-use-case-tech-support", "company-capabilities"],
  },
  engagement: {
    group: "about", label: "Hiring neon1",
    description: "How a project starts and runs, what it costs, and the agreement.",
    docs: ["faq-working-with-neon1", "company-process", "ways-to-engage", "company-pricing", "company-contact", "policy-service-agreement"],
  },
  "case-studies": {
    group: "about", label: "Case studies",
    description: "Client work first, then other work. Each is labeled by kind and says whose work it was.",
    docs: ["case-answers-in-seconds", "case-intake-out-of-the-inbox", "case-one-view-of-the-shop", "case-two-offices-off-local-servers", "case-security-for-non-security-people", "case-cameras-to-grandmas-email", "case-free-work-before-neon1", "case-neon1-runs-itself", "case-neon1-client-portal", "case-neon1-sign-in", "case-neon1-visit-monitoring", "case-neon1-recovery"],
  },
  products: {
    group: "about", label: "Products and help",
    description: "The client portal, bright (learning and tutoring), an open-source tool, a security guide, and help using them.",
    docs: ["product-1neon", "product-1neon-why", "faq-1neon-help", "guides-free-accounts", "product-bright", "product-bright-why", "faq-bright-help", "product-aws-clip", "product-ready-secure-go"],
  },
  company: {
    group: "about", label: "The practice",
    description: "Who is behind neon1, what it gives away and why, how its systems are built, how it checks AI, and the state record.",
    docs: ["company-about", "company-history", "company-gives-away", "company-architecture", "standards-ai-quality", "company-registration"],
  },
  policies: {
    group: "about", label: "Privacy and policies",
    description: "Privacy, monitoring, cookies, terms, AI use, accessibility, and security reporting.",
    docs: ["policy-privacy", "policy-privacy-1neon", "policy-privacy-bright", "company-monitoring", "policy-cookies", "policy-terms", "policy-ai-use", "policy-accessibility", "policy-security"],
  },
}

// What is wrong with the shelves, one sentence each: a Knowledge Center document on no shelf or on two, a shelf naming
// a document that isn't there, or a shelf of one. An example shows on its blank form, so it doesn't count toward a shelf
export function shelfProblems(docs, shelves = SHELVES) {
  const shown = new Map(docs.filter((d) => d.data.status !== "retired" && d.data.consumers?.includes("knowledge")).map((d) => [d.data.id, d]))
  const problems = [], on = new Map()
  for (const [key, shelf] of Object.entries(shelves)) {
    for (const id of shelf.docs) {
      if (on.has(id)) problems.push(`${id} is on two shelves, ${on.get(id)} and ${key}`)
      else on.set(id, key)
      if (!shown.has(id)) problems.push(`shelf ${key} names ${id}, which isn't a Knowledge Center document`)
    }
    const cards = shelf.docs.filter((id) => shown.has(id) && shown.get(id).data.type !== "example").length
    if (cards < 2) problems.push(`shelf ${key} shows ${cards} document(s); put them on a shelf with others`)
  }
  for (const id of shown.keys()) if (!on.has(id)) problems.push(`${id} is on no shelf; add it to SHELVES in tools/corpus.mjs`)
  return problems
}


// Every Markdown file under dir
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : []
  })


// All documents with their front matter, body and corpus-relative path, in export order
export function load() {
  return walk(corpusDir)
    .map((file) => {
      const { data, body } = parse(readFileSync(file, "utf8"))
      const path = relative(corpusDir, file)
      return { file, path, section: path.split("/")[0], data, body }
    })
    // Within a shelf, documents with an order come first, in that order, then the rest by path
    .sort((a, b) => SECTIONS.indexOf(a.section) - SECTIONS.indexOf(b.section) || (a.data?.order ?? 1e9) - (b.data?.order ?? 1e9) || a.path.localeCompare(b.path))
}
