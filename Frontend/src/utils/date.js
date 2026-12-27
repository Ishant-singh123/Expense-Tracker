// Date helpers. Expense dates are stored as "YYYY-MM-DD" strings.

export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Parse "YYYY-MM-DD" as a local date (avoids timezone shifts).
export function parseISODate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDate(iso) {
  return parseISODate(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// "2026-12" for a date string such as "2026-12-05".
export function monthKey(iso) {
  return iso.slice(0, 7);
}

export function currentMonthKey(today = new Date()) {
  return toISODate(today).slice(0, 7);
}

// The last `count` months, oldest first: [{ key: "2026-07", label: "Jul" }, ...]
export function lastMonths(count, today = new Date()) {
  const months = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    months.push({
      key: toISODate(d).slice(0, 7),
      label: d.toLocaleDateString("en-GB", { month: "short" }),
      longLabel: d.toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
    });
  }
  return months;
}
