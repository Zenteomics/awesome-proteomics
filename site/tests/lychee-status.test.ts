import { describe, expect, it } from "vitest"
import { certificateProblem } from "../scripts/lychee-status.mjs"

// Statuses as lychee 0.24 writes them in its JSON report.
const network = (details: string) => ({
  text: `Network error: ${details} (error sending request for url (https://example.org/))`,
  details,
})

describe("certificateProblem", () => {
  it.each([
    [network("SSL certificate expired. Site needs to renew certificate"), "certificate expired"],
    [
      network("SSL certificate not trusted. Use --insecure if site is trusted"),
      "certificate not trusted",
    ],
    [network("SSL certificate error. Check certificate validity"), "certificate error"],
  ])("names %j", (status, expected) => {
    expect(certificateProblem(status)).toBe(expected)
  })

  it.each([
    [network("Connection failed. Check network connectivity and firewall settings")],
    [{ text: "Rejected status code: 404 Not Found", code: 404 }],
    [{ text: "Timeout" }],
    [undefined],
  ])("leaves other failures alone: %j", (status) => {
    expect(certificateProblem(status)).toBeUndefined()
  })
})
