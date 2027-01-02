#!/usr/bin/env node

// tools/sources.mjs - Says when the files behind a page about how neon1 is built have changed since the page was
// last checked against them. It only warns: a check always exits 0, so it never holds up a push or a release.
// Usage: node tools/sources.mjs                  (warn about pages whose files changed)
//        node tools/sources.mjs accept <page>    (the page has been checked: record its files as they are now)
//
// sources.json lists each page's files as repository/path, with git's id for each as last checked. Git gives a
// folder one id too, so a listed folder covers everything in it. Files are read from main, which is what's live.
// Only public repositories belong in the list.

import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { root } from "./corpus.mjs"

const LIST = join(root, "tools/sources.json")
const split = (source) => [source.slice(0, source.indexOf("/")), source.slice(source.indexOf("/") + 1)]


/** Pages whose files differ from the ids on record; current maps each source to its id now */
export function changed(list, current) {
  return Object.entries(list).flatMap(([page, sources]) => {
    const files = Object.keys(sources).filter((source) => current.get(source) !== sources[source])
    return files.length ? [{ page, files }] : []
  })
}


/** Every path on a repository's main branch with its id, in one request */
export async function tree(repo) {
  const headers = { "user-agent": "neon1-corpus", ...(process.env.GITHUB_TOKEN && { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) }
  const answer = await fetch(`https://api.github.com/repos/neon1llc/${repo}/git/trees/main?recursive=1`, { headers, signal: AbortSignal.timeout(10_000) })
  if (!answer.ok) throw new Error(`${repo} answered ${answer.status}`)
  const body = await answer.json()
  if (body.truncated) throw new Error(`${repo} is too large to read at once`)
  if (!Array.isArray(body.tree) || body.tree.some((entry) => !entry || typeof entry.path !== "string" || typeof entry.sha !== "string")) {
    throw new Error(`${repo} returned an invalid tree`)
  }
  return body.tree.map(({ path, sha }) => [`${repo}/${path}`, sha])
}


async function main([command, page]) {
  const list = JSON.parse(readFileSync(LIST, "utf8"))
  if (command && (command !== "accept" || !list[page])) throw new Error(`usage: sources.mjs [accept <page>], where a page is one of ${Object.keys(list).join(", ")}`)

  const wanted = command ? { [page]: list[page] } : list
  const repos = [...new Set(Object.values(wanted).flatMap((sources) => Object.keys(sources).map((source) => split(source)[0])))]
  const current = new Map((await Promise.all(repos.map(tree))).flat())

  if (command) {
    for (const source of Object.keys(list[page])) {
      if (!current.has(source)) throw new Error(`${source} isn't on main; correct tools/sources.json`)
      list[page][source] = current.get(source)
    }
    writeFileSync(LIST, `${JSON.stringify(list, null, 2)}\n`)
    return console.log(`${page}: recorded`)
  }

  const flag = process.env.GITHUB_ACTIONS ? "::warning title=Check this page::" : ""
  const stale = changed(list, current)
  for (const { page, files } of stale) console.log(`${flag}${page}: ${files.join(", ")} changed since it was last checked`)
  for (const page of Object.keys(list)) if (!existsSync(join(root, page))) console.log(`${flag}${page} is listed in tools/sources.json but doesn't exist`)
  if (!stale.length) console.log(`${Object.keys(list).length} pages checked: nothing behind them has changed`)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // A check that can't be made says so and passes; a page that couldn't be recorded fails
  await main(process.argv.slice(2)).catch((error) => {
    console.log(`Pages not checked: ${error.message}`)
    if (process.argv[2]) process.exitCode = 1
  })
}
