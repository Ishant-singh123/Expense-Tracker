import CategoryBadge from "./CategoryBadge.jsx";
import Icon from "./Icon.jsx";
import { useSettings } from "../context/SettingsContext.jsx";
import { formatDate } from "../utils/date.js";
import "./TransactionsTable.css";

// Table of expenses. Used on the dashboard (read-only) and on the
// Expenses page (pass onEdit / onDelete to show the action buttons).
// On phones each row is displayed as a stacked card (see the CSS file).
export default function TransactionsTable({ expenses, onEdit, onDelete }) {
  const { money } = useSettings();
  const hasActions = Boolean(onEdit || onDelete);

  return (
    <div className="table-wrap">
      <table className={`transactions ${hasActions ? "has-actions" : ""}`}>
        <thead>
          <tr>
            <th scope="col">Title</th>
            <th scope="col">Category</th>
            <th scope="col">Date</th>
            <th scope="col" className="align-right">
              Amount
            </th>
            {hasActions && (
              <th scope="col" className="align-right">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td className="cell-title">
                <span className="tx-title">{expense.title}</span>
                {expense.description && <span className="tx-description">{expense.description}</span>}
              </td>
              <td className="cell-category">
                <CategoryBadge categoryId={expense.category} />
              </td>
              <td className="cell-date">{formatDate(expense.date)}</td>
              <td className="cell-amount align-right amount">{money(expense.amount)}</td>
              {hasActions && (
                <td className="cell-actions align-right">
                  <div className="tx-actions">
                    {onEdit && (
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => onEdit(expense)}
                        aria-label={`Edit ${expense.title}`}
                        title="Edit"
                      >
                        <Icon name="edit" size={16} />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        className="icon-btn danger"
                        onClick={() => onDelete(expense)}
                        aria-label={`Delete ${expense.title}`}
                        title="Delete"
                      >
                        <Icon name="trash" size={16} />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
