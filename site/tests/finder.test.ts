import { describe, expect, it } from "vitest"
import {
  areaOf,
  areas,
  arrange,
  count,
  DATABASE_SECTIONS,
  EMPTY_QUERY,
  fit,
  isSoftware,
  readQuery,
  type FinderQuery,
} from "../src/lib/finder"
import { getList } from "../src/lib/list"

const q = (over: Partial<FinderQuery>): FinderQuery => ({ ...EMPTY_QUERY, ...over })

describe("fit", () => {
  it("lists a tool that names the answer and keeps software that names no option", () => {
    expect(fit(["dda", "cli"], "A", q({ acq: "dda" }))).toEqual({ unlisted: [] })
    expect(fit(["label-free", "cli"], "A", q({ acq: "dda" }))).toEqual({ unlisted: ["acq"] })
    expect(fit(["cli"], "A", q({ acq: "dia", quant: "tmt" }))).toEqual({
      unlisted: ["acq", "quant"],
    })
  })

  it("drops a tool that names only other options, and non-software without the answer", () => {
    expect(fit(["dia", "cli"], "A", q({ acq: "dda" }))).toBeUndefined()
    expect(fit(["tmt", "api"], "A", q({ quant: "silac" }))).toBeUndefined()
    expect(fit([], "A", q({ acq: "dda" }))).toBeUndefined()
  })

  it("applies licence, interface, platform and area answers", () => {
    expect(fit(["gui", "commercial"], "A", q({ licence: "no-paid" }))).toBeUndefined()
    expect(fit(["gui", "academic"], "A", q({ licence: "no-paid" }))).toBeDefined()
    expect(fit(["gui", "academic"], "A", q({ licence: "open" }))).toBeUndefined()
    expect(fit(["cli"], "A", q({ ui: "gui" }))).toBeUndefined()
    expect(fit(["gui", "windows"], "A", q({ os: "macos" }))).toBeUndefined()
    expect(fit(["gui"], "A", q({ os: "macos" }))).toBeDefined()
    expect(fit(["gui"], "A", q({ tasks: ["B"] }))).toBeUndefined()
  })
})

describe("readQuery", () => {
  it("reads earlier link parameters", () => {
    expect(readQuery(new URLSearchParams("data=dda&cost=free"))).toMatchObject({
      acq: "dda",
      licence: "open",
    })
    expect(readQuery(new URLSearchParams("data=tmt&cost=academic"))).toMatchObject({
      quant: "tmt",
      licence: "no-paid",
    })
    expect(readQuery(new URLSearchParams("free=1"))).toMatchObject({ licence: "open" })
  })
})

// Journeys a researcher takes through the finder, run against the README itself.
describe("finder journeys on the list", () => {
  const { entries } = getList()
  const found = areas(entries)
  const keys = new Set(found.map((a) => a.key))
  const tools = entries.filter((e) => !e.legacy && keys.has(areaOf(e)) && isSoftware(e.tags))
  const run = (query: Partial<FinderQuery>) =>
    tools
      .filter((e) => fit(e.tags, areaOf(e), q(query)))
      .map((e) => ({
        name: e.name,
        area: areaOf(e),
        listed: fit(e.tags, areaOf(e), q(query))!.unlisted.length === 0,
      }))
  const listed = (query: Partial<FinderQuery>) =>
    run(query)
      .filter((r) => r.listed)
      .map((r) => r.name)
  const inArea = (query: Partial<FinderQuery>, area: string) =>
    run(query).filter((r) => r.area.includes(area))

  it("leaves databases to the browse page and keeps every area mostly software", () => {
    expect(found.some((a) => DATABASE_SECTIONS.includes(a.section))).toBe(false)
    for (const a of found) expect(a.tools).toBeGreaterThanOrEqual(3)
  })

  it("answers label-free DIA with the DIA engines", () => {
    expect(listed({ acq: "dia", quant: "label-free" })).toEqual(
      expect.arrayContaining(["DIA-NN", "Spectronaut", "OpenSWATH", "EncyclopeDIA"]),
    )
  })

  it("answers label-free DDA discovery with MaxQuant and FragPipe", () => {
    expect(listed({ acq: "dda", quant: "label-free" })).toEqual(
      expect.arrayContaining(["MaxQuant", "FragPipe"]),
    )
  })

  it("finds phospho, glyco, top-down and single-cell tools for common data", () => {
    expect(inArea({ acq: "dda" }, "Phosphoproteomics").length).toBeGreaterThanOrEqual(10)
    expect(inArea({ acq: "dda" }, "Glycoproteomics").length).toBeGreaterThanOrEqual(10)
    expect(inArea({ acq: "dda" }, "Top-Down Proteomics").length).toBeGreaterThanOrEqual(10)
    expect(inArea({ quant: "tmt" }, "Single-Cell").map((r) => r.name)).toContain("SCeptre")
  })

  it("keeps Windows-only programs away from macOS users", () => {
    const mac = run({ acq: "dda", os: "macos", ui: "gui" }).map((r) => r.name)
    for (const name of ["Proteome Discoverer", "ProteinPilot", "MaxQuant", "Skyline"])
      expect(mac).not.toContain(name)
  })

  it("drops paid and academic-only tools when asked", () => {
    const open = run({ acq: "dia", licence: "open" }).map((r) => r.name)
    expect(open).not.toContain("DIA-NN")
    expect(open).not.toContain("Spectronaut")
    expect(open).toContain("OpenSWATH")
  })

  it("puts tools that name the data first and keeps the rest apart", () => {
    const r = arrange(tools, (e) => e.tags, areaOf, q({ acq: "dia", quant: "label-free" }))
    const named = r.areas.flatMap((a) => a.named.map((e) => e.name))
    expect(named).toEqual(expect.arrayContaining(["DIA-NN", "Spectronaut"]))
    expect(r.named).toBeLessThan(r.unnamed)
    // areas with named tools come first
    const firstEmpty = r.areas.findIndex((a) => !a.named.length)
    if (firstEmpty >= 0) expect(r.areas.slice(firstEmpty).every((a) => !a.named.length)).toBe(true)
  })

  it("never leaves an answered area empty", () => {
    const r = arrange(tools, (e) => e.tags, areaOf, q({ acq: "dda" }))
    for (const a of r.areas) expect(a.named.length + a.unnamed.length).toBeGreaterThan(0)
    expect(r.areas.find((a) => a.area.endsWith("Phosphoproteomics"))).toBeDefined()
  })
})

describe("count", () => {
  it("pluralises", () => {
    expect(count(1, "area")).toBe("1 area")
    expect(count(3, "area")).toBe("3 areas")
  })
})
