import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";
import Card from "./Card.jsx";
import EmptyState from "./EmptyState.jsx";
import { useExpenses } from "../context/ExpenseContext.jsx";
import "./Layout.css";

// App shell: sidebar on the left, top bar and the current page on the right.
// On small screens the sidebar becomes a slide-in drawer.
export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { loading, error, reload } = useExpenses();

  // Settings stays usable even when the expense list cannot be loaded.
  let content = <Outlet />;
  if (location.pathname !== "/settings" && (loading || error)) {
    content = (
      <div className="page">
        <Card>
          {loading ? (
            <EmptyState title="Loading expenses…" message="Fetching data from the server." />
          ) : (
            <EmptyState
              icon="alert"
              title="Could not load expenses"
              message={error}
              action={
                <button type="button" className="btn btn-primary" onClick={reload}>
                  Try again
                </button>
              }
            />
          )}
        </Card>
      </div>
    );
  }

  // Close the mobile drawer and scroll to the top whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Close the drawer with the Escape key.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div className="layout">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && <div className="layout-backdrop" onClick={() => setMenuOpen(false)} />}

      <div className="layout-main">
        <Topbar onMenuClick={() => setMenuOpen(true)} />
        <main className="layout-content">
          {content}
        </main>
      </div>
    </div>
  );
}
