import { describe, expect, it } from "vitest"
import { cleanSlug, resolveHref } from "../src/lib/links"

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
