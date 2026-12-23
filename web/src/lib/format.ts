export const dateTime = (ms: number) =>
  ms ? new Date(ms).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "Unknown date";

/** "2026-12-31" (date input) to "31/12/2026" (what the Android app stores). */
export const toStoredDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}/${m}/${y}`;
};

/** Whole days until a "d/M/yyyy" date: 0 is today, negative is expired, null is unreadable. */
export function daysLeft(stored: string): number | null {
  const [d, m, y] = stored.split("/").map(Number);
  if (!d || !m || !y) return null;
  const now = new Date();
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000);
}

/** Prices are Kotlin Doubles on Android and are printed as they are: 35000 becomes "35000.0". */
export const double = (n: number) => (Number.isInteger(n) ? `${n}.0` : String(n));
