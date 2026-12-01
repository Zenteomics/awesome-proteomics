import GithubSlugger from "github-slugger"
import { cleanSlug, README_NON_SECTIONS } from "./links"
import { htmlToText, renderBlock, renderInline } from "./markdown"
import { cachedOn, readRepoFile } from "./repo"
import { sortTags, TAGS } from "./tags"
import linkHealth from "../data/link-health.json"
import repoMeta from "../data/repo-meta.json"

export interface Entry {
  /** Anchor on the section page. */
  id: string
  name: string
  url: string
  descHtml: string
  tags: string[]
  sectionSlug: string
  sectionTitle: string
  subTitle?: string
  subAnchor?: string
  /** Site URL of this entry on its section page. */
  href: string
  /** A pointer to an entry whose primary home is another section. */
  featured: boolean
  /** Listed under Deprecated & Legacy. */
  legacy: boolean
  /** 1-based README line, for "edit on GitHub" links. */
  line: number
  /** Repository facts when the link is a GitHub repository (src/data/repo-meta.json). */
  repo?: RepoFacts
  /** Set when the link failed two weekly link checks in a row (src/data/link-health.json). */
  linkFailing?: LinkFailing
}

export interface LinkFailing {
  /** ISO date of the first failed check. */
  since: string
  /** HTTP status code, or "timeout" or "error". */
  status: string
}

export interface RepoFacts {
  archived: boolean
  lastCommit: string | null
  release: string | null
  releasedAt: string | null
}

const REPOS = repoMeta.repos as Record<string, RepoFacts>
/** The date the repository facts were fetched; ages are measured from it. */
export const REPO_FACTS_CHECKED = repoMeta.checked

const FAILING = linkHealth.failing as Record<string, LinkFailing & { confirmed: boolean }>
/** The date of the last link check, or null before the first one. */
export const LINKS_CHECKED: string | null = linkHealth.checked

function linkFailing(url: string): LinkFailing | undefined {
  const f = FAILING[url]
  return f?.confirmed ? { since: f.since, status: f.status } : undefined
}

function repoFacts(url: string): RepoFacts | undefined {
  const m = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(url)
  return m ? REPOS[`${m[1]}/${m[2]}`] : undefined
}

export type Block =
  | { kind: "entries"; label?: string; entries: Entry[] }
  | { kind: "note"; html: string }
  | { kind: "related"; html: string }

export interface Subsection {
  title: string
  anchor: string
  intro?: string
  blocks: Block[]
  count: number
}

export interface Section {
  index: number
  title: string
  /** URL segment, `/list/<slug>/`. */
  slug: string
  /** GitHub heading anchor in the README. */
  anchor: string
  route: string
  lastVerified?: string
  intro?: string
  /** Intro as plain text, for cards and meta descriptions. */
  introText?: string
  blocks: Block[]
  subsections: Subsection[]
  /** Entries whose primary home is this section, sub-sections included. */
  count: number
  tags: string[]
  line: number
}

export interface ListMeta {
  tagline: string
  scopeHtml: string
  inclusionHtml: string
}

export interface List {
  meta: ListMeta
  sections: Section[]
  /** Every entry in its primary home, in README order. */
  entries: Entry[]
}

const TAIL_MARKERS = TAGS.map((t) => t.marker)

/** A parenthesised link such as `([benchmark](https://…))` written after the tags. */
const TRAILING_LINK = /\s*\(\[[^\]]+\]\([^()\s]+\)\)$/

/** Peels legend markers off the end of an entry line. */
function splitTags(rest: string): { desc: string; tags: string[] } {
  const tags: string[] = []
  let desc = rest.trimEnd()
  let trailer = ""
  const link = TRAILING_LINK.exec(desc)
  if (link && TAIL_MARKERS.some((m) => desc.slice(0, link.index).trimEnd().endsWith(m))) {
    trailer = link[0].trim()
    desc = desc.slice(0, link.index)
  }
  for (;;) {
    const marker = TAIL_MARKERS.find((m) => desc.endsWith(m))
    if (!marker) break
    tags.unshift(TAGS.find((t) => t.marker === marker)!.slug)
    desc = desc.slice(0, -marker.length).trimEnd()
  }
  return { desc: trailer ? `${desc} ${trailer}` : desc, tags }
}

const LINKED = /^- \[((?:[^[\]]|\[[^\]]*\])+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)(.*)$/
const UNLINKED = /^- (.+?) - (.+)$/
const QUARTER = /^Q[1-4] \d{4}$/

/** A README line the parser could not read as the contribution guidelines describe. */
export interface Problem {
  line: number
  message: string
}

/** Thrown when the README has malformed entries; the message lists every problem found. */
export class ReadmeError extends Error {
  constructor(readonly problems: Problem[]) {
    super(
      `README.md has ${problems.length} malformed line(s):\n` +
        problems.map((p) => `  README.md:${p.line}: ${p.message}`).join("\n"),
    )
    this.name = "ReadmeError"
  }
}

export const getList = cachedOn(["README.md"], () => parseReadme(readRepoFile("README.md")))

/**
 * Parses the list README into sections, sub-sections and entries. Every list section must
 * follow the entry format in CONTRIBUTING.md; any line that does not is reported, with its
 * line number, in one ReadmeError.
 */
export function parseReadme(source: string): List {
  const lines = source.split("\n")
  const problems: Problem[] = []
  const slugger = new GithubSlugger()
  const sections: Section[] = []
  const entries: Entry[] = []

  let section: Section | undefined
  let sub: Subsection | undefined
  let label: string | undefined
  let quote: string[] | undefined
  let inDetails = false
  let inFence = false
  let ids = new Set<string>()

  const container = () => sub ?? section
  const lastBlock = () => container()?.blocks.at(-1)

  const flushQuote = () => {
    if (!quote) return
    const html = renderBlock(quote.join("\n"))
    const c = container()
    if (c && !c.intro && c.blocks.length === 0) {
      c.intro = html
      if (!sub && section) section.introText = htmlToText(html).replace(/\s+/g, " ").trim()
    } else c?.blocks.push({ kind: "note", html })
    quote = undefined
  }

  const addEntry = (name: string, url: string, rest: string, line: number) => {
    if (!section) return
    if (!/^https?:\/\/[^\s/]+\.[^\s]+$/.test(url)) {
      problems.push({ line, message: `link must be an absolute http(s) URL, found "${url}"` })
    }
    const { desc, tags } = splitTags(rest)
    // Tags close the line; only a benchmark link may follow them. A tag left inside the
    // description would render as text and be missing from the filters.
    for (const stray of desc.matchAll(/`\[([^\]`]+)\]`/g)) {
      const known = TAIL_MARKERS.includes(stray[0])
      problems.push({
        line,
        message: known
          ? `tag \`[${stray[1]}]\` must close the line; put links and notes before the tags`
          : `unknown tag \`[${stray[1]}]\`; see the Legend`,
      })
    }
    // A mark the legend does not define would render as text after the description.
    const strayMark = /(\p{Extended_Pictographic})\uFE0F?\s*$/u.exec(desc)
    if (strayMark) problems.push({ line, message: `unknown mark ${strayMark[1]}; see the Legend` })
    if (!desc.trim()) problems.push({ line, message: "entry has no description" })
    if (new Set(tags).size !== tags.length) problems.push({ line, message: "entry repeats a tag" })
    const count = (ch: string) => rest.split(ch).length - 1
    if (count("(") !== count(")") || count("[") !== count("]")) {
      problems.push({ line, message: "entry has unbalanced brackets or parentheses" })
    }
    const descHtml = renderInline(desc)
    let id = cleanSlug(name) || "entry"
    for (let n = 2; ids.has(id); n++) id = `${cleanSlug(name)}-${n}`
    ids.add(id)
    // The essential-tools box and "See [Section](#anchor)." lines point to a primary entry
    // elsewhere; they render in place but are not counted, searched or exported twice.
    const featured =
      (!!label && /essential/i.test(label)) || /^See \[[^\]]+\]\(#[^)\s]+\)\.?$/.test(desc.trim())
    const entry: Entry = {
      id,
      name,
      url,
      descHtml,
      tags,
      sectionSlug: section.slug,
      sectionTitle: section.title,
      subTitle: sub?.title,
      subAnchor: sub?.anchor,
      href: `${section.route}#${id}`,
      featured,
      legacy: section.anchor === "deprecated--legacy",
      line,
      repo: repoFacts(url),
      linkFailing: linkFailing(url),
    }
    const last = lastBlock()
    if (last?.kind === "entries" && last.label === label) last.entries.push(entry)
    else container()!.blocks.push({ kind: "entries", label, entries: [entry] })
    if (!featured) {
      entries.push(entry)
      section.count++
      if (sub) sub.count++
    }
  }

  lines.forEach((raw, i) => {
    const line = raw.trimEnd()
    if (line.startsWith("```")) inFence = !inFence
    if (inFence) return

    if (quote && !line.startsWith(">")) flushQuote()

    const h = /^(#{2,3}) (.+)$/.exec(line)
    if (h) {
      const title = h[2].replace(/\\/g, "")
      const anchor = slugger.slug(title)
      label = undefined
      if (h[1] === "##") {
        sub = undefined
        if (README_NON_SECTIONS[anchor] !== undefined) {
          section = undefined
          return
        }
        ids = new Set()
        section = {
          index: sections.length + 1,
          title,
          slug: cleanSlug(title),
          anchor,
          route: `/list/${cleanSlug(title)}/`,
          blocks: [],
          subsections: [],
          count: 0,
          tags: [],
          line: i + 1,
        }
        sections.push(section)
      } else if (section) {
        sub = { title, anchor, blocks: [], count: 0 }
        section.subsections.push(sub)
      }
      return
    }
    if (!section) return

    if (inDetails || line.startsWith("<details")) {
      inDetails = !line.includes("</details>")
      return
    }

    if (line === "" || line === "---" || line.startsWith("<!--") || /Back to Contents/.test(line))
      return

    const verified = /^_Last Verified: (.+)_$/.exec(line)
    if (verified) {
      if (!QUARTER.test(verified[1])) {
        problems.push({
          line: i + 1,
          message: `Last Verified must read like "Q2 2026", found "${verified[1]}"`,
        })
      }
      section.lastVerified = verified[1]
      return
    }

    if (line.startsWith(">")) {
      ;(quote ??= []).push(line.replace(/^> ?/, ""))
      return
    }

    if (line.startsWith("&#x1F4D6;")) {
      container()!.blocks.push({
        kind: "related",
        html: renderInline(line.replace(/^&#x1F4D6;\s*/, "")),
      })
      return
    }

    if (line.startsWith("- [")) {
      const linked = LINKED.exec(line)
      const rest = linked ? /^ - (.*)$/.exec(linked[3]) : null
      if (!linked || !rest) {
        problems.push({
          line: i + 1,
          message: "entry must read `- [Name](https://link) - One-line description.`",
        })
        return
      }
      addEntry(linked[1].replace(/\\/g, ""), linked[2], rest[1], i + 1)
      return
    }
    if (UNLINKED.test(line)) {
      problems.push({
        line: i + 1,
        message: "entry has no link; write `- [Name](https://link) - One-line description.`",
      })
      return
    }

    if (/^\*\*[^*]+\*\*/.test(line)) {
      label = htmlToText(renderInline(line))
      return
    }

    container()!.blocks.push({ kind: "note", html: renderInline(line.replace(/^- /, "")) })
  })
  flushQuote()

  for (const s of sections) {
    s.tags = sortTags(entries.filter((e) => e.sectionSlug === s.slug).flatMap((e) => e.tags))
  }

  if (problems.length > 0) throw new ReadmeError(problems)
  return { meta: readMeta(lines), sections, entries }
}

function readMeta(lines: string[]): ListMeta {
  const find = (re: RegExp) => lines.find((l) => re.test(l)) ?? ""
  const taglineAt = lines.findIndex((l) => /^\s+A curated list/.test(l))
  return {
    tagline: taglineAt === -1 ? "" : lines[taglineAt].trim(),
    scopeHtml: renderInline(find(/^\*\*Scope:\*\*/).replace(/^\*\*Scope:\*\*\s*/, "")),
    inclusionHtml: renderInline(find(/^_Inclusion/)),
  }
}

/**
 * A size class for a lazily rendered group of `n` entries, so its placeholder height is close
 * to the real one and the scrollbar does not jump (see `.cv-auto` in global.css).
 */
export const cvSize = (n: number) => {
  const buckets = [5, 10, 15, 20, 30, 40, 60, 80, 100, 150, 200, 280]
  const b = buckets.reduce((best, x) => (Math.abs(x - n) < Math.abs(best - n) ? x : best))
  return `cv-n${b}`
}

/** Entries carrying each tag. Platform counts are marks; filters count with filterTags. */
export function tagCounts(): Map<string, number> {
  const counts = new Map<string, number>()
  for (const e of getList().entries) for (const t of e.tags) counts.set(t, (counts.get(t) ?? 0) + 1)
  return counts
}

const PLATFORMS = ["linux", "windows", "macos"]
const INTERFACES = ["cli", "gui", "api"]

/**
 * The tags an entry matches in the filters. The legend leaves cross-platform tools unmarked,
 * so software (an entry with an interface tag) without a platform mark matches every platform,
 * as it does in the finder.
 */
export function filterTags(e: Entry): string[] {
  const software = e.tags.some((t) => INTERFACES.includes(t))
  const marked = e.tags.some((t) => PLATFORMS.includes(t))
  return software && !marked ? [...e.tags, ...PLATFORMS] : e.tags
}

/** Number of entries each filter chip matches. */
export function filterTagCounts(entries: Entry[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const e of entries) for (const t of filterTags(e)) counts.set(t, (counts.get(t) ?? 0) + 1)
  return counts
}
