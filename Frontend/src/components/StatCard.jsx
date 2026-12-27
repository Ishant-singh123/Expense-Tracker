import Icon from "./Icon.jsx";
import "./StatCard.css";

// One summary tile on the dashboard.
// `tone` picks the icon colour: "primary" | "amber" | "blue".
export default function StatCard({ label, value, icon, tone = "primary", children }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-label">{label}</span>
        <span className={`stat-card-icon tone-${tone}`}>
          <Icon name={icon} size={18} />
        </span>
      </div>
      <p className="stat-card-value amount">{value}</p>
      {children && <div className="stat-card-footer">{children}</div>}
    </article>
  );
}
