import { useEffect, useState } from "react";

const API = "http://localhost:8000";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [cost, setCost] = useState("");
  const [budgetId, setBudgetId] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [expensesRes, budgetsRes, categoriesRes] = await Promise.all([
        fetch(`${API}/expenses`),
        fetch(`${API}/budgets`),
        fetch(`${API}/categories`),
      ]);
      setExpenses(await expensesRes.json());
      setBudgets(await budgetsRes.json());
      setCategories(await categoriesRes.json());
    } catch (err) {
      console.error("Failed to load data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addExpense = async () => {
    if (!title || !cost || !budgetId) return;
    await fetch(
      `${API}/expenses?budget_id=${budgetId}&title=${encodeURIComponent(title)}&cost=${cost}`,
      { method: "POST" }
    );
    setTitle("");
    setCost("");
    setBudgetId("");
    loadData();
  };

  const deleteExpense = async (id) => {
    await fetch(`${API}/expenses/${id}`, { method: "DELETE" });
    loadData();
  };

  const getBudgetLabel = (id) => {
    const budget = budgets.find((b) => b.id === id);
    if (!budget) return "Unknown";
    const cat = categories.find((c) => c.id === budget.category_id);
    return cat ? `${cat.name} (KES ${budget.amount.toLocaleString()})` : `Budget #${id}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
          <span className="text-xl"></span>
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Expenses</h2>
      </div>
      <p className="text-slate-500 text-sm mb-6">Track your spending against budgets</p>

      {/* Form */}
      <div className="grid gap-3 mb-6">
        <select
          className="border border-slate-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={budgetId}
          onChange={(e) => setBudgetId(e.target.value)}
        >
          <option value="">Select a budget...</option>
          {budgets.map((b) => {
            const cat = categories.find((c) => c.id === b.category_id);
            return (
              <option value={b.id} key={b.id}>
                {cat ? cat.name : "Unknown"} — KES {b.amount.toLocaleString()}
              </option>
            );
          })}
        </select>

        <input
          className="border border-slate-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="What did you spend on?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          className="border border-slate-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Amount spent (KES)..."
          value={cost}
          onChange={(e) => setCost(e.target.value)}
        />

        <button
          onClick={addExpense}
          className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Add Expense
        </button>
      </div>

      {/* List */}
      {loading ? (
        <p className="text-slate-400 text-center py-8">Loading...</p>
      ) : expenses.length === 0 ? (
        <p className="text-slate-400 text-center py-8">No expenses recorded yet.</p>
      ) : (
        <ul className="space-y-2">
          {expenses.map((ex) => (
            <li
              key={ex.id}
              className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100"
            >
              <div>
                <span className="font-medium text-slate-700">{ex.title}</span>
                <span className="text-violet-600 font-semibold ml-2">KES {ex.cost.toLocaleString()}</span>
                <span className="text-slate-400 text-sm ml-2">({getBudgetLabel(ex.budget_id)})</span>
              </div>
              <button
                onClick={() => deleteExpense(ex.id)}
                className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
