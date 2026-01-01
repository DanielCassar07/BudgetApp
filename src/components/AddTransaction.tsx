import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { addTransaction } from "../features/budget/budgetSlice";
import type { Category, TxType } from "../features/budget/budgetSlice";

const categories: Category[] = ["Food", "Bills", "Transport", "Fun", "Other"];

export default function AddTransaction() {
  const dispatch = useDispatch<AppDispatch>();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState<number | "">(""); // allow empty input
  const [type, setType] = useState<TxType>("expense");
  const [category, setCategory] = useState<Category>("Food");

  const canSubmit = title.trim().length > 0 && amount !== "" && Number(amount) > 0;

  return (
    <div className="rounded-2xl shadow p-4 bg-white">
      <h2 className="font-semibold mb-3">Add transaction</h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <input
          className="border rounded-xl p-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (e.g., Rent)"
        />

        <input
          className="border rounded-xl p-2"
          type="number"
          inputMode="decimal"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value === "" ? "" : Number(e.target.value))
          }
          placeholder="Amount"
        />

        <select
          className="border rounded-xl p-2"
          value={type}
          onChange={(e) => setType(e.target.value as TxType)}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <select
          className="border rounded-xl p-2"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <button
        className={`mt-3 w-full rounded-xl p-2 shadow text-white ${
          canSubmit ? "bg-black" : "bg-black/50 cursor-not-allowed"
        }`}
        disabled={!canSubmit}
        onClick={() => {
          if (!canSubmit) return;

          dispatch(
            addTransaction({
              title: title.trim(),
              amount: Number(amount),
              type,
              category,
              date: new Date().toISOString(),
            })
          );

          setTitle("");
          setAmount(""); // reset to empty (not 0)
          setType("expense");
          setCategory("Food");
        }}
      >
        Add
      </button>
    </div>
  );
}
