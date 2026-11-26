import { htmlToText, renderDoc, type Doc } from "./markdown"
import { cachedOn, listMarkdown, readRepoFile } from "./repo"

export interface Article extends Doc {
  kind: "guides" | "workflows"
  slug: string
  repoPath: string
  route: string
  /** The TL;DR or "What this does" lead, as plain text. */
  summary: string
  author?: string
  lastReviewed?: string
  status?: string
  tags: string[]
}

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined)

function leadOf(repoPath: string): string {
  const body = readRepoFile(repoPath)
  const m = /^>?\s*\*\*(?:TL;DR|What this does):\*\*\s*(.+)$/m.exec(body)
  if (!m) return ""
  return m[1]
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim()
}

/** First paragraph of rendered HTML as plain text, for documents without a TL;DR. */
function firstParagraph(html: string): string {
  const m = /<p>([\s\S]*?)<\/p>/.exec(html)
  return m ? htmlToText(m[1]).replace(/\s+/g, " ").trim() : ""
}

function load(kind: Article["kind"]): Article[] {
  return listMarkdown(kind)
    .filter((p) => !/\/(README|[A-Z_]+_TEMPLATE)\.md$/.test(p))
    .map((repoPath) => {
      const doc = renderDoc(readRepoFile(repoPath), repoPath)
      const slug = repoPath.replace(/^.*\//, "").replace(/\.md$/, "")
      return {
        ...doc,
        kind,
        slug,
        repoPath,
        route: `/${kind}/${slug}/`,
        summary: leadOf(repoPath) || firstParagraph(doc.html),
        author: str(doc.meta.author),
        lastReviewed: str(doc.meta.last_reviewed),
        status: str(doc.meta.status),
        tags: Array.isArray(doc.meta.tags) ? doc.meta.tags : [],
      }
    })
}

// Guides link into the README, so a README change re-renders them too.
const sources = (kind: string) => ["README.md", ...listMarkdown(kind)]
export const getGuides = cachedOn(sources("guides"), () => load("guides"))
export const getWorkflows = cachedOn(sources("workflows"), () => load("workflows"))

export interface CommunityDoc {
  slug: string
  repoPath: string
  label: string
  blurb: string
}

/** Project documents rendered as top-level pages. */
export const COMMUNITY_DOCS: CommunityDoc[] = [
  {
    slug: "contributing",
    repoPath: "CONTRIBUTING.md",
    label: "Contributing",
    blurb: "Add an entry, write a guide, or share a workflow.",
  },
  {
    slug: "governance",
    repoPath: "GOVERNANCE.md",
    label: "Governance",
    blurb: "Roles, decisions, and how the taxonomy evolves.",
  },
  {
    slug: "section-champions",
    repoPath: "SECTION_CHAMPION_GUIDE.md",
    label: "Section champions",
    blurb: "Keep one corner of the list current.",
  },
  {
    slug: "code-of-conduct",
    repoPath: "CODE_OF_CONDUCT.md",
    label: "Code of conduct",
    blurb: "How we treat each other here.",
  },
  {
    slug: "security",
    repoPath: "SECURITY.md",
    label: "Security",
    blurb: "How the site is protected and how to report a problem.",
  },
]

/** The intro document of a folder (`guides/README.md`), without its title. */
export function folderIntro(kind: Article["kind"]): Doc {
  return renderDoc(readRepoFile(`${kind}/README.md`), `${kind}/README.md`)
}
