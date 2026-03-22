/**
 * Local-calendar dates as YYYY-MM-DD for `<input type="date">` bounds.
 */

function formatLocalDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Today (local) — max for end date. */
export default function localDateInputMax() {
  return formatLocalDate(new Date());
}

/**
 * Yesterday (local) — max for start date (i.e. not today or future).
 */
export function localDateStartMax() {
  const n = new Date();
  n.setDate(n.getDate() - 1);
  return formatLocalDate(n);
}
