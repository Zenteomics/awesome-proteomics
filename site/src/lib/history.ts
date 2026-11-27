import { execFileSync } from "node:child_process"
import { REPO_ROOT } from "./repo"

/** One commit's effect on the list: entries added, removed, or edited in place. */
export interface ListChange {
  sha: string
  date: string
  /** The commit author, then any co-authors; AI assistants and bots are left out. */
  people: Person[]
  added: string[]
  removed: string[]
  updated: string[]
}

/** Someone credited for a change. */
export interface Person {
  /** The name as git records it. */
  name: string
  /** The GitHub login, when the address is GitHub's noreply address. */
  login?: string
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

/** `12345+name@users.noreply.github.com` or `name@users.noreply.github.com` gives `name`. */
export function githubLogin(email: string): string | undefined {
  return /^(?:\d+\+)?([A-Za-z0-9-]+)@users\.noreply\.github\.com$/.exec(email)?.[1]
}

/**
 * AI assistants and bots that tools add as commit authors or `Co-authored-by` trailers. They
 * help with drafting; the people who curate the list are the ones credited. Matched by the
 * identities the tools use, so a person who happens to be called Claude or Jules still counts.
 */
const BOT = /\[bot\]/i
const ASSISTANT_EMAIL = /@(?:[\w-]+\.)*(?:anthropic\.com|openai\.com|cursor\.com|aider\.chat)$/i
const ASSISTANT_NAME =
  /^(?:claude|claude code|gemini|codex|chatgpt|copilot|cursor agent|devin|jules)$/i

/** A git identity, unless it belongs to an AI assistant or a bot. */
export function person(name: string, email: string): Person | undefined {
  const n = name.trim()
  if (!n || BOT.test(n) || BOT.test(email) || ASSISTANT_EMAIL.test(email) || ASSISTANT_NAME.test(n))
    return undefined
  return { name: n, login: githubLogin(email) }
}

/** `Name <email>` from a `Co-authored-by` trailer. */
export function coAuthor(value: string): Person | undefined {
  const m = /^(.*?)\s*<([^>]*)>\s*$/.exec(value.trim())
  return m ? person(m[1], m[2]) : undefined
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
    // Emails are read only to find GitHub logins and assistants; they are never shown.
    `--format=${MARK}%H %cs %ae %an%x02%(trailers:key=Co-authored-by,valueonly,separator=%x1f)`,
    "-p",
    "--unified=0",
    "--no-color",
    "--",
    "README.md",
  ])
  const changes: ListChange[] = []
  for (const chunk of log.split(MARK).slice(1)) {
    const [header, ...lines] = chunk.split("\n")
    const [ident, trailers = ""] = header.split("\u0002")
    const [sha, date, email, ...name] = ident.split(" ")
    const people: Person[] = []
    for (const p of [person(name.join(" "), email), ...trailers.split("\u001f").map(coAuthor)]) {
      if (p && !people.some((q) => q.name === p.name)) people.push(p)
    }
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
      people,
      added: [...plus].filter((n) => !minus.has(n)),
      removed: [...minus].filter((n) => !plus.has(n)),
      updated: [...plus].filter((n) => minus.has(n)),
    }
    if (change.added.length || change.removed.length || change.updated.length) changes.push(change)
  }
  return (cached = changes)
}
