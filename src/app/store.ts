import { configureStore } from "@reduxjs/toolkit";
import budgetReducer from "../features/budget/budgetSlice";
import { saveTransactions } from "./storage";



export const store = configureStore({
  reducer: { budget: budgetReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

store.subscribe(() => {
  saveTransactions(store.getState().budget.transactions);
});
