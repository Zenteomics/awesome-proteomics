import { describe, expect, it } from "vitest"
import { renderDoc, renderInline, splitFrontMatter } from "../src/lib/markdown"

describe("splitFrontMatter", () => {
  it("keeps a # inside a quoted value and drops a trailing comment", () => {
    const { meta } = splitFrontMatter(
      '---\ntitle: "Tools # 2"\nstatus: current  # current | outdated\n---\nBody\n',
    )
    expect(meta.title).toBe("Tools # 2")
    expect(meta.status).toBe("current")
  })
})

describe("renderDoc", () => {
  it("takes the title from the first heading outside a code block", () => {
    const doc = renderDoc("```sh\n# a shell comment\n```\n\n# Real Title\n\nText.\n", "guides/x.md")
    expect(doc.title).toBe("Real Title")
  })
})

describe("links", () => {
  it("open off-site pages in a new tab", () => {
    expect(renderInline("[Sage](https://github.com/lazear/sage)")).toBe(
      '<a href="https://github.com/lazear/sage" target="_blank" rel="noopener" aria-describedby="new-tab-note" class="ext">Sage</a>',
    )
  })

  it("keep links within the site in the same tab", () => {
    expect(renderInline("[DIA tools](#dia-tools)")).toBe(
      '<a href="/list/quantitative-proteomics/#dia-tools">DIA tools</a>',
    )
  })
})
