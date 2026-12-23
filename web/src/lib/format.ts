const idr = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
export const rupiah = (n: number) => idr.format(n);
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
export const daysLabel = (n: number) => (n === 0 ? "Expires today" : n === 1 ? "1 day left" : `${n} days left`);
