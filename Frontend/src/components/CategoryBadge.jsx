import { getCategory } from "../data/categories.js";
import "./CategoryBadge.css";

export default function CategoryBadge({ categoryId }) {
  const category = getCategory(categoryId);
  return (
    <span className="category-badge">
      <span className="category-dot" style={{ background: category.color }} />
      {category.label}
    </span>
  );
}
