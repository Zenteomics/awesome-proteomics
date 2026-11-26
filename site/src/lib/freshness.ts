/** How current a section's review or a repository's activity is, for labels on the site. */

export type Freshness = "current" | "due" | "overdue"

/** Quarters between a "Q2 2026" label and a date. */
export function quartersSince(label: string, now: Date): number {
  const m = /^Q([1-4]) (\d{4})$/.exec(label)
  if (!m) return Number.POSITIVE_INFINITY
  const then = Number(m[2]) * 4 + Number(m[1]) - 1
  const current = now.getUTCFullYear() * 4 + Math.floor(now.getUTCMonth() / 3)
  return current - then
}

/** A section reviewed this quarter or last is current; two to three quarters is due. */
export function reviewFreshness(label: string, now: Date): Freshness {
  const age = quartersSince(label, now)
  return age <= 1 ? "current" : age <= 3 ? "due" : "overdue"
}

export const FRESHNESS_LABEL: Record<Freshness, string> = {
  current: "Current",
  due: "Review due",
  overdue: "Review overdue",
}

const GLYPH: Record<Freshness, string> = { current: "●", due: "▲", overdue: "■" }
const FLAG: Record<Freshness, string> = { current: "ok", due: "warn", overdue: "fail" }

/** Flag level and text of a section's review label on a given date. */
export function freshnessFlag(verified: string, now: Date): { level: string; text: string } {
  const f = reviewFreshness(verified, now)
  return { level: FLAG[f], text: `${GLYPH[f]} ${FRESHNESS_LABEL[f]} · verified ${verified}` }
}

/** Years, to one decimal, from an ISO date to another. */
export function yearsBetween(from: string, to: string): number {
  return (Date.parse(to) - Date.parse(from)) / (365.25 * 24 * 3600 * 1000)
}

/** Month and year of an ISO date, such as "Mar 2026". */
export function monthYear(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}
