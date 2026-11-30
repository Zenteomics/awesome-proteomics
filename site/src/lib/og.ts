import { readFileSync } from "node:fs"
import path from "node:path"
import { Resvg } from "@resvg/resvg-js"
import satori from "satori"
import { COMMUNITY_DOCS, getGuides, getWorkflows } from "./docs"
import { filterTags, getList } from "./list"
import { TAGS } from "./tags"

/** A link-preview card: 1200 x 630, the size LinkedIn, Bluesky and Slack expect. */
export interface OgCard {
  /** Page path without slashes at the ends; the image is served at /og/<path>.png. */
  path: string
  eyebrow: string
  title: string
  subtitle: string
  stat?: string
}

const SITE = process.cwd()
const font = (pkg: string, file: string) =>
  readFileSync(path.join(SITE, "node_modules", "@fontsource", pkg, "files", file))
const FONTS = [
  {
    name: "Inter",
    data: font("inter", "inter-latin-400-normal.woff"),
    weight: 400 as const,
    style: "normal" as const,
  },
  {
    name: "Inter",
    data: font("inter", "inter-latin-700-normal.woff"),
    weight: 700 as const,
    style: "normal" as const,
  },
  {
    name: "Mono",
    data: font("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"),
    weight: 400 as const,
    style: "normal" as const,
  },
]
const MARK = `data:image/svg+xml;base64,${readFileSync(path.join(SITE, "public", "brand", "awesome-proteomics-mark-on-dark.svg")).toString("base64")}`

// Brand Toolchain colours on the dark surface.
const C = {
  surface: "#151515",
  ink: "#f4eed7",
  muted: "#a39b88",
  accent: "#f7a41d",
  border: "#2b2822",
}

const clip = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s)

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } }
const h = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra: Record<string, unknown> = {},
): Node => ({
  type,
  props: { style, children, ...extra },
})

function card(c: OgCard): Node {
  return h(
    "div",
    // Satori adds padding outside width and height, so the content box is the card minus padding.
    {
      width: 1200 - 144,
      height: 630 - 128,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "64px 72px",
      background: C.surface,
      fontFamily: "Inter",
    },
    [
      h("div", { display: "flex", alignItems: "center", justifyContent: "space-between" }, [
        h("div", { display: "flex", alignItems: "center", gap: 18 }, [
          h("img", { width: 147, height: 72 }, undefined, { src: MARK, width: 147, height: 72 }),
          h("span", { fontFamily: "Mono", fontSize: 28, color: C.ink }, "awesome-proteomics"),
        ]),
        h(
          "span",
          {
            fontFamily: "Mono",
            fontSize: 22,
            color: C.accent,
            textTransform: "uppercase",
            letterSpacing: 2,
          },
          c.eyebrow,
        ),
      ]),
      h("div", { display: "flex", flexDirection: "column", gap: 22 }, [
        h(
          "div",
          {
            fontSize: c.title.length > 48 ? 56 : 68,
            fontWeight: 700,
            color: C.ink,
            lineHeight: 1.1,
            letterSpacing: -1.5,
          },
          clip(c.title, 90),
        ),
        h("div", { fontSize: 28, color: C.muted, lineHeight: 1.4 }, clip(c.subtitle, 170)),
      ]),
      h(
        "div",
        {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: `2px solid ${C.border}`,
          paddingTop: 26,
        },
        [
          h("div", { display: "flex", alignItems: "center", gap: 14 }, [
            h("div", { width: 14, height: 14, background: C.accent, borderRadius: 2 }),
            h(
              "span",
              { fontFamily: "Mono", fontSize: 24, color: C.muted },
              "awesome.zenteomics.com",
            ),
          ]),
          h("span", { fontFamily: "Mono", fontSize: 24, color: C.ink }, c.stat ?? ""),
        ],
      ),
    ],
  )
}

/** Renders a card to PNG. */
export async function renderOg(c: OgCard): Promise<Buffer> {
  const svg = await satori(card(c) as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: FONTS,
  })
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng()
}

let cards: OgCard[] | undefined

/** Every page that gets its own card. Pages without one use the site card. */
export function ogCards(): OgCard[] {
  if (cards) return cards
  const { sections, entries, meta } = getList()
  cards = [
    {
      path: "browse",
      eyebrow: "Browse",
      title: "Every entry, one page",
      subtitle:
        "Search and filter the whole list by name, data type, interface, status and platform.",
      stat: `${entries.length} entries`,
    },
    {
      path: "finder",
      eyebrow: "Finder",
      title: "Find a tool for your data",
      subtitle:
        "Pick your data, your computer and how you work; the list narrows to software that fits.",
    },
    {
      path: "list",
      eyebrow: "Contents",
      title: "Sections",
      subtitle: meta.tagline,
      stat: `${sections.length} sections`,
    },
    {
      path: "changes",
      eyebrow: "Changelog",
      title: "Recent changes",
      subtitle:
        "Entries added to, removed from, and edited in the list, from the reviewed history.",
    },
    {
      path: "tags",
      eyebrow: "Legend",
      title: "Tags",
      subtitle: "Find proteomics tools by interface, data type, status and platform.",
    },
    {
      path: "guides",
      eyebrow: "Guides",
      title: "Guides",
      subtitle:
        "Opinionated deep-dives, decision trees, and practical references for proteomics practitioners.",
    },
    {
      path: "workflows",
      eyebrow: "Workflows",
      title: "Workflows",
      subtitle: "Start-to-finish pipelines for common proteomics experiments.",
    },
    ...sections.map((s) => ({
      path: s.route.replace(/^\/|\/$/g, ""),
      eyebrow: `Section ${String(s.index).padStart(2, "0")}`,
      title: s.title,
      subtitle: s.introText ?? meta.tagline,
      stat: `${s.count} entries`,
    })),
    ...[...getGuides(), ...getWorkflows()].map((a) => ({
      path: a.route.replace(/^\/|\/$/g, ""),
      eyebrow: a.kind === "guides" ? "Guide" : "Workflow",
      title: a.title,
      subtitle: a.summary,
      stat: a.lastReviewed ? `Reviewed ${a.lastReviewed}` : undefined,
    })),
    ...COMMUNITY_DOCS.map((d) => ({
      path: d.slug,
      eyebrow: "Community",
      title: d.label,
      subtitle: d.blurb,
    })),
    ...TAGS.map((t) => ({
      path: `tags/${t.slug}`,
      eyebrow: "Tag",
      title:
        t.group === "interface" || t.group === "data" ? `[${t.label}] tools` : `${t.label} tools`,
      subtitle: t.meaning,
      stat: `${entries.filter((e) => filterTags(e).includes(t.slug)).length} entries`,
    })),
  ]
  return cards
}

/** The card image for a page path such as `/list/dia-tools/`, or the site card. */
export function ogImageFor(pathname: string): string {
  const key = pathname.replace(/^\/|\/$/g, "")
  return ogCards().some((c) => c.path === key) ? `/og/${key}.png` : "/og-image.png"
}
