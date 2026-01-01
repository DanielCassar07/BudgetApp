import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { removeTransaction } from "../features/budget/budgetSlice";

export default function TransactionList() {
  const dispatch = useDispatch<AppDispatch>();
  const tx = useSelector((s: RootState) => s.budget.transactions);

  return (
    <div className="rounded-2xl shadow p-4 bg-white">
      <h2 className="font-semibold mb-3">Transactions</h2>
      <div className="space-y-2">
        {tx.map(t => (
          <div key={t.id} className="flex items-center justify-between border rounded-xl p-3">
            <div>
              <p className="font-medium">{t.title}</p>
              <p className="text-sm opacity-70">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-3">
              <p className={`font-semibold ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
                {t.type === "income" ? "+" : "-"}€{t.amount.toFixed(2)}
              </p>
              <button className="text-sm underline" onClick={() => dispatch(removeTransaction(t.id))}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
