import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useSettings } from "../context/SettingsContext.jsx";
import { formatCompact } from "../utils/currency.js";
import "./Charts.css";

function ChartTooltip({ active, payload, money }) {
  if (!active || !payload?.length) return null;
  const month = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <span className="chart-tooltip-label">{month.longLabel}</span>
      <span className="chart-tooltip-value amount">{money(month.total)}</span>
    </div>
  );
}

// Bar chart of total spending per month.
// `data` looks like: [{ key: "2026-07", label: "Jul", longLabel: "July 2026", total: 28315 }, ...]
export default function MonthlyChart({ data }) {
  const { money } = useSettings();
  const lastIndex = data.length - 1;

  return (
    <div className="chart-box" role="img" aria-label="Bar chart of expenses for each of the last months">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, left: -12, bottom: 0 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 4" />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--text-muted)", fontSize: 12.5 }}
            dy={6}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={52}
            tickFormatter={formatCompact}
            tick={{ fill: "var(--text-faint)", fontSize: 12 }}
          />
          <Tooltip cursor={{ fill: "var(--surface-muted)" }} content={<ChartTooltip money={money} />} />
          <Bar dataKey="total" radius={[6, 6, 0, 0]} maxBarSize={48}>
            {data.map((month, index) => (
              // The current month is highlighted, earlier months are softer.
              <Cell key={month.key} fill="var(--primary)" fillOpacity={index === lastIndex ? 1 : 0.38} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
