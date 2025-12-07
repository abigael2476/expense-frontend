import { useState } from "react";
import Dashboard from "./Dashboard";
import Categories from "./Categories";
import Budgets from "./Budgets";
import Expenses from "./Expenses";

const tabs = [
  { id: "dashboard", label: "Dashboard" },
  { id: "categories", label: "Categories" },
  { id: "budgets", label: "Budgets" },
  { id: "expenses", label: "Expenses" },
];

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold">Finance Tracker</h1>
          <p className="text-blue-100 text-sm">Personal budget management for Kenyans</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setPage(tab.id)}
              className={`px-4 py-3 font-medium text-sm whitespace-nowrap transition-colors ${
                page === tab.id
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto p-4 py-6">
        {page === "dashboard" && <Dashboard />}
        {page === "categories" && <Categories />}
        {page === "budgets" && <Budgets />}
        {page === "expenses" && <Expenses />}
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-slate-400 text-sm">
        Finance Tracker &copy; 2024 - School Project
      </footer>
    </div>
  );
}

export default App;
