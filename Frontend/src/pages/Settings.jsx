import { useState } from "react";
import Card from "../components/Card.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import Icon from "../components/Icon.jsx";
import { useExpenses } from "../context/ExpenseContext.jsx";
import { useSettings } from "../context/SettingsContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { getErrorMessage } from "../services/expenseService.js";
import { CURRENCIES } from "../utils/currency.js";
import "./Settings.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Settings() {
  const { settings, updateSettings } = useSettings();
  const { expenses, loading, error, clearExpenses } = useExpenses();
  const { showToast } = useToast();

  // The profile form keeps its own draft until "Save changes" is pressed.
  const [profile, setProfile] = useState({
    name: settings.name,
    email: settings.email,
    monthlyBudget: String(settings.monthlyBudget),
  });
  const [errors, setErrors] = useState({});
  const [pendingAction, setPendingAction] = useState(false);
  const [clearing, setClearing] = useState(false);

  function handleProfileChange(event) {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  }

  function handleProfileSubmit(event) {
    event.preventDefault();
    const found = {};
    const budget = Number(profile.monthlyBudget);

    if (!profile.name.trim()) found.name = "Enter your name.";
    if (!EMAIL_PATTERN.test(profile.email.trim())) found.email = "Enter a valid email address.";
    if (profile.monthlyBudget === "" || !Number.isFinite(budget) || budget < 0)
      found.monthlyBudget = "Enter 0 or a positive amount.";

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    updateSettings({ name: profile.name.trim(), email: profile.email.trim(), monthlyBudget: budget });
    showToast("Settings saved");
  }

  async function confirmDeleteAll() {
    setPendingAction(false);
    setClearing(true);
    try {
      await clearExpenses();
      showToast("All expenses removed");
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setClearing(false);
    }
  }

  return (
    <div className="page page-narrow">
      <Card title="Profile" subtitle="Shown in the sidebar and on the dashboard.">
        <form className="settings-form" onSubmit={handleProfileSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              className="input"
              value={profile.name}
              onChange={handleProfileChange}
              maxLength={50}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="input"
              value={profile.email}
              onChange={handleProfileChange}
              maxLength={120}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="field settings-full">
            <label htmlFor="monthlyBudget">Monthly budget</label>
            <input
              id="monthlyBudget"
              name="monthlyBudget"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              className="input amount"
              value={profile.monthlyBudget}
              onChange={handleProfileChange}
              aria-invalid={Boolean(errors.monthlyBudget)}
            />
            <span className="hint">Used for the budget bar on the dashboard. Enter 0 to hide it.</span>
            {errors.monthlyBudget && <span className="error">{errors.monthlyBudget}</span>}
          </div>

          <div className="settings-actions settings-full">
            <button type="submit" className="btn btn-primary">
              Save changes
            </button>
          </div>
        </form>
      </Card>

      <Card title="Preferences" subtitle="These apply straight away.">
        <div className="settings-form">
          <div className="field">
            <label htmlFor="currency">Currency</label>
            <select
              id="currency"
              className="select"
              value={settings.currency}
              onChange={(event) => updateSettings({ currency: event.target.value })}
            >
              {CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.label}
                </option>
              ))}
            </select>
            <span className="hint">Changes the symbol only. Amounts are not converted.</span>
          </div>

          <div className="field">
            <span className="field-label" id="theme-label">
              Theme
            </span>
            <div className="theme-switch" role="group" aria-labelledby="theme-label">
              {[
                { id: "light", label: "Light", icon: "sun" },
                { id: "dark", label: "Dark", icon: "moon" },
              ].map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className={settings.theme === theme.id ? "is-active" : ""}
                  aria-pressed={settings.theme === theme.id}
                  onClick={() => updateSettings({ theme: theme.id })}
                >
                  <Icon name={theme.icon} size={16} />
                  {theme.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card title="Data" subtitle={loading ? "Loading expenses…" : error || `${expenses.length} expenses are stored in your database.`}>
        <div className="data-row">
          <div>
            <h3>Delete all expenses</h3>
            <p>Start from an empty list.</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-danger-outline"
            onClick={() => setPendingAction(true)}
            disabled={clearing || expenses.length === 0}
          >
            {clearing ? "Deleting…" : "Delete all"}
          </button>
        </div>
      </Card>

      <ConfirmDialog
        open={pendingAction}
        title="Delete all expenses?"
        message="Every expense will be permanently deleted from your database. This cannot be undone."
        confirmLabel="Delete all"
        onConfirm={confirmDeleteAll}
        onCancel={() => setPendingAction(false)}
      />
    </div>
  );
}
