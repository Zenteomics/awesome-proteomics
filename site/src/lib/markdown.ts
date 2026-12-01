import { Marked, type Tokens } from "marked"
import GithubSlugger from "github-slugger"
import { entryHref, resolveHref } from "./links"
import { escapeAttr, escapeHtml, safeUrl, sanitizeHtml } from "./safe"

export interface Heading {
  depth: number
  id: string
  text: string
}

export interface Doc {
  /** Front matter fields, as strings or string lists. */
  meta: Record<string, string | string[]>
  /** The first `#` heading, removed from the body. */
  title: string
  html: string
  headings: Heading[]
}

/** Text content of an HTML fragment, for slugs and plain-text search. */
export function htmlToText(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&middot;/g, "·")
    .replace(/&rarr;/g, "→")
    .replace(/&uarr;/g, "↑")
    .replace(/&nbsp;/g, " ")
}

const isExternal = (href: string) => /^https?:\/\//.test(href)

/**
 * A pipeline written as `A -> B -> C`, inline or as a text block with one `-> step` per line,
 * becomes a numbered list of steps. Returns undefined for anything else.
 */
function stepsOf(text: string): string[] | undefined {
  const steps = text
    .split(/\s*->\s*/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean)
  return steps.length >= 3 && text.includes("->") && !text.includes("-->") ? steps : undefined
}

function renderSteps(steps: string[]): string {
  const items = steps
    .map(
      (s, i) =>
        `<li><span class="step-n">${String(i + 1).padStart(2, "0")}</span><span>${escapeHtml(s)}</span></li>`,
    )
    .join("")
  return `<ol class="steps">${items}</ol>\n`
}

function makeMarked(fromRepoPath: string, headings?: Heading[]) {
  const slugger = new GithubSlugger()
  return new Marked({
    gfm: true,
    renderer: {
      link(this: { parser: { parseInline(t: Tokens.Generic[]): string } }, token: Tokens.Link) {
        const body = this.parser.parseInline(token.tokens)
        // Guides and workflows link tools by their section; on the site, go to the tool.
        const entry =
          fromRepoPath === "README.md" ? undefined : entryHref(token.href, htmlToText(body))
        const href = safeUrl(entry ?? resolveHref(token.href, fromRepoPath))
        const title = token.title ? ` title="${escapeAttr(token.title)}"` : ""
        const ext = isExternal(href) ? ' rel="noopener" class="ext"' : ""
        return `<a href="${escapeAttr(href)}"${title}${ext}>${body}</a>`
      },
      heading(
        this: { parser: { parseInline(t: Tokens.Generic[]): string } },
        token: Tokens.Heading,
      ) {
        const inner = this.parser.parseInline(token.tokens)
        const text = htmlToText(inner).trim()
        const id = slugger.slug(text)
        headings?.push({ depth: token.depth, id, text })
        return `<h${token.depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</h${token.depth}>\n`
      },
      paragraph(
        this: { parser: { parseInline(t: Tokens.Generic[]): string } },
        token: Tokens.Paragraph,
      ) {
        const only = token.tokens.length === 1 ? token.tokens[0] : undefined
        const steps =
          only?.type === "codespan" ? stepsOf((only as Tokens.Codespan).text) : undefined
        if (steps) return renderSteps(steps)
        return `<p>${this.parser.parseInline(token.tokens)}</p>\n`
      },
      code(token: Tokens.Code) {
        const lines = token.text.split("\n").filter((l) => l.trim())
        const chain = (token.lang ?? "") === "text" && lines.slice(1).every((l) => /^\s*->/.test(l))
        const steps = chain ? stepsOf(token.text) : undefined
        if (steps) return renderSteps(steps)
        const lang = token.lang ? ` class="language-${escapeAttr(token.lang.split(/\s/)[0])}"` : ""
        return `<pre><code${lang}>${escapeHtml(token.text)}</code></pre>\n`
      },
      image(token: Tokens.Image) {
        const src = safeUrl(resolveHref(token.href, fromRepoPath))
        return `<img src="${escapeAttr(src)}" alt="${escapeAttr(token.text)}" loading="lazy" />`
      },
      // Raw HTML in Markdown keeps only inert elements; see sanitizeHtml.
      html(token: Tokens.HTML | Tokens.Tag) {
        return sanitizeHtml(token.text, (url) => resolveHref(url, fromRepoPath))
      },
    },
  })
}

/** Renders one line of Markdown (an entry description, a note) without a wrapping paragraph. */
export function renderInline(md: string, fromRepoPath = "README.md"): string {
  return makeMarked(fromRepoPath).parseInline(md) as string
}

/** Renders a block of Markdown, such as a multi-line blockquote body. */
export function renderBlock(md: string, fromRepoPath = "README.md"): string {
  return wrapTables(makeMarked(fromRepoPath).parse(md) as string)
}

function wrapTables(html: string): string {
  return html
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>")
}

/** Drops a trailing `# comment`, but not a `#` inside a quoted value. */
function stripComment(line: string): string {
  let quote = ""
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (quote) {
      if (ch === quote) quote = ""
    } else if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === "#" && /\s/.test(line[i - 1] ?? "")) {
      return line.slice(0, i).trimEnd()
    }
  }
  return line
}

/** Splits YAML-style front matter of flat keys, strings and lists from a Markdown body. */
export function splitFrontMatter(src: string): {
  meta: Record<string, string | string[]>
  body: string
} {
  const meta: Record<string, string | string[]> = {}
  const m = /^---\n([\s\S]*?)\n---\n/.exec(src)
  if (!m) return { meta, body: src }
  let listKey: string | undefined
  for (const raw of m[1].split("\n")) {
    const line = stripComment(raw)
    const item = /^\s+-\s+(.+)$/.exec(line)
    if (item && listKey) {
      ;(meta[listKey] as string[]).push(unquote(item[1]))
      continue
    }
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line)
    if (!kv) continue
    const [, key, value] = kv
    if (value === "") {
      meta[key] = []
      listKey = key
    } else if (value.startsWith("[") && value.endsWith("]")) {
      meta[key] = value
        .slice(1, -1)
        .split(",")
        .map((s) => unquote(s.trim()))
        .filter(Boolean)
      listKey = undefined
    } else {
      meta[key] = unquote(value)
      listKey = undefined
    }
  }
  return { meta, body: src.slice(m[0].length) }
}

function unquote(s: string): string {
  return s.replace(/^["']|["']$/g, "")
}

/** Renders a whole repository document: front matter, title, body and its headings. */
export function renderDoc(src: string, fromRepoPath: string): Doc {
  const { meta, body } = splitFrontMatter(src)
  let title = typeof meta.title === "string" ? meta.title : ""
  const lines = body.split("\n")
  // The first level-1 heading outside a code block is the title.
  let fence = false
  const h1 = lines.findIndex((l) => {
    if (l.startsWith("```")) fence = !fence
    return !fence && /^# /.test(l)
  })
  if (h1 !== -1) {
    if (!title) title = lines[h1].slice(2).trim()
    lines.splice(h1, 1)
  }
  const text = lines.join("\n").replace(/<!--[\s\S]*?-->/g, "")
  const headings: Heading[] = []
  const html = wrapTables(makeMarked(fromRepoPath, headings).parse(text) as string)
  return { meta, title, html, headings }
}
