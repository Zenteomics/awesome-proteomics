// Turns a lychee JSON report into the site's link-health data and a Markdown report.
//
//   node site/scripts/link-health.mjs LYCHEE_JSON --report REPORT_MD
//
// Writes src/data/link-health.json: every link that failed this run, the date it first failed,
// and whether it also failed the run before (`confirmed`). Entries flag only confirmed links, so
// a host that is down for an afternoon is not reported. Links that pass are dropped.
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const OUT = path.join(SITE, "src", "data", "link-health.json")

const [input, flag, reportPath] = process.argv.slice(2)
if (!input || (flag && flag !== "--report")) {
  console.error("usage: link-health.mjs LYCHEE_JSON [--report REPORT_MD]")
  process.exit(2)
}

const run = JSON.parse(await readFile(input, "utf8"))
if (!run.total) throw new Error(`${input} checked no links; not writing ${OUT}`)

/** url -> { status, files } for every failure and timeout in this run. */
const failing = new Map()
for (const [map, fallback] of [
  [run.error_map, "error"],
  [run.timeout_map, "timeout"],
]) {
  for (const [file, rows] of Object.entries(map ?? {})) {
    for (const row of rows) {
      const status = row.status?.code ? String(row.status.code) : fallback
      const seen = failing.get(row.url) ?? { status, files: new Set() }
      seen.files.add(file)
      failing.set(row.url, seen)
    }
  }
}

// More failures than successes means the runner's network failed, not the links.
if (failing.size > run.total / 2) {
  throw new Error(`${failing.size} of ${run.total} links failed; not writing ${OUT}`)
}

let previous = { failing: {} }
try {
  previous = JSON.parse(await readFile(OUT, "utf8"))
} catch {}

const today = new Date().toISOString().slice(0, 10)
const out = { checked: today, failing: {} }
for (const url of [...failing.keys()].sort()) {
  const before = previous.failing?.[url]
  out.failing[url] = {
    since: before?.since ?? today,
    status: failing.get(url).status,
    confirmed: !!before,
  }
}
await writeFile(OUT, `${JSON.stringify(out, null, 2)}\n`)

const confirmed = Object.entries(out.failing).filter(([, f]) => f.confirmed)
const fresh = Object.entries(out.failing).filter(([, f]) => !f.confirmed)
const line = ([url, f]) =>
  `- ${url} (${f.status}, failing since ${f.since}) in ${[...failing.get(url).files].join(", ")}`
const report = [
  `Checked ${run.total} links on ${today}: ${failing.size} failing.`,
  "",
  `### Failing two checks in a row (${confirmed.length})`,
  "",
  ...(confirmed.length ? confirmed.map(line) : ["None."]),
  "",
  `### Failing for the first time (${fresh.length})`,
  "",
  ...(fresh.length ? fresh.map(line) : ["None."]),
  "",
  "Entries on the website flag the links in the first group.",
  "",
].join("\n")
if (reportPath) await writeFile(reportPath, report)
console.log(`${failing.size} failing (${confirmed.length} confirmed); wrote ${OUT}`)
