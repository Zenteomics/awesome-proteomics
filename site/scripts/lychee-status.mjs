// Reads the status lychee records for a failed link in its JSON report.

/**
 * The certificate problem behind a failed link, or undefined when the failure is not about
 * the certificate. lychee names it in `status.details`, for example "SSL certificate expired.
 * Site needs to renew certificate" or "SSL certificate not trusted. Use --insecure if site is
 * trusted". A site whose certificate chain lacks an intermediate fails here but loads in a
 * browser, which fetches the missing certificate itself.
 */
export function certificateProblem(status) {
  const text = `${status?.details ?? ""} ${status?.text ?? ""}`
  if (!/\bcertificate\b/i.test(text)) return undefined
  if (/expired/i.test(text)) return "certificate expired"
  if (/not trusted/i.test(text)) return "certificate not trusted"
  return "certificate error"
}
