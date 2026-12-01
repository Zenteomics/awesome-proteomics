import { COMMUNITY_DOCS, getGuides, getWorkflows } from "../lib/docs"
import { getList } from "../lib/list"
import { htmlToText, renderDoc } from "../lib/markdown"
import { readRepoFile } from "../lib/repo"

/**
 * The command palette's index, fetched on first open. Rows are arrays to keep the file small:
 * [kind, title, context, href, text, tags, url, flags]; url is the entry's own link and flags lists
 * "archived" and "failing" when the repository is archived or the link fails the weekly check. Kinds: e entry, s section, u sub-section, g guide,
 * w workflow, d page, h heading inside a guide or page.
 */
type Row = [string, string, string, string, string, string, string?, string?]

const plain = (html: string, max = 160) => {
  const text = htmlToText(html).replace(/\s+/g, " ").trim()
  return text.length > max ? `${text.slice(0, max - 1)}…` : text
}

export function GET() {
  const { sections, entries } = getList()
  const rows: Row[] = []

  for (const s of sections) {
    rows.push(["s", s.title, `${s.count} entries`, s.route, s.introText ?? "", ""])
    for (const sub of s.subsections) {
      rows.push([
        "u",
        sub.title,
        s.title,
        `${s.route}#${sub.anchor}`,
        sub.intro ? plain(sub.intro) : "",
        "",
      ])
    }
  }
  for (const a of [...getGuides(), ...getWorkflows()]) {
    rows.push([
      a.kind === "guides" ? "g" : "w",
      a.title,
      a.kind === "guides" ? "Guide" : "Workflow",
      a.route,
      a.summary,
      a.tags.join(" "),
    ])
    for (const h of a.headings.filter((h) => h.depth === 2)) {
      rows.push(["h", h.text, a.title, `${a.route}#${h.id}`, "", ""])
    }
  }
  for (const d of COMMUNITY_DOCS) {
    const doc = renderDoc(readRepoFile(d.repoPath), d.repoPath)
    rows.push(["d", d.label, "Community", `/${d.slug}/`, d.blurb, ""])
    for (const h of doc.headings.filter((h) => h.depth === 2)) {
      rows.push(["h", h.text, d.label, `/${d.slug}/#${h.id}`, "", ""])
    }
  }
  rows.push(["d", "Tool finder", "Find tools by data type, platform and task", "/finder/", "", ""])
  rows.push(["d", "Recent changes", "Entries added and removed", "/changes/", "", ""])
  rows.push(["d", "About and legend", "Scope, tags, license", "/about/", "", ""])
  for (const e of entries) {
    rows.push([
      "e",
      e.name,
      e.subTitle ? `${e.sectionTitle} / ${e.subTitle}` : e.sectionTitle,
      e.href,
      plain(e.descHtml),
      e.tags.join(" "),
      e.url,
      [e.repo?.archived ? "archived" : "", e.linkFailing ? "failing" : ""]
        .filter(Boolean)
        .join(" "),
    ])
  }

  return new Response(JSON.stringify(rows), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
}
