import { useMemo } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";
import StatCard from "../components/StatCard.jsx";
import MonthlyChart from "../components/MonthlyChart.jsx";
import CategoryPieChart from "../components/CategoryPieChart.jsx";
import TransactionsTable from "../components/TransactionsTable.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Icon from "../components/Icon.jsx";
import { useExpenses } from "../context/ExpenseContext.jsx";
import { useSettings } from "../context/SettingsContext.jsx";
import { getCategoryTotals, getMonthlyTotals, getSummary, sortByDateDesc } from "../utils/stats.js";
import "./Dashboard.css";

const RECENT_COUNT = 6;
const MONTHS_SHOWN = 6;

export default function Dashboard() {
  const { expenses } = useExpenses();
  const { settings, money } = useSettings();

  // Everything on this page is calculated from the expense list.
  const summary = useMemo(() => getSummary(expenses), [expenses]);
  const monthly = useMemo(() => getMonthlyTotals(expenses, MONTHS_SHOWN), [expenses]);
  const byCategory = useMemo(() => getCategoryTotals(expenses), [expenses]);
  const recent = useMemo(() => sortByDateDesc(expenses).slice(0, RECENT_COUNT), [expenses]);

  const budget = Number(settings.monthlyBudget) || 0;
  const budgetUsed = budget > 0 ? (summary.thisMonth / budget) * 100 : 0;
  const firstName = settings.name.trim().split(/\s+/)[0];

  const addButton = (
    <Link to="/expenses/new" className="btn btn-primary">
      <Icon name="plus" size={18} />
      Add expense
    </Link>
  );

  return (
    <div className="page">
      <div className="dashboard-intro">
        <h2>{firstName ? `Welcome back, ${firstName}` : "Welcome back"}</h2>
        <p>Here is where your money went recently.</p>
      </div>

      <div className="stat-grid">
        <StatCard label="Total expenses" value={money(summary.total)} icon="wallet" tone="primary">
          All recorded expenses
        </StatCard>

        <StatCard label="This month's expenses" value={money(summary.thisMonth)} icon="calendar" tone="amber">
          {summary.change !== null && (
            <span className={`stat-trend ${summary.change > 0 ? "is-up" : "is-down"}`}>
              <Icon name={summary.change > 0 ? "arrowUp" : "arrowDown"} size={12} />
              {Math.abs(summary.change).toFixed(1)}%
            </span>
          )}
          {summary.change !== null ? "vs last month" : "No spending last month to compare"}
          {budget > 0 && (
            <>
              <div className={`budget-bar ${budgetUsed > 100 ? "is-over" : ""}`}>
                <span style={{ width: `${Math.min(budgetUsed, 100)}%` }} />
              </div>
              <div className="budget-text">
                {budgetUsed.toFixed(0)}% of {money(budget)} budget
              </div>
            </>
          )}
        </StatCard>

        <StatCard label="Transaction count" value={summary.count.toLocaleString()} icon="list" tone="blue">
          Average {money(Math.round(summary.average))} per transaction
        </StatCard>
      </div>

      {expenses.length === 0 ? (
        <Card>
          <EmptyState
            title="No expenses yet"
            message="Add your first expense to see your monthly totals and category breakdown here."
            action={addButton}
          />
        </Card>
      ) : (
        <>
          <div className="chart-grid">
            <Card title="Monthly expenses" subtitle={`Total spending over the last ${MONTHS_SHOWN} months`}>
              <MonthlyChart data={monthly} />
            </Card>

            <Card title="Spending by category" subtitle="Share of all recorded expenses">
              <CategoryPieChart data={byCategory} total={summary.total} />
            </Card>
          </div>

          <Card
            title="Recent transactions"
            subtitle={`Your latest ${recent.length} expenses`}
            flush
            action={
              <Link to="/expenses" className="btn btn-ghost btn-sm">
                View all
                <Icon name="arrowRight" size={15} />
              </Link>
            }
          >
            <TransactionsTable expenses={recent} />
          </Card>
        </>
      )}
    </div>
  );
}
