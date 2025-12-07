import { useEffect, useState } from "react";

const API = "http://localhost:8000";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [budgetsRes, categoriesRes] = await Promise.all([
        fetch(`${API}/budgets`),
        fetch(`${API}/categories`),
      ]);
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

  const addBudget = async () => {
    if (!amount || !categoryId) return;
    await fetch(`${API}/budgets?category_id=${categoryId}&amount=${amount}`, {
      method: "POST",
    });
    setAmount("");
    setCategoryId("");
    loadData();
  };

  const deleteBudget = async (id) => {
    await fetch(`${API}/budgets/${id}`, { method: "DELETE" });
    loadData();
  };

  const getCategoryName = (id) => {
    const cat = categories.find((c) => c.id === id);
    return cat ? cat.name : "Unknown";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
          <span className="text-xl"></span>
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Budgets</h2>
      </div>
      <p className="text-slate-500 text-sm mb-6">Set budget limits for each category</p>

      {/* Form */}
      <div className="grid gap-3 mb-6">
        <select
          className="border border-slate-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">Select a category...</option>
          {categories.map((cat) => (
            <option value={cat.id} key={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          className="border border-slate-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Budget amount (KES)..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          onClick={addBudget}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Add Budget
        </button>
      </div>

      {/* List */}
      {loading ? (
        <p className="text-slate-400 text-center py-8">Loading...</p>
      ) : budgets.length === 0 ? (
        <p className="text-slate-400 text-center py-8">No budgets yet. Create one above!</p>
      ) : (
        <ul className="space-y-2">
          {budgets.map((b) => (
            <li
              key={b.id}
              className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100"
            >
              <div>
                <span className="font-medium text-slate-700">{getCategoryName(b.category_id)}</span>
                <span className="text-emerald-600 font-semibold ml-2">KES {b.amount.toLocaleString()}</span>
              </div>
              <button
                onClick={() => deleteBudget(b.id)}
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
