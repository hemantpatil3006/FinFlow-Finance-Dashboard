import { useCallback } from "react";
import { useSelector } from "react-redux";
import { selectFilteredTransactions } from "@/store/transactionsSlice";

/**
 * Hook providing export functionality for transactions.
 * Exports either the filtered set or all transactions.
 */
export function useExport() {
  const filtered = useSelector(selectFilteredTransactions);
  const all      = useSelector((s) => s.transactions.items);

  const exportCSV = useCallback((useFiltered = true) => {
    const data = useFiltered ? filtered : all;
    if (!data.length) { alert("No transactions to export."); return; }

    const headers = ["ID", "Name", "Category", "Type", "Amount", "Date", "Status"];
    const rows = data.map((t) => [
      t.id,
      `"${t.name.replace(/"/g, '""')}"`,
      t.category,
      t.type,
      t.amount.toFixed(2),
      new Date(t.date).toLocaleDateString("en-US"),
      t.status || "completed",
    ]);

    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    download(csv, `finflow-transactions-${dateStamp()}.csv`, "text/csv");
  }, [filtered, all]);

  const exportJSON = useCallback((useFiltered = true) => {
    const data = useFiltered ? filtered : all;
    if (!data.length) { alert("No transactions to export."); return; }

    const json = JSON.stringify(
      data.map(({ id, name, category, type, amount, date, status }) => ({ id, name, category, type, amount, date, status })),
      null, 2
    );
    download(json, `finflow-transactions-${dateStamp()}.json`, "application/json");
  }, [filtered, all]);

  return { exportCSV, exportJSON };
}

function download(content, filename, type) {
  const blob = new Blob([content], { type });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function dateStamp() {
  return new Date().toISOString().split("T")[0];
}
