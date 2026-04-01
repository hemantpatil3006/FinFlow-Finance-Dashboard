"use client";

import { Provider } from "react-redux";
import { store }    from "@/store";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { hydrate }     from "@/store/transactionsSlice";
import { hydrateRole } from "@/store/roleSlice";
import { hydrateTheme } from "@/store/themeSlice";

function Hydrator({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    try {
      // Transactions
      const txRaw = localStorage.getItem("finflow_transactions");
      if (txRaw) dispatch(hydrate(JSON.parse(txRaw)));

      // Role
      const role = localStorage.getItem("finflow_role");
      if (role) dispatch(hydrateRole(role));

      // Theme
      const theme = localStorage.getItem("finflow_theme") || "dark";
      dispatch(hydrateTheme(theme));
      document.documentElement.setAttribute("data-theme", theme);
      document.documentElement.classList.add("theme-transition");
    } catch {}
  }, [dispatch]);

  return children;
}

export default function StoreProvider({ children }) {
  return (
    <Provider store={store}>
      <Hydrator>{children}</Hydrator>
    </Provider>
  );
}
