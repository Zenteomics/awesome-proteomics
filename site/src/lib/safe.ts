/**
 * Output safety for content that arrives through pull requests. Markdown may carry raw HTML
 * and links of any scheme; only a small, inert subset reaches the page.
 */

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}

/** Escapes text for use inside an HTML attribute or element. */
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c])
}

/** Escapes an attribute value that may already contain entities from the Markdown parser. */
export function escapeAttr(text: string): string {
  return text
    .replace(/&(?![a-z]+;|#\d+;|#x[0-9a-f]+;)/gi, "&amp;")
    .replace(/[<>"']/g, (c) => HTML_ESCAPES[c])
}

const SAFE_SCHEMES = new Set(["http:", "https:", "mailto:"])

/** True for relative URLs and for http, https and mailto URLs. */
export function isSafeUrl(url: string): boolean {
  const trimmed = url.trim()
  // Browsers ignore control characters and whitespace inside a scheme, so test a cleaned copy.
  const probe = trimmed.replace(/[\u0000- \u007f]/g, "")
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(probe)
  // Relative and protocol-relative URLs inherit the page's https scheme.
  return scheme ? SAFE_SCHEMES.has(scheme[1].toLowerCase() + ":") : true
}

/** Returns the URL when it is safe to link to, otherwise `#`. */
export function safeUrl(url: string): string {
  return isSafeUrl(url) ? url : "#"
}

/** Elements allowed in raw HTML inside Markdown, each with the attributes it may keep. */
const ALLOWED: Record<string, Set<string>> = {
  a: new Set(["href", "title"]),
  img: new Set(["src", "alt", "title", "width", "height"]),
  details: new Set(["open"]),
  summary: new Set(),
  br: new Set(),
  hr: new Set(),
  p: new Set(["align"]),
  div: new Set(["align"]),
  span: new Set(),
  b: new Set(),
  strong: new Set(),
  i: new Set(),
  em: new Set(),
  code: new Set(),
  kbd: new Set(),
  sub: new Set(),
  sup: new Set(),
  pre: new Set(),
  blockquote: new Set(),
  ul: new Set(),
  ol: new Set(),
  li: new Set(),
  table: new Set(),
  thead: new Set(),
  tbody: new Set(),
  tr: new Set(),
  th: new Set(["align"]),
  td: new Set(["align"]),
}

const TAG =
  /<(\/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*(\/?)>/g
const ATTR = /([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g

/**
 * Keeps allowed elements and attributes of a raw HTML fragment and escapes everything else,
 * so scripts, event handlers, styles, frames and forms never reach the page.
 * `mapUrl` rewrites href and src values (repository paths to site routes).
 */
export function sanitizeHtml(html: string, mapUrl: (url: string) => string): string {
  const withoutComments = html.replace(/<!--[\s\S]*?-->/g, "")
  let out = ""
  let last = 0
  for (const m of withoutComments.matchAll(TAG)) {
    out += escapeText(withoutComments.slice(last, m.index))
    last = m.index + m[0].length
    const [, close, rawName, rawAttrs, selfClose] = m
    const name = rawName.toLowerCase()
    const allowed = ALLOWED[name]
    if (!allowed) {
      out += escapeHtml(m[0])
      continue
    }
    if (close) {
      out += `</${name}>`
      continue
    }
    let attrs = ""
    for (const a of rawAttrs.matchAll(ATTR)) {
      const key = a[1].toLowerCase()
      if (!allowed.has(key)) continue
      let value = a[2] ?? a[3] ?? a[4] ?? ""
      if (key === "href" || key === "src") value = safeUrl(mapUrl(value))
      attrs += ` ${key}="${escapeAttr(value)}"`
    }
    if (name === "a" && /href="https?:/.test(attrs)) attrs += ' rel="noopener"'
    out += `<${name}${attrs}${selfClose ? " /" : ""}>`
  }
  return out + escapeText(withoutComments.slice(last))
}

/** Escapes stray angle brackets in text between tags; entities pass through. */
function escapeText(text: string): string {
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;")
}
