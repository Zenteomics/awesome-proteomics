/**
 * The list's legend. Each README entry ends with these markers: bracketed code tags for
 * interface and data type, emoji for status and platform.
 */
export type TagGroup = "interface" | "data" | "status" | "platform"

export interface TagDef {
  /** URL segment and filter key. */
  slug: string
  /** The marker exactly as it appears in the README. */
  marker: string
  /** Short label shown on chips. */
  label: string
  /** What the tag means, from the README legend. */
  meaning: string
  group: TagGroup
}

export const TAG_GROUPS: { key: TagGroup; title: string; blurb: string }[] = [
  { key: "interface", title: "Interface", blurb: "How you use it" },
  { key: "data", title: "Data type", blurb: "What it processes" },
  { key: "status", title: "Status", blurb: "Maturity and licensing" },
  { key: "platform", title: "Platform", blurb: "Shown only when support is restricted" },
]

export const TAGS: TagDef[] = [
  {
    slug: "cli",
    marker: "`[CLI]`",
    label: "CLI",
    meaning: "Runs from the command line (terminal tool or script)",
    group: "interface",
  },
  {
    slug: "gui",
    marker: "`[GUI]`",
    label: "GUI",
    meaning: "Graphical desktop or web application",
    group: "interface",
  },
  {
    slug: "api",
    marker: "`[API]`",
    label: "API",
    meaning: "Importable library or package you call from code (Python, R, and similar)",
    group: "interface",
  },
  {
    slug: "dda",
    marker: "`[DDA]`",
    label: "DDA",
    meaning: "Data-dependent acquisition",
    group: "data",
  },
  {
    slug: "dia",
    marker: "`[DIA]`",
    label: "DIA",
    meaning: "Data-independent acquisition (includes SWATH)",
    group: "data",
  },
  {
    slug: "label-free",
    marker: "`[Label-Free]`",
    label: "Label-Free",
    meaning: "Label-free quantification",
    group: "data",
  },
  {
    slug: "tmt",
    marker: "`[TMT]`",
    label: "TMT",
    meaning: "Isobaric labeling (TMT / iTRAQ)",
    group: "data",
  },
  {
    slug: "silac",
    marker: "`[SILAC]`",
    label: "SILAC",
    meaning: "Metabolic labeling (SILAC)",
    group: "data",
  },
  {
    slug: "targeted",
    marker: "`[Targeted]`",
    label: "Targeted",
    meaning: "Targeted assays (SRM / PRM)",
    group: "data",
  },
  {
    slug: "academic",
    marker: "🎓",
    label: "🎓 Academic",
    meaning: "Free for academic and non-profit use; commercial use needs a license",
    group: "status",
  },
  {
    slug: "commercial",
    marker: "💰",
    label: "💰 Commercial",
    meaning: "Paid for everyone, or runs only inside paid software",
    group: "status",
  },
  {
    slug: "container",
    marker: "📦",
    label: "📦 Container",
    meaning: "Containerized image available (Docker / Singularity)",
    group: "status",
  },
  {
    slug: "production",
    marker: "🏭",
    label: "🏭 Production",
    meaning: "Production-grade / built for high throughput",
    group: "status",
  },
  {
    slug: "experimental",
    marker: "🧪",
    label: "🧪 Experimental",
    meaning: "Experimental / research-stage",
    group: "status",
  },
  { slug: "linux", marker: "🐧", label: "🐧 Linux", meaning: "Linux", group: "platform" },
  { slug: "windows", marker: "🪟", label: "🪟 Windows", meaning: "Windows", group: "platform" },
  { slug: "macos", marker: "🍎", label: "🍎 macOS", meaning: "macOS", group: "platform" },
]

export const TAG_BY_SLUG = new Map(TAGS.map((t) => [t.slug, t]))

/** Orders tag slugs the way the legend lists them. */
export function sortTags(slugs: Iterable<string>): string[] {
  const order = new Map(TAGS.map((t, i) => [t.slug, i]))
  return [...new Set(slugs)].sort((a, b) => (order.get(a) ?? 99) - (order.get(b) ?? 99))
}
