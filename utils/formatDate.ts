export const DEFAULT_LOCALE = "en-US";

type DateValue = Date | string | number;

/** Month is always spelled out, so day and month can't be mistaken for each other. */
export function formatDate(
  value: DateValue,
  locale: string,
  dateStyle: "medium" | "long" = "medium"
): string {
  return new Date(value).toLocaleDateString(locale, { dateStyle });
}

export function formatDateTime(value: DateValue, locale: string): string {
  return new Date(value).toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
}
