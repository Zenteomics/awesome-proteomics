import { describe, expect, it } from "vitest"
import { filterTags, parseReadme, ReadmeError } from "../src/lib/list"

/** A minimal README in the list's format; links stay external so no anchors are resolved. */
function readme(body: string): string {
  return [
    "## Contents",
    "",
    "## Example Tools",
    "",
    "_Last Verified: Q2 2026_",
    "",
    "> What this section covers.",
    "",
    body,
    "",
    "## Contributing",
    "",
  ].join("\n")
}

function problemsOf(body: string): string[] {
  try {
    parseReadme(readme(body))
    return []
  } catch (e) {
    if (e instanceof ReadmeError) return e.problems.map((p) => p.message)
    throw e
  }
}

describe("parseReadme", () => {
  it("reads entries, tags and sub-sections", () => {
    const list = parseReadme(
      readme(
        [
          "- [Tool A](https://a.example.org) - Searches spectra. `[DDA]` `[CLI]` 🐧",
          "",
          "### Sub Part",
          "",
          "- [Tool B](https://b.example.org) - Quantifies peptides ([paper](https://doi.org/10.1/x)). `[DIA]` 💰",
        ].join("\n"),
      ),
    )
    expect(list.sections).toHaveLength(1)
    const [s] = list.sections
    expect(s.title).toBe("Example Tools")
    expect(s.route).toBe("/list/example-tools/")
    expect(s.lastVerified).toBe("Q2 2026")
    expect(s.introText).toBe("What this section covers.")
    expect(s.count).toBe(2)
    expect(s.subsections.map((x) => x.anchor)).toEqual(["sub-part"])

    const [a, b] = list.entries
    expect(a.tags).toEqual(["dda", "cli", "linux"])
    expect(a.descHtml).toBe("Searches spectra.")
    expect(b.tags).toEqual(["dia", "commercial"])
    expect(b.subTitle).toBe("Sub Part")
    expect(b.descHtml).toContain('<a href="https://doi.org/10.1/x"')
  })

  it("keeps a benchmark link written after the tags in the description", () => {
    const list = parseReadme(
      readme(
        "- [Tool](https://t.example.org) - Does DIA. `[DIA]` 🪟 ([benchmark](https://doi.org/10.1/b))",
      ),
    )
    expect(list.entries[0].tags).toEqual(["dia", "windows"])
    expect(list.entries[0].descHtml).toContain("benchmark</a>)")
  })

  it("marks the essential-tools box as featured and does not count it", () => {
    const list = parseReadme(
      readme(
        [
          "**Essential tools** (see full entries):",
          "",
          "- [Tool](https://t.example.org) - Pointer. `[CLI]`",
          "",
          "### Home",
          "",
          "- [Tool](https://t.example.org) - Primary entry. `[CLI]`",
        ].join("\n"),
      ),
    )
    expect(list.entries).toHaveLength(1)
    expect(list.sections[0].count).toBe(1)
  })

  it("keeps entries under a group label as primary entries", () => {
    const list = parseReadme(
      readme(
        [
          "**Search engines**",
          "",
          "- [Tool A](https://a.example.org) - Searches. `[CLI]`",
          "",
          "**Rescoring**",
          "",
          "- [Tool B](https://b.example.org) - Rescores. `[CLI]`",
        ].join("\n"),
      ),
    )
    expect(list.entries.map((e) => [e.name, e.featured])).toEqual([
      ["Tool A", false],
      ["Tool B", false],
    ])
    const labels = list.sections[0].blocks.flatMap((b) => (b.kind === "entries" ? [b.label] : []))
    expect(labels).toEqual(["Search engines", "Rescoring"])
  })

  it("renders a See line in place but counts only the primary entry", () => {
    const list = parseReadme(
      readme(
        [
          "- [Tool](https://t.example.org) - Primary entry. `[CLI]`",
          "",
          "### Elsewhere",
          "",
          "- [Tool](https://t.example.org) - See [Identification](#identification).",
          "- [Other](https://o.example.org) - See also the primary entry above. `[GUI]`",
        ].join("\n"),
      ),
    )
    expect(list.entries.map((e) => e.name)).toEqual(["Tool", "Other"])
    expect(list.sections[0].count).toBe(2)
    expect(list.sections[0].subsections[0].count).toBe(1)
    const shown = list.sections[0].subsections[0].blocks.flatMap((b) =>
      b.kind === "entries" ? b.entries.map((e) => e.name) : [],
    )
    expect(shown).toEqual(["Tool", "Other"])
  })

  it.each([
    ["- [Tool](https://t.example.org) Missing separator.", "entry must read"],
    ["- [Tool](t.example.org) - Relative link.", "absolute http(s) URL"],
    ["- [Tool](javascript:alert(1)) - Script link.", "absolute http(s) URL"],
    ["- [Tool](https://t.example.org) - Unknown tag. `[DDX]`", "unknown tag `[DDX]`"],
    [
      "- [Tool](https://t.example.org) - Tags mid-line. `[DDA]` `[CLI]` ([a](https://a.example.org), [b](https://b.example.org))",
      "tag `[DDA]` must close the line",
    ],
    ["- [Tool](https://t.example.org) - Uses `[DDX]` inline. `[CLI]`", "unknown tag `[DDX]`"],
    ["- [Tool](https://t.example.org) - Fast. `[CLI]` 🚀", "unknown mark 🚀"],
    ["- [Tool](https://t.example.org) - Repeats. `[CLI]` `[CLI]`", "repeats a tag"],
    ["- [Tool](https://t.example.org) - Unclosed (paren. `[CLI]`", "unbalanced"],
    ["- [Tool](https://t.example.org) - `[CLI]`", "no description"],
  ])("rejects %s", (line, message) => {
    expect(problemsOf(line).join("\n")).toContain(message)
  })

  it("rejects an entry without a link", () => {
    expect(problemsOf("- Legacy Tool (historical) - No public page remains.")).toEqual([
      "entry has no link; write `- [Name](https://link) - One-line description.`",
    ])
  })

  it("skips a one-line details block and keeps reading after it", () => {
    const list = parseReadme(
      readme(
        [
          "<details><summary>Notes</summary>Hidden.</details>",
          "- [Tool](https://t.example.org) - Still listed.",
        ].join("\n"),
      ),
    )
    expect(list.entries.map((e) => e.name)).toEqual(["Tool"])
  })

  it("rejects a malformed Last Verified date", () => {
    const src = readme("- [Tool](https://t.example.org) - Fine.").replace("Q2 2026", "spring")
    expect(() => parseReadme(src)).toThrow(/Last Verified must read like/)
  })

  it("reports every problem with its line number", () => {
    try {
      parseReadme(
        readme(["- [A](x) - Bad link.", "- [B](https://b.example.org) Bad separator."].join("\n")),
      )
      expect.unreachable()
    } catch (e) {
      expect((e as ReadmeError).problems.map((p) => p.line)).toEqual([9, 10])
    }
  })

  it("lets unmarked software match every platform filter", () => {
    const list = parseReadme(
      readme(
        [
          "- [Everywhere](https://e.example.org) - Runs anywhere. `[CLI]`",
          "- [Windows Only](https://w.example.org) - Runs on Windows. `[GUI]` 🪟",
          "- [A Database](https://d.example.org) - Not software.",
        ].join("\n"),
      ),
    )
    const [everywhere, windows, database] = list.entries.map(filterTags)
    expect(everywhere).toEqual(["cli", "linux", "windows", "macos"])
    expect(windows).toEqual(["gui", "windows"])
    expect(database).toEqual([])
  })

  it("reads the academic and commercial license marks", () => {
    const list = parseReadme(
      readme(
        [
          "- [Academic Tool](https://a.example.org) - Free for labs. `[CLI]` 🎓 🐧",
          "- [Paid Tool](https://p.example.org) - Paid for everyone. `[GUI]` 💰",
        ].join("\n"),
      ),
    )
    expect(list.entries.map((e) => e.tags)).toEqual([
      ["cli", "academic", "linux"],
      ["gui", "commercial"],
    ])
  })
})
