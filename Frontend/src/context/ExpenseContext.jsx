import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as service from "../services/expenseService.js";

// The expense list, loaded from the backend. State only changes after the
// server confirms an operation. Failed writes throw, so pages can show them.
const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setExpenses(await service.fetchExpenses());
    } catch (err) {
      setError(service.getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const addExpense = useCallback(async (data) => {
    const created = await service.createExpense(data);
    setExpenses((list) => [created, ...list]);
  }, []);

  const updateExpense = useCallback(async (id, data) => {
    const saved = await service.updateExpense(id, data);
    setExpenses((list) => list.map((e) => (e.id === saved.id ? saved : e)));
  }, []);

  const deleteExpense = useCallback(async (id) => {
    await service.deleteExpense(id);
    setExpenses((list) => list.filter((e) => e.id !== id));
  }, []);

  // The API has no bulk delete, so remove one at a time, then re-read the list.
  const clearExpenses = useCallback(async () => {
    try {
      for (const e of expenses) await service.deleteExpense(e.id);
    } finally {
      await reload();
    }
  }, [expenses, reload]);

  const value = useMemo(
    () => ({ expenses, loading, error, reload, addExpense, updateExpense, deleteExpense, clearExpenses }),
    [expenses, loading, error, reload, addExpense, updateExpense, deleteExpense, clearExpenses]
  );

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) throw new Error("useExpenses must be used inside <ExpenseProvider>");
  return context;
}
