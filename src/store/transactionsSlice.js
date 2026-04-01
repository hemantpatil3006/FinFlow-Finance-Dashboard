import { createSlice } from "@reduxjs/toolkit";
import { INITIAL_TRANSACTIONS } from "./constants";

const LS_KEY = "finflow_transactions";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveToStorage(items) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(items));
  } catch {}
}

const initialState = {
  items: INITIAL_TRANSACTIONS,
  filters: {
    search: "",
    category: "all",
    type: "all",       // "all" | "income" | "expense"
    sortBy: "date-desc",
  },
  loading: false,
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    // Hydrate from localStorage on app boot
    hydrate(state, action) {
      if (action.payload && action.payload.length > 0) {
        state.items = action.payload;
      }
    },

    addTransaction(state, action) {
      const tx = {
        ...action.payload,
        id: Date.now(),
        icon: iconForCategory(action.payload.category),
        status: "completed",
      };
      state.items.unshift(tx);
      saveToStorage(state.items);
    },

    updateTransaction(state, action) {
      const { id, ...updates } = action.payload;
      const idx = state.items.findIndex((t) => t.id === id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...updates };
        state.items[idx].icon = iconForCategory(state.items[idx].category);
        saveToStorage(state.items);
      }
    },

    deleteTransaction(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
      saveToStorage(state.items);
    },

    setFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },

    resetFilters(state) {
      state.filters = initialState.filters;
    },
  },
});

function iconForCategory(cat) {
  const map = {
    "Food & Dining": "coffee",
    Housing: "zap",
    Transport: "car",
    Entertainment: "tv",
    Shopping: "shopping-cart",
    Utilities: "zap",
    Healthcare: "package",
    Income: "briefcase",
    Other: "package",
  };
  return map[cat] ?? "package";
}

export const {
  hydrate,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  setFilter,
  resetFilters,
} = transactionsSlice.actions;

export default transactionsSlice.reducer;

// ── Selectors ─────────────────────────────────────────────────

export function selectFilteredTransactions(state) {
  const { items, filters } = state.transactions;
  let list = [...items];

  // Search
  if (filters.search.trim()) {
    const q = filters.search.toLowerCase();
    list = list.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  // Category
  if (filters.category !== "all") {
    list = list.filter((t) => t.category === filters.category);
  }

  // Type
  if (filters.type !== "all") {
    list = list.filter((t) => t.type === filters.type);
  }

  // Sort
  list.sort((a, b) => {
    switch (filters.sortBy) {
      case "date-desc":
        return new Date(b.date) - new Date(a.date);
      case "date-asc":
        return new Date(a.date) - new Date(b.date);
      case "amount-desc":
        return b.amount - a.amount;
      case "amount-asc":
        return a.amount - b.amount;
      default:
        return 0;
    }
  });

  return list;
}

export function selectSummary(state) {
  const items = state.transactions.items;
  const income   = items.filter((t) => t.type === "income")
                        .reduce((s, t) => s + t.amount, 0);
  const expenses = items.filter((t) => t.type === "expense")
                        .reduce((s, t) => s + t.amount, 0);
  return {
    totalBalance: income - expenses,
    income,
    expenses,
    savings: Math.max(0, income - expenses),
  };
}
