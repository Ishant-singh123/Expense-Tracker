export const CURRENCIES = [
  { code: "INR", label: "Indian Rupee (₹)", locale: "en-IN" },
  { code: "USD", label: "US Dollar ($)", locale: "en-US" },
  { code: "EUR", label: "Euro (€)", locale: "de-DE" },
  { code: "GBP", label: "British Pound (£)", locale: "en-GB" },
];

export function formatCurrency(amount, currencyCode = "INR", options = {}) {
  const currency = CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];
  return new Intl.NumberFormat(currency.locale, {
    style: "currency",
    currency: currency.code,
    maximumFractionDigits: 2,
    minimumFractionDigits: Number.isInteger(amount) || options.maximumFractionDigits === 0 ? 0 : 2,
    ...options,
  }).format(amount);
}

// Short form for chart axes, e.g. 25000 -> "25K".
export function formatCompact(amount) {
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(amount);
}
