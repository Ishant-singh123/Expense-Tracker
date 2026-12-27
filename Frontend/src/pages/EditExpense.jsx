import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Card from "../components/Card.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ExpenseForm from "../components/ExpenseForm.jsx";
import Icon from "../components/Icon.jsx";
import { useExpenses } from "../context/ExpenseContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { fetchExpense, getErrorMessage } from "../services/expenseService.js";

export default function EditExpense() {
  const { id } = useParams();
  const { updateExpense } = useExpenses();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [result, setResult] = useState({ id: null });

  // GET /expenses/{id}: always edit the latest saved values.
  useEffect(() => {
    let ignore = false;
    fetchExpense(id).then(
      (expense) => !ignore && setResult({ id, expense }),
      (err) => !ignore && setResult({ id, error: err })
    );
    return () => {
      ignore = true;
    };
  }, [id]);

  const loading = result.id !== id;
  const { expense, error } = result;
  const notFound = [404, 422].includes(error?.response?.status);

  async function handleSubmit(data) {
    // Don't overwrite an unrecognised stored category with "Other" unless the user changed it.
    const keepStored = data.category === "other" && expense.category === "other";
    const category = keepStored ? expense.rawCategory : data.category;
    try {
      await updateExpense(id, { ...data, category });
      showToast("Expense updated");
      navigate("/expenses");
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  }

  return (
    <div className="page page-narrow">
      <Link to="/expenses" className="back-link">
        <Icon name="arrowLeft" size={16} />
        Back to expenses
      </Link>

      {loading ? (
        <Card>
          <EmptyState title="Loading expense…" />
        </Card>
      ) : expense ? (
        <Card title="Edit expense" subtitle="Change the details and save.">
          {/* `key` resets the form if the user moves to another expense. */}
          <ExpenseForm
            key={expense.id}
            initialValues={expense}
            submitLabel="Save changes"
            onSubmit={handleSubmit}
            onCancel={() => navigate("/expenses")}
          />
        </Card>
      ) : (
        <Card>
          <EmptyState
            icon="alert"
            title={notFound ? "Expense not found" : "Could not load this expense"}
            message={notFound ? "This expense does not exist any more. It may have been deleted." : getErrorMessage(error)}
            action={
              <Link to="/expenses" className="btn btn-primary">
                Go to expenses
              </Link>
            }
          />
        </Card>
      )}
    </div>
  );
}
