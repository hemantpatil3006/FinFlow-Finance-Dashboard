import { configureStore } from "@reduxjs/toolkit";
import transactionsReducer from "./transactionsSlice";
import roleReducer         from "./roleSlice";
import themeReducer        from "./themeSlice";

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    role:         roleReducer,
    theme:        themeReducer,
  },
});
