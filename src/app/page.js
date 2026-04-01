"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import SummaryCard from "@/components/ui/SummaryCard";
import BalanceChart from "@/components/charts/BalanceChart";
import SpendingChart from "@/components/charts/SpendingChart";
import RecentTransactions from "@/components/ui/RecentTransactions";
import AddTransactionModal from "@/components/ui/AddTransactionModal";
import { selectSummary } from "@/store/transactionsSlice";
import { selectIsAdmin } from "@/store/roleSlice";
import { Activity, CalendarDays, Plus } from "lucide-react";

export default function DashboardPage() {
  const summary = useSelector(selectSummary);
  const isAdmin = useSelector(selectIsAdmin);
  const [modal, setModal] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-page)", display: "flex" }}>
      <Sidebar />

      <div className="main-content" style={{ marginLeft: 260, flex: "1 1 0%", minWidth: 0, display: "flex", flexDirection: "column", transition: "margin-left .28s" }}>
        <Navbar />

        <main style={{ flex: 1, padding: "28px 28px 60px" }}>

          {/* ── Header ─────────────────────────────────────── */}
          <div className="anim-1" style={{
            display: "flex", alignItems: "flex-start",
            justifyContent: "space-between", flexWrap: "wrap",
            gap: 12, marginBottom: 28,
          }}>
            <div className="header-text">
              <h1 className="page-title" style={{ fontSize: 28, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.5px", lineHeight: 1.2 }}>
                Good Evening, <span className="gradient-text">Hemant</span> 👋
              </h1>
              <p className="page-subtitle" style={{ marginTop: 6, fontSize: 13, color: "var(--text-3)", display: "flex", alignItems: "center", gap: 6 }}>
                <Activity style={{ width: 13, height: 13, color: "#10b981" }} />
                Your financial overview is looking healthy
              </p>
            </div>
            <div className="header-actions" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 5,
                fontSize: 12, color: "var(--text-3)",
                background: "var(--bg-card)", border: "1px solid var(--border)",
                borderRadius: 10, padding: "8px 10px",
              }}>
                <CalendarDays style={{ width: 13, height: 13 }} />
                {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </div>
              {isAdmin && (
                <button onClick={() => setModal(true)} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "8px 14px", borderRadius: 10, border: "none",
                  background: "linear-gradient(135deg,#3b82f6,#6366f1)",
                  color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer",
                  boxShadow: "0 4px 14px rgba(59,130,246,0.3)",
                  transition: "opacity .15s, transform .15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = ".9"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "none"; }}
                >
                  <Plus style={{ width: 14, height: 14 }} /> Add Transaction
                </button>
              )}
            </div>
          </div>

          {/* ── Summary Cards ────────────────────────────────── */}
          <div className="anim-2" style={{
            display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 16, marginBottom: 20,
          }}>
            <SummaryCard title="Total Balance" amount={summary.totalBalance} type="balance" change={8.2} changeType="positive" />
            <SummaryCard title="Monthly Income" amount={summary.income} type="income" change={12.5} changeType="positive" />
            <SummaryCard title="Monthly Expenses" amount={summary.expenses} type="expenses" change={3.1} changeType="negative" />
            <SummaryCard title="Net Savings" amount={summary.savings} type="savings" change={24.8} changeType="positive" />
          </div>

          {/* ── Charts ─────────────────────────────────────── */}
          <div className="anim-3" style={{
            display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)",
            gap: 16, marginBottom: 20,
          }}>
            <BalanceChart />
            <SpendingChart />
          </div>

          {/* ── Recent Transactions ─────────────────────────── */}
          <div className="anim-4">
            <RecentTransactions onAdd={isAdmin ? () => setModal(true) : null} />
          </div>

        </main>
      </div>

      <AddTransactionModal open={modal} onClose={() => setModal(false)} />

      <style>{`
        @media (max-width: 900px) {
          .main-content { margin-left: 0 !important; width: 100% !important; max-width: 100vw !important; overflow-x: hidden !important; }
          body { max-width: 100vw; overflow-x: hidden; }
          [style*="repeat(4"] { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
          [style*="2fr) minmax(0, 1fr)"] { grid-template-columns: 1fr !important; }
          main { padding: 20px 16px 80px !important; }
        }
        @media (max-width: 500px) {
          [style*="repeat(4"] { grid-template-columns: 1fr !important; }
          .page-title { font-size: 22px !important; text-align: center !important; }
          .header-text { width: 100%; display: flex; flex-direction: column; align-items: center; text-align: center; }
          .page-subtitle { justify-content: center !important; }
          .header-actions { width: 100%; justify-content: center !important; }
        }
      `}</style>
    </div>
  );
}
