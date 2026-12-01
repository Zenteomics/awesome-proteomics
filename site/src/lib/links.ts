import path from "node:path/posix"
import GithubSlugger from "github-slugger"
import { cachedOn, GITHUB_REPO, readRepoFile } from "./repo"

/** Readable URL segment for a heading: "AI & Machine Learning" becomes "ai-machine-learning". */
export function cleanSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/\\/g, "")
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

/** README `##` headings that have their own site page instead of a list section. */
export const README_NON_SECTIONS: Record<string, string> = {
  contents: "/",
  legend: "/about/#legend",
  "guides--workflows": "/guides/",
  contributing: "/contributing/",
  license: "/about/#license",
}

/** Repository documents rendered as pages, by repository path. */
export const DOC_ROUTES: Record<string, string> = {
  "README.md": "/",
  "CONTRIBUTING.md": "/contributing/",
  "GOVERNANCE.md": "/governance/",
  "CODE_OF_CONDUCT.md": "/code-of-conduct/",
  "SECTION_CHAMPION_GUIDE.md": "/section-champions/",
  "SECURITY.md": "/security/",
  "guides/README.md": "/guides/",
  "workflows/README.md": "/workflows/",
}

const TEMPLATES = new Set(["guides/GUIDE_TEMPLATE.md", "workflows/WORKFLOW_TEMPLATE.md"])

/** Route of a guide or workflow page, or undefined for files the site does not render. */
function docRoute(repoPath: string): string | undefined {
  if (DOC_ROUTES[repoPath]) return DOC_ROUTES[repoPath]
  if (TEMPLATES.has(repoPath)) return undefined
  const m = /^(guides|workflows)\/([a-z0-9-]+)\.md$/.exec(repoPath)
  return m ? `/${m[1]}/${m[2]}/` : undefined
}

/**
 * Maps every README heading anchor, as GitHub writes it, to the site URL that shows that
 * heading: `#dia-tools` becomes `/list/quantitative-proteomics/#dia-tools`.
 */
export const readmeAnchors = cachedOn(["README.md"], (): Map<string, string> => {
  const anchorMap = new Map<string, string>()
  const slugger = new GithubSlugger()
  let section = "/"
  let inFence = false
  for (const line of readRepoFile("README.md").split("\n")) {
    if (line.startsWith("```")) inFence = !inFence
    if (inFence) continue
    const m = /^(#{2,3}) (.+)$/.exec(line)
    if (!m) continue
    const anchor = slugger.slug(m[2].replace(/\\/g, ""))
    if (m[1] === "##") {
      section = README_NON_SECTIONS[anchor] ?? `/list/${cleanSlug(m[2])}/`
      anchorMap.set(anchor, section)
    } else {
      anchorMap.set(anchor, `${section.split("#")[0]}#${anchor}`)
    }
  }
  return anchorMap
})

/**
 * Every full README entry by name (lowercased), with the headings it sits under and its site
 * URL. Entry anchors follow the list parser: `cleanSlug(name)`, numbered within a section.
 */
export const readmeEntries = cachedOn(
  ["README.md"],
  (): Map<string, { headings: Set<string>; href: string }> => {
    const entries = new Map<string, { headings: Set<string>; href: string }>()
    const slugger = new GithubSlugger()
    let route: string | undefined
    let sectionAnchor = ""
    let subAnchor = ""
    let ids = new Set<string>()
    let inFence = false
    for (const line of readRepoFile("README.md").split("\n")) {
      if (line.startsWith("```")) inFence = !inFence
      if (inFence) continue
      const h = /^(#{2,3}) (.+)$/.exec(line)
      if (h) {
        const anchor = slugger.slug(h[2].replace(/\\/g, ""))
        if (h[1] === "##") {
          route =
            README_NON_SECTIONS[anchor] === undefined ? `/list/${cleanSlug(h[2])}/` : undefined
          sectionAnchor = anchor
          subAnchor = ""
          ids = new Set()
        } else subAnchor = anchor
        continue
      }
      const e = /^- \[((?:[^[\]]|\[[^\]]*\])+)\]\(/.exec(line)
      if (!e || !route) continue
      const name = e[1]
      let id = cleanSlug(name) || "entry"
      for (let n = 2; ids.has(id); n++) id = `${cleanSlug(name)}-${n}`
      ids.add(id)
      // Pointer lines ("See [Section](#...)") are not the entry's home.
      if (/\) - See \[[^\]]+\]\(#[^)]+\)\.?$/.test(line)) continue
      entries.set(name.toLowerCase(), {
        headings: new Set([sectionAnchor, subAnchor].filter(Boolean)),
        href: `${route}#${id}`,
      })
    }
    return entries
  },
)

/**
 * A README heading link whose text names an entry under that heading points at the entry
 * itself: `[FragPipe](../README.md#discovery-proteomics)` opens FragPipe, not the top of the
 * section. On GitHub the same link still lands on the heading.
 */
export function entryHref(href: string, text: string): string | undefined {
  const m = /(?:^|\/)README\.md#([a-z0-9-]+)$/.exec(href)
  if (!m) return undefined
  const entry = readmeEntries().get(text.trim().toLowerCase())
  return entry?.headings.has(m[1]) ? entry.href : undefined
}

/** Site URL of a README heading anchor; a link to a heading that does not exist stops the build. */
function readmeRoute(anchor: string, fromRepoPath: string): string {
  const route = readmeAnchors().get(anchor)
  if (!route)
    throw new Error(`${fromRepoPath} links to README.md#${anchor}, which is not a heading`)
  return route
}

/**
 * Resolves a link found in a repository Markdown file to where it should point on the
 * site. External links pass through; links to rendered documents become site routes; links
 * to anything else point at the file on GitHub.
 */
export function resolveHref(href: string, fromRepoPath: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")) return href

  const hashAt = href.indexOf("#")
  const target = hashAt === -1 ? href : href.slice(0, hashAt)
  const hash = hashAt === -1 ? "" : href.slice(hashAt + 1)

  // A bare "#" points at the page itself.
  if (target === "" && hash === "") return "#"
  if (target === "")
    return fromRepoPath === "README.md" ? readmeRoute(hash, fromRepoPath) : `#${hash}`

  let repoPath = path.normalize(path.join(path.dirname(fromRepoPath), target))
  const isDir = target.endsWith("/") || repoPath === "guides" || repoPath === "workflows"
  repoPath = repoPath.replace(/\/$/, "")
  if (isDir && (repoPath === "guides" || repoPath === "workflows")) repoPath += "/README.md"

  if (repoPath === "README.md" && hash) return readmeRoute(hash, fromRepoPath)
  const route = docRoute(repoPath)
  if (route) return hash ? `${route}#${hash}` : route

  const kind = isDir ? "tree" : "blob"
  return `${GITHUB_REPO}/${kind}/main/${repoPath}${hash ? `#${hash}` : ""}`
}
