"use client";

import { memo } from "react";
import { useSelector } from "react-redux";
import { Tv, Briefcase, ShoppingCart, Car, Laptop, Zap, Package, Coffee, ArrowUpRight, ArrowDownRight, Plus } from "lucide-react";

const ICONS = { tv: Tv, briefcase: Briefcase, "shopping-cart": ShoppingCart, car: Car, laptop: Laptop, zap: Zap, package: Package, coffee: Coffee };

const RecentTransactions = memo(function RecentTransactions({ onAdd }) {
  const transactions = useSelector((s) => s.transactions.items);
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  return (
    <div className="card" style={{ padding: "20px 22px" }}>
      {/* Header */}
      <div className="recent-tx-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, gap: 12 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>Recent Transactions</h3>
          <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 3 }}>Latest financial activity</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {onAdd && (
            <button onClick={onAdd} style={{
              display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600,
              color: "#60a5fa", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)",
              borderRadius: 8, padding: "6px 12px", cursor: "pointer", transition: "background .15s",
            }}>
              <Plus style={{ width: 12, height: 12 }} /> Add
            </button>
          )}
          <button style={{
            fontSize: 12, fontWeight: 600, color: "#60a5fa",
            background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)",
            borderRadius: 8, padding: "6px 14px", cursor: "pointer",
          }}>
            View All
          </button>
        </div>
      </div>

      {/* Transactions */}
      {recent.length === 0 ? (
        <div style={{ textAlign: "center", padding: "32px 0", color: "var(--text-3)" }}>
          <p style={{ fontSize: 13 }}>No transactions yet</p>
        </div>
      ) : (
        <div>
          {recent.map((tx, i) => {
            const Icon   = ICONS[tx.icon] ?? Package;
            const income = tx.type === "income";
            const isLast = i === recent.length - 1;
            return (
              <div key={tx.id} className="tx-item" style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "12px 8px",
                borderBottom: isLast ? "none" : "1px solid var(--border)",
                borderRadius: 10, transition: "background .12s", cursor: "default",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg-surface)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: 11, flexShrink: 0,
                  background: income ? "rgba(16,185,129,0.1)" : "rgba(100,116,139,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon style={{ width: 16, height: 16, color: income ? "#34d399" : "var(--text-3)" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {tx.name}
                  </p>
                  <p style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>
                    {tx.category} · {new Date(tx.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </p>
                </div>
                {tx.status === "pending" && (
                  <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", background: "rgba(245,158,11,0.1)", color: "#fbbf24", border: "1px solid rgba(245,158,11,0.2)", padding: "3px 8px", borderRadius: 6, flexShrink: 0 }}>
                    Pending
                  </span>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
                  {income
                    ? <ArrowUpRight   style={{ width: 14, height: 14, color: "#34d399" }} />
                    : <ArrowDownRight style={{ width: 14, height: 14, color: "#f87171" }} />
                  }
                  <span style={{ fontSize: 13, fontWeight: 700, color: income ? "#34d399" : "var(--text-1)" }}>
                    {income ? "+" : "-"}${Math.abs(tx.amount).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <style>{`
        @media (max-width: 500px) {
          .recent-tx-header { flex-direction: column !important; align-items: flex-start !important; }
          .tx-item { padding: 12px 2px !important; gap: 8px !important; }
          .tx-item p { font-size: 12px !important; }
        }
      `}</style>
    </div>
  );
});

export default RecentTransactions;
