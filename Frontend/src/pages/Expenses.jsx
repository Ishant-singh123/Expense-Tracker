import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Icon from "../components/Icon.jsx";
import TransactionsTable from "../components/TransactionsTable.jsx";
import { useExpenses } from "../context/ExpenseContext.jsx";
import { useSettings } from "../context/SettingsContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { getErrorMessage } from "../services/expenseService.js";
import { sortByDateDesc, sumAmounts } from "../utils/stats.js";
import "./Expenses.css";

const SORT_OPTIONS = [
  { id: "date-desc", label: "Newest first" },
  { id: "date-asc", label: "Oldest first" },
  { id: "amount-desc", label: "Amount: high to low" },
  { id: "amount-asc", label: "Amount: low to high" },
];

function sortExpenses(expenses, sortId) {
  const newestFirst = sortByDateDesc(expenses);
  switch (sortId) {
    case "date-asc":
      return newestFirst.reverse();
    case "amount-desc":
      return newestFirst.sort((a, b) => b.amount - a.amount);
    case "amount-asc":
      return newestFirst.sort((a, b) => a.amount - b.amount);
    default:
      return newestFirst;
  }
}

// Expense history: search, filter by category, sort, edit and delete.
export default function Expenses() {
  const { expenses, deleteExpense } = useExpenses();
  const { money } = useSettings();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("date-desc");
  const [expenseToDelete, setExpenseToDelete] = useState(null);

  // Expenses matching the search box (used for the numbers on the chips).
  const searched = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return expenses;
    return expenses.filter(
      (e) => e.title.toLowerCase().includes(term) || e.description.toLowerCase().includes(term)
    );
  }, [expenses, search]);

  const counts = useMemo(() => {
    const result = { all: searched.length };
    searched.forEach((e) => {
      result[e.category] = (result[e.category] ?? 0) + 1;
    });
    return result;
  }, [searched]);

  const visible = useMemo(() => {
    const filtered = category === "all" ? searched : searched.filter((e) => e.category === category);
    return sortExpenses(filtered, sort);
  }, [searched, category, sort]);

  const hasFilters = category !== "all" || search.trim() !== "";

  function clearFilters() {
    setCategory("all");
    setSearch("");
  }

  async function confirmDelete() {
    const { id, title } = expenseToDelete;
    setExpenseToDelete(null);
    try {
      await deleteExpense(id);
      showToast(`"${title}" deleted`);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  }

  return (
    <div className="page">
      <div className="expenses-toolbar">
        <div className="search-box">
          <Icon name="search" size={17} />
          <label htmlFor="expense-search" className="sr-only">
            Search expenses
          </label>
          <input
            id="expense-search"
            type="search"
            className="input"
            placeholder="Search by title or description"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="sort-box">
          <label htmlFor="expense-sort" className="sr-only">
            Sort expenses
          </label>
          <select id="expense-sort" className="select" value={sort} onChange={(event) => setSort(event.target.value)}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <CategoryFilter value={category} onChange={setCategory} counts={counts} />

      <Card
        title="Expense history"
        subtitle={
          <>
            {visible.length} {visible.length === 1 ? "transaction" : "transactions"} ·{" "}
            <span className="amount">{money(sumAmounts(visible))}</span> in total
          </>
        }
        flush
      >
        {visible.length > 0 ? (
          <TransactionsTable
            expenses={visible}
            onEdit={(expense) => navigate(`/expenses/${expense.id}/edit`)}
            onDelete={setExpenseToDelete}
          />
        ) : hasFilters ? (
          <EmptyState
            icon="search"
            title="No matching expenses"
            message="Nothing matches your search and category filter."
            action={
              <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                Clear filters
              </button>
            }
          />
        ) : (
          <EmptyState
            title="No expenses yet"
            message="Expenses you add will be listed here."
            action={
              <Link to="/expenses/new" className="btn btn-primary">
                <Icon name="plus" size={18} />
                Add expense
              </Link>
            }
          />
        )}
      </Card>

      <ConfirmDialog
        open={Boolean(expenseToDelete)}
        title="Delete this expense?"
        message={
          expenseToDelete
            ? `"${expenseToDelete.title}" (${money(expenseToDelete.amount)}) will be removed. This cannot be undone.`
            : ""
        }
        onConfirm={confirmDelete}
        onCancel={() => setExpenseToDelete(null)}
      />
    </div>
  );
}
