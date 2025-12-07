import { useEffect, useState } from "react";

const API = "http://localhost:8000";

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, budRes, expRes] = await Promise.all([
          fetch(`${API}/categories`),
          fetch(`${API}/budgets`),
          fetch(`${API}/expenses`),
        ]);
        setCategories(await catRes.json());
        setBudgets(await budRes.json());
        setExpenses(await expRes.json());
      } catch (err) {
        console.error("Failed to load:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
  const totalSpent = expenses.reduce((sum, e) => sum + e.cost, 0);
  const remaining = totalBudget - totalSpent;
  const spentPercent = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const getCategoryName = (catId) => {
    const cat = categories.find((c) => c.id === catId);
    return cat ? cat.name : "Unknown";
  };

  const getBudgetSpending = (budgetId) => {
    return expenses.filter((e) => e.budget_id === budgetId).reduce((sum, e) => sum + e.cost, 0);
  };

  if (loading) {
    return <div className="text-center py-12 text-slate-400">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <p className="text-slate-500 text-sm font-medium">Total Budget</p>
          <p className="text-2xl font-bold text-slate-800">KES {totalBudget.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <p className="text-slate-500 text-sm font-medium">Total Spent</p>
          <p className="text-2xl font-bold text-violet-600">KES {totalSpent.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <p className="text-slate-500 text-sm font-medium">Remaining</p>
          <p className={`text-2xl font-bold ${remaining >= 0 ? "text-emerald-600" : "text-red-600"}`}>
            KES {remaining.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
        <div className="flex justify-between items-center mb-2">
          <p className="font-medium text-slate-700">Monthly Spending</p>
          <p className="text-sm text-slate-500">{spentPercent.toFixed(1)}% used</p>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all ${spentPercent > 90 ? "bg-red-500" : spentPercent > 70 ? "bg-amber-500" : "bg-emerald-500"}`}
            style={{ width: `${Math.min(spentPercent, 100)}%` }}
          />
        </div>
      </div>

      {/* Budget Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Budget Breakdown</h3>
        <div className="space-y-4">
          {budgets.map((budget) => {
            const spent = getBudgetSpending(budget.id);
            const percent = budget.amount > 0 ? (spent / budget.amount) * 100 : 0;
            return (
              <div key={budget.id}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-slate-700">
                    {getCategoryName(budget.category_id)}
                  </span>
                  <span className="text-sm text-slate-500">
                    KES {spent.toLocaleString()} / {budget.amount.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${percent > 90 ? "bg-red-500" : percent > 70 ? "bg-amber-500" : "bg-blue-500"}`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Expenses */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Recent Expenses</h3>
        {expenses.length === 0 ? (
          <p className="text-slate-400 text-center py-4">No expenses yet</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {expenses.slice(-5).reverse().map((exp) => {
              const budget = budgets.find((b) => b.id === exp.budget_id);
              return (
                <li key={exp.id} className="py-3 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-slate-700">{exp.title}</p>
                    <p className="text-xs text-slate-400">
                      {budget ? getCategoryName(budget.category_id) : "Unknown"}
                    </p>
                  </div>
                  <span className="font-semibold text-slate-800">KES {exp.cost.toLocaleString()}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
