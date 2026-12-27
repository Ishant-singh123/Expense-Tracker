// Static list of expense categories.
// `color` is used by the category badge and by the pie chart.
export const CATEGORIES = [
  { id: "food", label: "Food & Dining", color: "#f59e0b" },
  { id: "transport", label: "Transport", color: "#3b82f6" },
  { id: "housing", label: "Housing", color: "#0f766e" },
  { id: "utilities", label: "Utilities", color: "#8b5cf6" },
  { id: "shopping", label: "Shopping", color: "#ec4899" },
  { id: "health", label: "Health", color: "#ef4444" },
  { id: "entertainment", label: "Entertainment", color: "#14b8a6" },
  { id: "education", label: "Education", color: "#84cc16" },
  { id: "other", label: "Other", color: "#64748b" },
];

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}
