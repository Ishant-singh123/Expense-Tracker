import { CATEGORIES } from "../data/categories.js";
import "./CategoryFilter.css";

// Row of filter chips. `value` is a category id, or "all".
// `counts` is optional: { all: 49, food: 12, ... }
export default function CategoryFilter({ value, onChange, counts }) {
  const options = [{ id: "all", label: "All" }, ...CATEGORIES];

  return (
    <div className="category-filter" role="group" aria-label="Filter by category">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={`chip ${value === option.id ? "is-active" : ""}`}
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.color && <span className="chip-dot" style={{ background: option.color }} />}
          {option.label}
          {counts && <span className="chip-count">{counts[option.id] ?? 0}</span>}
        </button>
      ))}
    </div>
  );
}
