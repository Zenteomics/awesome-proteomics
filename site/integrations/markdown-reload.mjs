import { readdirSync } from "node:fs"
import path from "node:path"

/**
 * The pages are built from Markdown outside `site/`, which is not part of the dev server's
 * module graph, so an edit to it would not show until a restart. This watches the repository's
 * Markdown and, on a change, drops the rendered modules and reloads the browser.
 */
export default function markdownReload() {
  return {
    name: "markdown-reload",
    hooks: {
      "astro:server:setup": ({ server }) => {
        const root = path.resolve(process.cwd(), "..")
        const watched = (file) =>
          file.endsWith(".md") && !path.relative(root, file).startsWith(`site${path.sep}`)
        // The watcher takes paths, not globs: the root's Markdown files and two folders.
        const rootDocs = readdirSync(root).filter((f) => f.endsWith(".md"))
        server.watcher.add([
          ...rootDocs.map((f) => path.join(root, f)),
          path.join(root, "guides"),
          path.join(root, "workflows"),
        ])
        // Editors and git often replace a file rather than write it in place: take every event.
        server.watcher.on("all", (_event, file) => {
          if (!watched(file)) return
          for (const env of Object.values(server.environments)) env.moduleGraph.invalidateAll()
          server.ws.send({ type: "full-reload" })
        })
      },
    },
  }
}
