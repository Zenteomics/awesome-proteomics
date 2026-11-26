import type { APIContext } from "astro"
import { getList } from "../lib/list"
import { htmlToText } from "../lib/markdown"
import { GITHUB_REPO } from "../lib/repo"
import { TAG_BY_SLUG } from "../lib/tags"

/**
 * The whole list as JSON, for reuse under the list's CC0 licence. The shape is stable:
 * fields are only ever added. `tags` holds the legend's tag slugs; `page` is the entry on
 * this site.
 */
export function GET({ site }: APIContext) {
  const { entries } = getList()
  const body = {
    source: GITHUB_REPO,
    license: "CC0-1.0",
    tags: Object.fromEntries([...TAG_BY_SLUG].map(([slug, t]) => [slug, t.meaning])),
    entries: entries.map((e) => ({
      name: e.name,
      url: e.url,
      description: htmlToText(e.descHtml).replace(/\s+/g, " ").trim(),
      section: e.sectionTitle,
      subsection: e.subTitle ?? null,
      tags: e.tags,
      legacy: e.legacy,
      page: new URL(e.href, site).href,
    })),
  }
  return new Response(JSON.stringify(body), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
}
