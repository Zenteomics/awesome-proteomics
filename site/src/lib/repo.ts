import { readFileSync, readdirSync, statSync } from "node:fs"
import path from "node:path"

/** The site is built from the repository it lives in: `site/` sits one level below the root. */
export const REPO_ROOT = path.resolve(process.cwd(), "..")

export const GITHUB_REPO = "https://github.com/Zenteomics/awesome-proteomics"
export const GITHUB_BLOB = `${GITHUB_REPO}/blob/main`
export const GITHUB_EDIT = `${GITHUB_REPO}/edit/main`
export const NEW_ENTRY_URL = `${GITHUB_REPO}/issues/new?template=new-entry.yaml`
export const BROKEN_LINK_URL = `${GITHUB_REPO}/issues/new?template=broken-link.yaml`
export const GUIDE_PROPOSAL_URL = `${GITHUB_REPO}/issues/new?template=guide-proposal.yaml`

/** Reads a file by its path relative to the repository root, such as `guides/README.md`. */
export function readRepoFile(repoPath: string): string {
  return readFileSync(path.join(REPO_ROOT, repoPath), "utf8")
}

/** Lists the Markdown files of one repository folder, by repository path. */
export function listMarkdown(dir: string): string[] {
  return readdirSync(path.join(REPO_ROOT, dir))
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => `${dir}/${name}`)
}

/**
 * Memoizes `build` until one of the repository files it reads changes on disk, so the dev
 * server picks up Markdown edits without re-parsing on every call.
 */
export function cachedOn<T>(repoPaths: string[], build: () => T): () => T {
  let stamp = ""
  let value: T | undefined
  return () => {
    const now = repoPaths.map((p) => statSync(path.join(REPO_ROOT, p)).mtimeMs).join(",")
    if (value === undefined || now !== stamp) {
      value = build()
      stamp = now
    }
    return value
  }
}
