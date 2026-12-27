import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { formatCurrency } from "../utils/currency.js";

// App preferences (display name, currency, theme, monthly budget).
// Kept in memory only. Swap the initial values for your own user profile
// endpoint when the backend is ready.

const DEFAULT_SETTINGS = {
  name: "Ishant Singh",
  email: "ishant@example.com",
  currency: "INR",
  theme: "light", // "light" | "dark"
  monthlyBudget: 40000,
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const updateSettings = useCallback((changes) => {
    setSettings((current) => ({ ...current, ...changes }));
  }, []);

  // Apply the theme to <html data-theme="..."> so CSS variables switch.
  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  const value = useMemo(
    () => ({
      settings,
      updateSettings,
      // Convenience helper so components do not have to pass the currency around.
      money: (amount, options) => formatCurrency(amount, settings.currency, options),
    }),
    [settings, updateSettings]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used inside <SettingsProvider>");
  return context;
}
