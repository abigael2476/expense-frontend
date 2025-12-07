import { useEffect, useState } from "react";

const API = "http://localhost:8000";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  const loadCategories = async () => {
    try {
      const res = await fetch(`${API}/categories`);
      setCategories(await res.json());
    } catch (err) {
      console.error("Failed to load categories:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const addCategory = async () => {
    if (!name.trim()) return;
    await fetch(`${API}/categories?name=${encodeURIComponent(name)}`, { method: "POST" });
    setName("");
    loadCategories();
  };

  const deleteCategory = async (id) => {
    await fetch(`${API}/categories/${id}`, { method: "DELETE" });
    loadCategories();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addCategory();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <span className="text-xl"></span>
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Categories</h2>
      </div>
      <p className="text-slate-500 text-sm mb-6 ml-13">Create categories to organize your budgets (e.g., Food, Transport, Bills)</p>

      {/* Add form */}
      <div className="flex gap-2 mb-6">
        <input
          className="flex-1 border border-slate-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter category name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={addCategory}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors"
        >
          Add
        </button>
      </div>

      {/* List */}
      {loading ? (
        <p className="text-slate-400 text-center py-8">Loading...</p>
      ) : categories.length === 0 ? (
        <p className="text-slate-400 text-center py-8">No categories yet. Add one above!</p>
      ) : (
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li
              key={cat.id}
              className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100"
            >
              <span className="font-medium text-slate-700">{cat.name}</span>
              <button
                onClick={() => deleteCategory(cat.id)}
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
