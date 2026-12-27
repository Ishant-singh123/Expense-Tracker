import "./Card.css";

// Generic white panel with an optional header (title, subtitle, action).
export default function Card({ title, subtitle, action, children, className = "", flush = false }) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <header className="card-header">
          <div className="card-heading">
            {title && <h2 className="card-title">{title}</h2>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {action && <div className="card-action">{action}</div>}
        </header>
      )}
      <div className={flush ? "card-body is-flush" : "card-body"}>{children}</div>
    </section>
  );
}
