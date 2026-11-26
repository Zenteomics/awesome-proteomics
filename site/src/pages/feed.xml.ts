import type { APIContext } from "astro"
import { listHistory } from "../lib/history"
import { getList } from "../lib/list"

const xml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

const summarize = (names: string[], max = 12) =>
  names.length > max
    ? `${names.slice(0, max).join(", ")} and ${names.length - max} more`
    : names.join(", ")

/** RSS 2.0 feed of list changes, newest first. */
export function GET({ site }: APIContext) {
  const base = site!.toString().replace(/\/$/, "")
  const { meta } = getList()
  const items = listHistory()
    .slice(0, 30)
    .map((c) => {
      const counts = [
        c.added.length && `${c.added.length} added`,
        c.updated.length && `${c.updated.length} edited`,
        c.removed.length && `${c.removed.length} removed`,
      ]
        .filter(Boolean)
        .join(", ")
      const lines = [
        c.added.length && `Added: ${summarize(c.added)}`,
        c.updated.length && `Edited: ${summarize(c.updated)}`,
        c.removed.length && `Removed: ${summarize(c.removed)}`,
      ].filter(Boolean)
      const link = `${base}/changes/#${c.sha.slice(0, 7)}`
      return `    <item>
      <title>${xml(`${c.date}: ${counts}`)}</title>
      <link>${link}</link>
      <guid isPermaLink="false">${c.sha}</guid>
      <pubDate>${new Date(`${c.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${xml(lines.join("\n"))}</description>
    </item>`
    })
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Awesome Proteomics: changes</title>
    <link>${base}/changes/</link>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${xml(meta.tagline)}</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>
`
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
