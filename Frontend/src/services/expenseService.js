import axios from "axios";
// "/api" is proxied to FastAPI (http://127.0.0.1:8000) by vite.config.js.
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "/api", timeout: 15000 });

// Frontend category ID -> name stored in the database.
const BACKEND_CATEGORY = {
  food: "Food",
  transport: "Travel",
  education: "Education",
  housing: "Housing",
  utilities: "Utilities",
  shopping: "Shopping",
  health: "Health",
  entertainment: "Entertainment",
  other: "Other",
};

// Stored name (lower case) -> frontend ID. The extra entries are older spellings.
const FRONTEND_CATEGORY = {
  ...Object.fromEntries(Object.entries(BACKEND_CATEGORY).map(([id, name]) => [name.toLowerCase(), id])),
  transport: "transport",
  "food & dining": "food",
};

// Database row -> UI object (expense_date -> date, Decimal string -> number).
function fromApi(row) {
  const raw = row.category ?? "";
  return {
    id: String(row.id),
    title: row.title,
    amount: Number(row.amount),
    category: FRONTEND_CATEGORY[raw.trim().toLowerCase()] ?? "other",
    rawCategory: raw, // the stored text, so an edit doesn't silently rewrite it
    date: row.expense_date,
    description: row.description ?? "",
  };
}

// UI object -> request body
const toApi = (e) => ({
  title: e.title,
  amount: e.amount,
  // A value that is not an ID (stored text kept during an edit) is sent unchanged.
  category: BACKEND_CATEGORY[e.category] ?? e.category,
  expense_date: e.date,
  description: e.description || null,
});

export const fetchExpenses = () => api.get("/expenses").then((r) => r.data.map(fromApi));
export const fetchExpense = (id) => api.get(`/expenses/${id}`).then((r) => fromApi(r.data));
export const createExpense = (e) => api.post("/expenses", toApi(e)).then((r) => fromApi(r.data));
export const updateExpense = (id, e) => api.put(`/expenses/${id}`, toApi(e)).then((r) => fromApi(r.data));
export const deleteExpense = (id) => api.delete(`/expenses/${id}`);

export function getErrorMessage(error) {
  const detail = error.response?.data?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((d) => `${d.loc?.at(-1)}: ${d.msg}`).join(", ");
  if (!error.response) return "Cannot reach the server. Check that FastAPI is running.";
  return `Server error (${error.response.status}). Check that FastAPI is running and connected to Oracle.`;
}
