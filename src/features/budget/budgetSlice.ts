import { createSlice, nanoid } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { loadTransactions } from "../../app/storage";


export type Category = "Food" | "Bills" | "Transport" | "Fun" | "Other";
export type TxType = "income" | "expense";

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: TxType;
  category: Category;
  date: string;
};

type BudgetState = {
  transactions: Transaction[];
};

const seeded = loadTransactions();

const initialState: BudgetState = {
  transactions:
    seeded ??
    [
      { id: nanoid(), title: "Paycheck", amount: 1200, type: "income", category: "Other", date: new Date().toISOString() },
      { id: nanoid(), title: "Groceries", amount: 60, type: "expense", category: "Food", date: new Date().toISOString() },
    ],
};


const budgetSlice = createSlice({
  name: "budget",
  initialState,
  reducers: {
    addTransaction: {
      reducer(state, action: PayloadAction<Transaction>) {
        state.transactions.unshift(action.payload);
      },
      prepare(data: Omit<Transaction, "id">) {
        return { payload: { ...data, id: nanoid() } };
      },
    },
    removeTransaction(state, action: PayloadAction<string>) {
      state.transactions = state.transactions.filter(t => t.id !== action.payload);
    },
  },
});

export const { addTransaction, removeTransaction } = budgetSlice.actions;
export default budgetSlice.reducer;
