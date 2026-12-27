import { useState } from "react";
import { CATEGORIES } from "../data/categories.js";
import { toISODate } from "../utils/date.js";
import "./ExpenseForm.css";

const EMPTY_VALUES = {
  title: "",
  amount: "",
  category: "",
  date: toISODate(new Date()),
  description: "",
};

const TITLE_MAX = 100; // matches the database column
const DESCRIPTION_MAX = 500;
const AMOUNT_MAX = 100000000;

// Returns an object of error messages, e.g. { title: "Enter a title." }.
function validate(values) {
  const errors = {};
  const title = values.title.trim();
  const amount = Number(values.amount);

  if (!title) errors.title = "Enter a title.";
  else if (title.length > TITLE_MAX) errors.title = `Keep the title under ${TITLE_MAX} characters.`;

  if (values.amount === "") errors.amount = "Enter an amount.";
  else if (!Number.isFinite(amount) || amount <= 0) errors.amount = "Amount must be greater than 0.";
  else if (amount >= AMOUNT_MAX) errors.amount = "That amount is too large.";

  if (!values.category) errors.category = "Choose a category.";

  if (!values.date) errors.date = "Choose a date.";
  else if (values.date > toISODate(new Date())) errors.date = "The date cannot be in the future.";

  if (values.description.length > DESCRIPTION_MAX)
    errors.description = `Keep the description under ${DESCRIPTION_MAX} characters.`;

  return errors;
}

// Form used by both the "Add expense" and the "Edit expense" pages.
// `onSubmit` receives a clean expense object (without an id):
//   { title, amount, category, date, description }
export default function ExpenseForm({ initialValues, submitLabel = "Save expense", onSubmit, onCancel }) {
  const [values, setValues] = useState(() =>
    initialValues ? { ...initialValues, amount: String(initialValues.amount) } : EMPTY_VALUES
  );
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // After the first submit attempt, re-check as the user types.
    if (submitted) setErrors(validate(next));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first field with a problem.
      const firstInvalid = event.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`);
      firstInvalid?.focus();
      return;
    }

    setSaving(true);
    await onSubmit({
      title: values.title.trim(),
      amount: Math.round(Number(values.amount) * 100) / 100,
      category: values.category,
      date: values.date,
      description: values.description.trim(),
    });
    setSaving(false);
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      <div className="field field-full">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          className="input"
          placeholder="e.g. Groceries"
          value={values.title}
          onChange={handleChange}
          maxLength={TITLE_MAX}
          aria-invalid={Boolean(errors.title)}
          autoComplete="off"
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="field">
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          name="amount"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          className="input amount"
          placeholder="0.00"
          value={values.amount}
          onChange={handleChange}
          aria-invalid={Boolean(errors.amount)}
        />
        {errors.amount && <span className="error">{errors.amount}</span>}
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          className="select"
          value={values.category}
          onChange={handleChange}
          aria-invalid={Boolean(errors.category)}
        >
          <option value="" disabled>
            Select a category
          </option>
          {CATEGORIES.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
        {errors.category && <span className="error">{errors.category}</span>}
      </div>

      <div className="field field-full">
        <label htmlFor="date">Date</label>
        <input
          id="date"
          name="date"
          type="date"
          className="input"
          max={toISODate(new Date())}
          value={values.date}
          onChange={handleChange}
          aria-invalid={Boolean(errors.date)}
        />
        {errors.date && <span className="error">{errors.date}</span>}
      </div>

      <div className="field field-full">
        <label htmlFor="description">
          Description <span className="muted">(optional)</span>
        </label>
        <textarea
          id="description"
          name="description"
          className="textarea"
          placeholder="Add a note about this expense"
          value={values.description}
          onChange={handleChange}
          maxLength={DESCRIPTION_MAX}
          aria-invalid={Boolean(errors.description)}
        />
        <span className="hint">
          {values.description.length}/{DESCRIPTION_MAX}
        </span>
        {errors.description && <span className="error">{errors.description}</span>}
      </div>

      <div className="expense-form-actions">
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
