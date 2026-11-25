// @ts-check
import { createHash } from "node:crypto"
import { readFile, readdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

/**
 * Astro writes a per-page CSP meta tag with a hash for every inline script and style it
 * processes, but not for `is:inline` scripts, and a meta tag cannot set frame-ancestors.
 * Cloudflare's `_headers` file cannot vary by page, so this hashes every inline script and
 * style in the built pages into one header policy, which then needs no 'unsafe-inline'.
 *
 * `public/_headers` carries the placeholders `{{script-src}}` and `{{style-src}}`.
 * @returns {import("astro").AstroIntegration}
 */
export default function cspHeader() {
  return {
    name: "csp-header",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const out = fileURLToPath(dir)
        const scripts = new Set()
        const styles = new Set()
        for (const file of await htmlFiles(out)) {
          const html = await readFile(file, "utf8")
          for (const m of html.matchAll(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
            const [, tag, attrs, body] = m
            if (!body || /\ssrc=/.test(attrs) || /type="application\/(ld\+)?json"/.test(attrs))
              continue
            const hash = `'sha256-${createHash("sha256").update(body).digest("base64")}'`
            ;(tag === "script" ? scripts : styles).add(hash)
          }
        }
        const headersPath = path.join(out, "_headers")
        const template = await readFile(headersPath, "utf8")
        if (!template.includes("{{script-src}}") || !template.includes("{{style-src}}")) {
          throw new Error("_headers lacks the {{script-src}} and {{style-src}} placeholders")
        }
        const join = (/** @type {Set<string>} */ set) => [...set].sort().join(" ")
        await writeFile(
          headersPath,
          template.replace("{{script-src}}", join(scripts)).replace("{{style-src}}", join(styles)),
        )
        logger.info(`CSP header: ${scripts.size} script and ${styles.size} style hashes`)
      },
    },
  }
}

/** @param {string} dir @returns {Promise<string[]>} */
async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })
  return entries
    .filter((e) => e.isFile() && e.name.endsWith(".html"))
    .map((e) => path.join(e.parentPath, e.name))
}
