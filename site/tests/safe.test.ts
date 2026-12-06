import { describe, expect, it } from "vitest"
import { escapeAttr, isOffsite, isSafeUrl, OFFSITE_HTML, sanitizeHtml } from "../src/lib/safe"

const keep = (url: string) => url

describe("sanitizeHtml", () => {
  it.each([
    ["<script>alert(1)</script>", "&lt;script&gt;alert(1)&lt;/script&gt;"],
    ['<img src=x onerror="alert(1)">', '<img src="x">'],
    ["<svg onload=alert(1)>", "&lt;svg onload=alert(1)&gt;"],
    ['<iframe src="https://example.org"></iframe>', "&lt;iframe"],
    ['<p style="color:red" align="center">t</p>', '<p align="center">t</p>'],
    ['<a href="javascript:alert(1)">x</a>', '<a href="#">x</a>'],
    ['<a href=" java\tscript:alert(1)">x</a>', '<a href="#">x</a>'],
    [
      '<a href="https://example.org" onclick="x()">x</a>',
      `<a href="https://example.org"${OFFSITE_HTML}>x</a>`,
    ],
    [
      "<details open><summary>More</summary>body</details>",
      '<details open=""><summary>More</summary>body</details>',
    ],
    ["a <!-- hidden --> b", "a  b"],
  ])("%s", (input, expected) => {
    expect(sanitizeHtml(input, keep)).toContain(expected)
  })

  it("rewrites href and src through the mapper", () => {
    expect(sanitizeHtml('<a href="guides/">g</a>', () => "/guides/")).toBe(
      '<a href="/guides/">g</a>',
    )
  })
})

describe("isSafeUrl", () => {
  it.each([
    ["https://example.org", true],
    ["http://example.org", true],
    ["mailto:someone@example.org", true],
    ["/list/", true],
    ["#anchor", true],
    ["JaVaScRiPt:alert(1)", false],
    ["data:text/html,x", false],
    ["vbscript:x", false],
  ])("%s -> %s", (url, safe) => {
    expect(isSafeUrl(url)).toBe(safe)
  })
})

describe("isOffsite", () => {
  it.each([
    ["https://github.com/Zenteomics/awesome-proteomics", true],
    ["HTTP://Example.org/path", true],
    ["https://awesome.zenteomics.com/list.json", false],
    ["/list/", false],
    ["#anchor", false],
    ["mailto:someone@example.org", false],
  ])("%s -> %s", (url, off) => {
    expect(isOffsite(url)).toBe(off)
  })
})

describe("offsite links in raw HTML", () => {
  it("open in a new tab and point at the note that says so", () => {
    expect(sanitizeHtml('<a href="https://example.org">x</a>', keep)).toBe(
      '<a href="https://example.org" target="_blank" rel="noopener" aria-describedby="new-tab-note">x</a>',
    )
  })

  it("leave links within the site alone", () => {
    expect(sanitizeHtml('<a href="https://awesome.zenteomics.com/">x</a>', keep)).toBe(
      '<a href="https://awesome.zenteomics.com/">x</a>',
    )
  })
})

describe("escapeAttr", () => {
  it("escapes quotes and brackets but keeps entities", () => {
    expect(escapeAttr(`a"b<c>&amp;d&e`)).toBe("a&quot;b&lt;c&gt;&amp;d&amp;e")
  })
})
