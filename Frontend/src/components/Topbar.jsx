import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon.jsx";
import { useSettings } from "../context/SettingsContext.jsx";
import "./Topbar.css";

// Title shown in the top bar for each route.
function getTitle(pathname) {
  if (pathname === "/") return "Dashboard";
  if (pathname === "/expenses") return "Expenses";
  if (pathname === "/expenses/new") return "Add expense";
  if (/^\/expenses\/[^/]+\/edit$/.test(pathname)) return "Edit expense";
  if (pathname === "/settings") return "Settings";
  return "Page not found";
}

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const { settings, updateSettings } = useSettings();
  const isDark = settings.theme === "dark";
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <header className="topbar">
      <button type="button" className="icon-btn topbar-menu" onClick={onMenuClick} aria-label="Open menu">
        <Icon name="menu" />
      </button>

      <div className="topbar-title">
        <h1>{getTitle(pathname)}</h1>
        <p>{today}</p>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={() => updateSettings({ theme: isDark ? "light" : "dark" })}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          title={isDark ? "Light theme" : "Dark theme"}
        >
          <Icon name={isDark ? "sun" : "moon"} size={18} />
        </button>

        {pathname !== "/expenses/new" && (
          <Link to="/expenses/new" className="btn btn-primary topbar-add">
            <Icon name="plus" size={18} />
            <span>Add expense</span>
          </Link>
        )}
      </div>
    </header>
  );
}
