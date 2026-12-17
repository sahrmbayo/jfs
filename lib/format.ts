/** Formats an ISO date (YYYY-MM-DD) as e.g. "20 November 2026". UTC avoids off-by-one days. */
export function formatDate(isoDate: string, lang = "en"): string {
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
