/**
 * The tool finder's rules, shared by the finder page and its tests. Everything here is pure:
 * no DOM and no file access, so the page's browser script can import it.
 */

/** How spectra were acquired. */
export const ACQUISITION = ["dda", "dia", "targeted"] as const
/** How peptides are quantified. */
export const QUANTIFICATION = ["label-free", "tmt", "silac"] as const
export const INTERFACES = ["cli", "gui", "api"] as const
export const PLATFORMS = ["linux", "windows", "macos"] as const

/** Sections that hold databases and repositories; the browse page lists them, the finder does not. */
export const DATABASE_SECTIONS = [
  "Data Repositories & Standards",
  "Protein Databases & Knowledge Bases",
]

/** Licence answers: any licence, no paid tools, or neither paid nor academic-only tools. */
export type Licence = "" | "no-paid" | "open"

export interface FinderQuery {
  acq: string
  quant: string
  os: string
  ui: string
  licence: Licence
  /** Area keys ("Section / Sub-section"); empty means every area. */
  tasks: string[]
}

export const EMPTY_QUERY: FinderQuery = {
  acq: "",
  quant: "",
  os: "",
  ui: "",
  licence: "",
  tasks: [],
}

export const isSoftware = (tags: readonly string[]) =>
  tags.some((t) => (INTERFACES as readonly string[]).includes(t))

/**
 * Whether a tool can answer one data question. A tool that names the answer is listed; a
 * software tool that names no option of that question (no acquisition mode, no labelling) may
 * still handle it and stays in as unlisted; a tool that names only other options does not.
 */
function dataFit(
  tags: readonly string[],
  answer: string,
  family: readonly string[],
): "listed" | "unlisted" | "no" {
  if (!answer || tags.includes(answer)) return "listed"
  return isSoftware(tags) && !tags.some((t) => family.includes(t)) ? "unlisted" : "no"
}

export interface Fit {
  /** Data questions the tool does not name an answer for (shown as a note). */
  unlisted: ("acq" | "quant")[]
}

/** The tool's fit to the query, or undefined when it does not match. */
export function fit(tags: readonly string[], area: string, q: FinderQuery): Fit | undefined {
  if (q.tasks.length && !q.tasks.includes(area)) return undefined
  const acq = dataFit(tags, q.acq, ACQUISITION)
  const quant = dataFit(tags, q.quant, QUANTIFICATION)
  if (acq === "no" || quant === "no") return undefined
  if (q.ui && !tags.includes(q.ui)) return undefined
  // 💰 is paid for everyone; 🎓 is free for academic and non-profit use only.
  if (q.licence && tags.includes("commercial")) return undefined
  if (q.licence === "open" && tags.includes("academic")) return undefined
  // A tool without platform marks is broadly cross-platform.
  const marks = tags.filter((t) => (PLATFORMS as readonly string[]).includes(t))
  if (q.os && marks.length && !marks.includes(q.os)) return undefined
  const unlisted: Fit["unlisted"] = []
  if (acq === "unlisted") unlisted.push("acq")
  if (quant === "unlisted") unlisted.push("quant")
  return { unlisted }
}

/** Reads a query from URL parameters, including the parameter names of earlier finder links. */
export function readQuery(params: URLSearchParams): FinderQuery {
  const q: FinderQuery = {
    acq: params.get("acq") ?? "",
    quant: params.get("quant") ?? "",
    os: params.get("os") ?? "",
    ui: params.get("ui") ?? "",
    licence: (params.get("licence") ?? "") as Licence,
    tasks: (params.get("task") ?? "").split("|").filter(Boolean),
  }
  // Earlier links asked one "data" question and a "cost" question.
  const data = params.get("data") ?? ""
  if (data && !q.acq && (ACQUISITION as readonly string[]).includes(data)) q.acq = data
  if (data && !q.quant && (QUANTIFICATION as readonly string[]).includes(data)) q.quant = data
  const cost = params.get("cost") ?? (params.get("free") === "1" ? "free" : "")
  if (!q.licence && cost === "academic") q.licence = "no-paid"
  if (!q.licence && cost === "free") q.licence = "open"
  return q
}

export function writeQuery(q: FinderQuery): URLSearchParams {
  const params = new URLSearchParams()
  for (const k of ["acq", "quant", "os", "ui", "licence"] as const) if (q[k]) params.set(k, q[k])
  if (q.tasks.length) params.set("task", q.tasks.join("|"))
  return params
}

export interface AreaEntry {
  sectionTitle: string
  subTitle?: string
  tags: readonly string[]
  legacy: boolean
}

export const areaOf = (e: Pick<AreaEntry, "sectionTitle" | "subTitle">) =>
  e.subTitle ? `${e.sectionTitle} / ${e.subTitle}` : e.sectionTitle

export interface Area {
  key: string
  label: string
  section: string
  tools: number
}

/**
 * The finder's areas: sections and sub-sections that mostly hold software (at least three tools
 * and a third of their entries), outside the database sections and Deprecated & Legacy.
 */
export function areas(entries: readonly AreaEntry[]): Area[] {
  const groups = new Map<string, { label: string; section: string; total: number; tools: number }>()
  for (const e of entries) {
    if (e.legacy || DATABASE_SECTIONS.includes(e.sectionTitle)) continue
    const key = areaOf(e)
    const g = groups.get(key) ?? {
      label: e.subTitle ?? e.sectionTitle,
      section: e.sectionTitle,
      total: 0,
      tools: 0,
    }
    g.total++
    if (isSoftware(e.tags)) g.tools++
    groups.set(key, g)
  }
  return [...groups]
    .filter(([, g]) => g.tools >= 3 && g.tools / g.total >= 1 / 3)
    .map(([key, g]) => ({ key, label: g.label, section: g.section, tools: g.tools }))
}

/** Splits an area key into its section and sub-section; sub-section titles may contain " / ". */
export function splitArea(key: string): { section: string; sub: string } {
  const cut = key.indexOf(" / ")
  return cut < 0
    ? { section: "", sub: key }
    : { section: key.slice(0, cut), sub: key.slice(cut + 3) }
}

export interface ArrangedArea<T> {
  area: string
  /** Tools that name every data answer asked (all tools when no data question is asked). */
  named: T[]
  /** Tools that do not say whether they handle the data asked about. */
  unnamed: T[]
}

export interface Arranged<T> {
  areas: ArrangedArea<T>[]
  named: number
  unnamed: number
}

/**
 * Groups matching tools by area. Areas with named tools come first, in list order; unnamed
 * tools stay apart so the page can fold them away. An area with no named tool keeps its
 * unnamed ones, so an answer is never empty while software exists for the task.
 */
export function arrange<T>(
  items: readonly T[],
  tagsOf: (t: T) => readonly string[],
  areaOfItem: (t: T) => string,
  q: FinderQuery,
): Arranged<T> {
  const byArea = new Map<string, ArrangedArea<T>>()
  let named = 0
  let unnamed = 0
  for (const item of items) {
    const f = fit(tagsOf(item), areaOfItem(item), q)
    if (!f) continue
    const area = areaOfItem(item)
    const a = byArea.get(area) ?? { area, named: [], unnamed: [] }
    if (f.unlisted.length) {
      a.unnamed.push(item)
      unnamed++
    } else {
      a.named.push(item)
      named++
    }
    byArea.set(area, a)
  }
  const all = [...byArea.values()]
  return {
    areas: [...all.filter((a) => a.named.length), ...all.filter((a) => !a.named.length)],
    named,
    unnamed,
  }
}

/** "1 tool", "3 tools". */
export const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? "" : "s"}`
