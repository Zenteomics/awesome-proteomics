import path from "node:path/posix"
import GithubSlugger from "github-slugger"
import { cachedOn, GITHUB_BLOB, GITHUB_REPO, readRepoFile } from "./repo"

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

  if (target === "")
    return fromRepoPath === "README.md" ? readmeRoute(hash, fromRepoPath) : `#${hash}`

  let repoPath = path.normalize(path.join(path.dirname(fromRepoPath), target))
  if (repoPath.startsWith("./")) repoPath = repoPath.slice(2)
  const isDir = target.endsWith("/") || repoPath === "guides" || repoPath === "workflows"
  repoPath = repoPath.replace(/\/$/, "")
  if (isDir && (repoPath === "guides" || repoPath === "workflows")) repoPath += "/README.md"

  if (repoPath === "README.md" && hash) return readmeRoute(hash, fromRepoPath)
  const route = docRoute(repoPath)
  if (route) return hash ? `${route}#${hash}` : route

  const kind = isDir ? "tree" : "blob"
  return `${GITHUB_REPO}/${kind}/main/${repoPath}${hash ? `#${hash}` : ""}`
}

/** GitHub URL of a repository file, for "edit on GitHub" and "view source" links. */
export function githubUrl(repoPath: string, anchor?: string): string {
  return `${GITHUB_BLOB}/${repoPath}${anchor ? `#${anchor}` : ""}`
}
