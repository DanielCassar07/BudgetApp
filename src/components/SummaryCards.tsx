import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

export default function SummaryCards() {
  const tx = useSelector((s: RootState) => s.budget.transactions);

  const income = tx.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expense = tx.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance = income - expense;

return (
  <div className="grid gap-4 sm:grid-cols-3">
    <div className="rounded-2xl shadow p-4 bg-gradient-to-br from-indigo-500 to-violet-500 text-white">
      <p className="text-sm opacity-90">Balance</p>
      <p className="text-2xl font-semibold">€{balance.toFixed(2)}</p>
    </div>

    <div className="rounded-2xl shadow p-4 bg-gradient-to-br from-emerald-500 to-lime-500 text-white">
      <p className="text-sm opacity-90">Income</p>
      <p className="text-2xl font-semibold">€{income.toFixed(2)}</p>
    </div>

    <div className="rounded-2xl shadow p-4 bg-gradient-to-br from-rose-500 to-orange-500 text-white">
      <p className="text-sm opacity-90">Expenses</p>
      <p className="text-2xl font-semibold">€{expense.toFixed(2)}</p>
    </div>
  </div>
);

}
