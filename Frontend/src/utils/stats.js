import { CATEGORIES } from "../data/categories.js";
import { currentMonthKey, lastMonths, monthKey } from "./date.js";

// Pure functions that turn the expense list into the numbers shown on
// the dashboard. If your backend returns these totals, you can replace
// the calls to these functions with the API response.

export function sumAmounts(expenses) {
  return expenses.reduce((total, e) => total + e.amount, 0);
}

export function getSummary(expenses, today = new Date()) {
  const thisKey = currentMonthKey(today);
  const lastKey = lastMonths(2, today)[0].key;
  const thisMonth = sumAmounts(expenses.filter((e) => monthKey(e.date) === thisKey));
  const lastMonth = sumAmounts(expenses.filter((e) => monthKey(e.date) === lastKey));

  // Percentage change against last month (null when there is nothing to compare).
  const change = lastMonth > 0 ? ((thisMonth - lastMonth) / lastMonth) * 100 : null;

  return {
    total: sumAmounts(expenses),
    thisMonth,
    lastMonth,
    change,
    count: expenses.length,
    average: expenses.length ? sumAmounts(expenses) / expenses.length : 0,
  };
}

export function getMonthlyTotals(expenses, months = 6, today = new Date()) {
  return lastMonths(months, today).map((m) => ({
    ...m,
    total: sumAmounts(expenses.filter((e) => monthKey(e.date) === m.key)),
  }));
}

export function getCategoryTotals(expenses) {
  const grandTotal = sumAmounts(expenses);
  return CATEGORIES.map((c) => {
    const total = sumAmounts(expenses.filter((e) => e.category === c.id));
    return {
      id: c.id,
      name: c.label,
      color: c.color,
      value: total,
      percent: grandTotal > 0 ? (total / grandTotal) * 100 : 0,
    };
  })
    .filter((c) => c.value > 0)
    .sort((a, b) => b.value - a.value);
}

export function sortByDateDesc(expenses) {
  return [...expenses].sort((a, b) =>
    a.date === b.date ? Number(b.id) - Number(a.id) : b.date.localeCompare(a.date)
  );
}
