#!/usr/bin/env node
// Refreshes src/data/repo-meta.json: for every list entry whose link is a GitHub repository,
// whether it is archived, the date of the last commit on its default branch, and its latest
// release. Writes a Markdown summary of what changed to the path given by --report.
//
// Usage: GITHUB_TOKEN=... node scripts/repo-meta.mjs [--report report.md]
// The token needs no scopes; it only raises the API rate limit for public data.
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"

const ROOT = path.resolve(import.meta.dirname, "..", "..")
const OUT = path.resolve(import.meta.dirname, "..", "src", "data", "repo-meta.json")
const BATCH = 50
const reportAt = process.argv.indexOf("--report")
const reportPath = reportAt === -1 ? undefined : process.argv[reportAt + 1]

const token = process.env.GITHUB_TOKEN
if (!token) {
  console.error("GITHUB_TOKEN is not set")
  process.exit(1)
}

/** owner/name of every entry link that points at a repository root. */
async function listedRepos() {
  const readme = await readFile(path.join(ROOT, "README.md"), "utf8")
  const repos = new Set()
  for (const m of readme.matchAll(
    /^- \[[^\n]*?\]\(https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?\)/gm,
  )) {
    repos.add(`${m[1]}/${m[2]}`)
  }
  return [...repos].sort((a, b) => a.localeCompare(b))
}

const FIELDS = `
  nameWithOwner
  isArchived
  defaultBranchRef { target { ... on Commit { committedDate } } }
  latestRelease { tagName publishedAt }
`

async function query(repos) {
  const parts = repos.map((r, i) => {
    const [owner, name] = r.split("/")
    return `r${i}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { ${FIELDS} }`
  })
  for (let attempt = 1; ; attempt++) {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "awesome-proteomics-site",
      },
      body: JSON.stringify({ query: `query { ${parts.join("\n")} }` }),
      signal: AbortSignal.timeout(60_000),
    })
    if (res.ok) {
      // A repository that no longer exists comes back as null data plus an error for it;
      // errors without any data mean the query itself failed.
      const body = await res.json()
      if (!body.data) throw new Error(`GitHub API: ${JSON.stringify(body.errors ?? body)}`)
      return body.data
    }
    if (attempt >= 3 || res.status < 500)
      throw new Error(`GitHub API ${res.status}: ${await res.text()}`)
    await new Promise((r) => setTimeout(r, 2000 * attempt))
  }
}

const repos = await listedRepos()
const result = {}
const missing = []
for (let i = 0; i < repos.length; i += BATCH) {
  const batch = repos.slice(i, i + BATCH)
  const data = await query(batch)
  batch.forEach((repo, j) => {
    const r = data[`r${j}`]
    if (!r) {
      missing.push(repo)
      return
    }
    result[repo] = {
      archived: r.isArchived,
      lastCommit: r.defaultBranchRef?.target?.committedDate?.slice(0, 10) ?? null,
      release: r.latestRelease?.tagName ?? null,
      releasedAt: r.latestRelease?.publishedAt?.slice(0, 10) ?? null,
      // A renamed repository answers under its new name; the README link should follow.
      ...(r.nameWithOwner.toLowerCase() !== repo.toLowerCase() ? { movedTo: r.nameWithOwner } : {}),
    }
  })
}

// More missing than found means the API failed, not the repositories: keep the old facts.
if (missing.length > repos.length / 2) {
  throw new Error(`${missing.length} of ${repos.length} repositories missing; not writing ${OUT}`)
}

let previous = { repos: {} }
try {
  previous = JSON.parse(await readFile(OUT, "utf8"))
} catch {}

const out = { checked: new Date().toISOString().slice(0, 10), repos: result, missing }
await writeFile(OUT, `${JSON.stringify(out, null, 2)}\n`)

const newlyArchived = Object.keys(result).filter(
  (r) => result[r].archived && !previous.repos[r]?.archived,
)
const moved = Object.entries(result).filter(([, m]) => m.movedTo)
const lines = [
  `Checked ${repos.length} GitHub repositories linked from the list.`,
  "",
  `- Archived: ${Object.values(result).filter((m) => m.archived).length} (${newlyArchived.length} new)`,
  `- Not found: ${missing.length}`,
  `- Renamed: ${moved.length}`,
]
if (newlyArchived.length)
  lines.push("", "### Newly archived", "", ...newlyArchived.map((r) => `- https://github.com/${r}`))
if (missing.length)
  lines.push(
    "",
    "### Not found (deleted, private, or renamed away)",
    "",
    ...missing.map((r) => `- https://github.com/${r}`),
  )
if (moved.length)
  lines.push(
    "",
    "### Renamed",
    "",
    ...moved.map(([r, m]) => `- ${r} → https://github.com/${m.movedTo}`),
  )
const report = `${lines.join("\n")}\n`
if (reportPath) await writeFile(reportPath, report)
console.log(report)
