const RELEASE_DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatReleaseDate(isoDate: string): string {
  return RELEASE_DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}
