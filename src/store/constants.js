import { recentTransactions } from "@/data/mockData";

// Extend mock data with proper IDs and fields
export const INITIAL_TRANSACTIONS = recentTransactions.map((t) => ({
  ...t,
  id: t.id,
  type: t.amount > 0 ? "income" : "expense",
  amount: Math.abs(t.amount),
}));

export const CATEGORIES = [
  "Income",
  "Food & Dining",
  "Housing",
  "Transport",
  "Entertainment",
  "Shopping",
  "Utilities",
  "Healthcare",
  "Other",
];

export const SORT_OPTIONS = [
  { value: "date-desc",   label: "Date (Newest)" },
  { value: "date-asc",    label: "Date (Oldest)" },
  { value: "amount-desc", label: "Amount (High → Low)" },
  { value: "amount-asc",  label: "Amount (Low → High)" },
];
