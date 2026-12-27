import { Link, useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";
import ExpenseForm from "../components/ExpenseForm.jsx";
import Icon from "../components/Icon.jsx";
import { useExpenses } from "../context/ExpenseContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { getErrorMessage } from "../services/expenseService.js";

export default function AddExpense() {
  const { addExpense } = useExpenses();
  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(data) {
    try {
      await addExpense(data);
      showToast("Expense added");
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

      <Card title="New expense" subtitle="Record something you spent money on.">
        <ExpenseForm submitLabel="Add expense" onSubmit={handleSubmit} onCancel={() => navigate(-1)} />
      </Card>
    </div>
  );
}
