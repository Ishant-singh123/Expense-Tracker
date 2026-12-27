import { NavLink } from "react-router-dom";
import Icon from "./Icon.jsx";
import { useSettings } from "../context/SettingsContext.jsx";
import "./Sidebar.css";

// Add a new item here to show it in the sidebar.
const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: "dashboard", end: true },
  { to: "/expenses", label: "Expenses", icon: "receipt" },
  { to: "/settings", label: "Settings", icon: "settings" },
];

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function Sidebar({ open, onClose }) {
  const { settings } = useSettings();

  return (
    <aside className={`sidebar ${open ? "is-open" : ""}`} aria-label="Main navigation">
      <div className="sidebar-brand">
        <span className="sidebar-logo" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="32" height="32">
            <rect width="32" height="32" rx="8" fill="#0f766e" />
            <path d="M10 8v16h12" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="21" cy="12" r="2.6" fill="#fbbf24" />
          </svg>
        </span>
        <span className="sidebar-name">Ledgerly</span>
        <button type="button" className="sidebar-close" onClick={onClose} aria-label="Close menu">
          <Icon name="close" size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <p className="sidebar-section">Menu</p>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `sidebar-link ${isActive ? "is-active" : ""}`}
          >
            <Icon name={item.icon} size={19} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-user">
        <span className="sidebar-avatar" aria-hidden="true">
          {initials(settings.name) || "?"}
        </span>
        <div className="sidebar-user-text">
          <span className="sidebar-user-name">{settings.name || "Your name"}</span>
          <span className="sidebar-user-email">{settings.email}</span>
        </div>
      </div>
    </aside>
  );
}
