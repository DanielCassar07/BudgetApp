import type { Transaction } from "../features/budget/budgetSlice";

const KEY = "budgetbuddy_transactions_v1";

export function loadTransactions(): Transaction[] | undefined {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as Transaction[];
    return Array.isArray(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

export function saveTransactions(txs: Transaction[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(txs));
  } catch {
    // ignore storage errors (private mode, quota, etc.)
  }
}
