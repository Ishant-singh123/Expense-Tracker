import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useSettings } from "../context/SettingsContext.jsx";
import "./Charts.css";

function PieTooltip({ active, payload, money }) {
  if (!active || !payload?.length) return null;
  const slice = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <span className="chart-tooltip-label">{slice.name}</span>
      <span className="chart-tooltip-value amount">
        {money(slice.value)} · {slice.percent.toFixed(1)}%
      </span>
    </div>
  );
}

// Donut chart with a legend.
// `data` looks like: [{ id, name, color, value, percent }, ...]
export default function CategoryPieChart({ data, total }) {
  const { money } = useSettings();

  return (
    <div className="pie-layout">
      <div className="pie-box" role="img" aria-label="Pie chart of expenses by category">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="62%"
              outerRadius="100%"
              paddingAngle={data.length > 1 ? 2 : 0}
              stroke="none"
              startAngle={90}
              endAngle={-270}
            >
              {data.map((slice) => (
                <Cell key={slice.id} fill={slice.color} />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip money={money} />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pie-center">
          <span className="pie-center-label">Total</span>
          <span className="pie-center-value amount">{money(total, { maximumFractionDigits: 0 })}</span>
        </div>
      </div>

      <ul className="pie-legend">
        {data.map((slice) => (
          <li key={slice.id}>
            <span className="pie-legend-dot" style={{ background: slice.color }} />
            <span className="pie-legend-name">{slice.name}</span>
            <span className="pie-legend-percent">{slice.percent.toFixed(0)}%</span>
            <span className="pie-legend-value amount">{money(slice.value, { maximumFractionDigits: 0 })}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
