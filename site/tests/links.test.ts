import { describe, expect, it } from "vitest"
import { cleanSlug, entryHref, readmeEntries, resolveHref } from "../src/lib/links"
import { getList } from "../src/lib/list"

describe("resolveHref", () => {
  it.each([
    ["https://example.org/x", "README.md", "https://example.org/x"],
    ["#", "README.md", "#"],
    ["guides/beginners-guide.md", "README.md", "/guides/beginners-guide/"],
    ["guides/", "README.md", "/guides/"],
    [
      "../README.md#dia-tools",
      "guides/file-format-cheat-sheet.md",
      "/list/quantitative-proteomics/#dia-tools",
    ],
    ["../README.md#discovery-proteomics", "guides/x.md", "/list/discovery-proteomics/"],
    ["#identification", "README.md", "/list/bioinformatics-computational-tools/#identification"],
    ["./CONTRIBUTING.md#writing-a-guide", "GOVERNANCE.md", "/contributing/#writing-a-guide"],
    ["beginners-guide.md", "guides/compatibility-matrix.md", "/guides/beginners-guide/"],
    ["#the-question", "guides/beginners-guide.md", "#the-question"],
    [
      "GUIDE_TEMPLATE.md",
      "guides/README.md",
      "https://github.com/Zenteomics/awesome-proteomics/blob/main/guides/GUIDE_TEMPLATE.md",
    ],
  ])("%s from %s", (href, from, expected) => {
    expect(resolveHref(href, from)).toBe(expected)
  })

  it("stops on a link to a README heading that does not exist", () => {
    expect(() => resolveHref("../README.md#no-such-heading", "guides/x.md")).toThrow(
      /not a heading/,
    )
  })
})

describe("cleanSlug", () => {
  it("drops ampersands and punctuation", () => {
    expect(cleanSlug("AI & Machine Learning in Proteomics")).toBe(
      "ai-machine-learning-in-proteomics",
    )
    expect(cleanSlug("Targeted / SRM / PRM")).toBe("targeted-srm-prm")
  })
})

describe("entryHref", () => {
  it("sends a tool named under its section to the entry", () => {
    expect(entryHref("../README.md#discovery-proteomics", "FragPipe")).toBe(
      "/list/discovery-proteomics/#fragpipe",
    )
    expect(entryHref("../README.md#statistical-analysis", "MSstats")).toBe(
      "/list/bioinformatics-computational-tools/#msstats",
    )
  })

  it("keeps the heading when the text is not an entry under it", () => {
    expect(entryHref("../README.md#dia-tools", "DIA tools")).toBeUndefined()
    expect(entryHref("../README.md#identification", "FragPipe")).toBeUndefined()
  })

  it("computes the same anchors as the list parser", () => {
    const lookup = readmeEntries()
    for (const e of getList().entries) {
      const found = lookup.get(e.name.toLowerCase())
      if (found && found.href.startsWith(e.href.split("#")[0])) expect(found.href).toBe(e.href)
    }
  })
})
