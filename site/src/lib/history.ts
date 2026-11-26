import { execFileSync } from "node:child_process"
import { REPO_ROOT } from "./repo"

/** One commit's effect on the list: entries added, removed, or edited in place. */
export interface ListChange {
  sha: string
  date: string
  added: string[]
  removed: string[]
  updated: string[]
}

const MARK = "\u0001commit "

function git(args: string[], timeout = 60_000): string {
  return execFileSync("git", args, {
    cwd: REPO_ROOT,
    encoding: "utf8",
    timeout,
    maxBuffer: 256 * 1024 * 1024,
  })
}

/**
 * Makes the full history available. CI and Cloudflare Pages clone one commit deep; the
 * repository is public, so fetching the rest needs no credentials.
 */
function ensureHistory(): boolean {
  try {
    if (git(["rev-parse", "--is-shallow-repository"]).trim() === "true") {
      git(["fetch", "--unshallow", "--quiet", "origin"], 120_000)
    }
    return true
  } catch (e) {
    console.warn(`[history] README history unavailable: ${(e as Error).message.split("\n")[0]}`)
    return false
  }
}

const entryName = (line: string) =>
  /^[-+]- \[((?:[^[\]]|\[[^\]]*\])+)\]/.exec(line)?.[1].replace(/\\/g, "")

let cached: ListChange[] | undefined

/** Commits that changed list entries, newest first. Empty when history cannot be read. */
export function listHistory(): ListChange[] {
  if (cached) return cached
  if (!ensureHistory()) return (cached = [])
  const log = git([
    "log",
    `--format=${MARK}%H %cs`,
    "-p",
    "--unified=0",
    "--no-color",
    "--",
    "README.md",
  ])
  const changes: ListChange[] = []
  for (const chunk of log.split(MARK).slice(1)) {
    const [header, ...lines] = chunk.split("\n")
    const [sha, date] = header.split(" ")
    const plus = new Set<string>()
    const minus = new Set<string>()
    for (const line of lines) {
      if (line.startsWith("+++") || line.startsWith("---")) continue
      const name = entryName(line)
      if (!name) continue
      ;(line[0] === "+" ? plus : minus).add(name)
    }
    const change: ListChange = {
      sha,
      date,
      added: [...plus].filter((n) => !minus.has(n)),
      removed: [...minus].filter((n) => !plus.has(n)),
      updated: [...plus].filter((n) => minus.has(n)),
    }
    if (change.added.length || change.removed.length || change.updated.length) changes.push(change)
  }
  return (cached = changes)
}
