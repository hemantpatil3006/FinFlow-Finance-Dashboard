"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "@/components/layout/Sidebar";
import Navbar  from "@/components/layout/Navbar";
import AddTransactionModal from "@/components/ui/AddTransactionModal";
import { useExport } from "@/hooks/useExport";
import {
  selectFilteredTransactions, setFilter, resetFilters, deleteTransaction,
} from "@/store/transactionsSlice";
import { selectIsAdmin } from "@/store/roleSlice";
import { CATEGORIES, SORT_OPTIONS } from "@/store/constants";
import {
  Search, Plus, Trash2, X, FileSearch,
  Tv, Briefcase, ShoppingCart, Car, Laptop, Zap, Package, Coffee,
  Download, FileJson, FileText, ChevronDown,
  ArrowUpRight, ArrowDownRight, SlidersHorizontal, Filter,
} from "lucide-react";

const ICONS = {
  tv: Tv, briefcase: Briefcase, "shopping-cart": ShoppingCart,
  car: Car, laptop: Laptop, zap: Zap, package: Package, coffee: Coffee,
};
const fmt = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(n);

/* ── Custom Select ─────────────────────────────────────────── */
function CustomSelect({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const active = options.find(o => o.value === value);

  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const isFiltered = value !== options[0]?.value;

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button onClick={() => setOpen(o => !o)} style={{
        display: "flex", alignItems: "center", gap: 6, padding: "7px 12px",
        background: isFiltered ? "rgba(59,130,246,0.1)" : "var(--bg-surface)",
        border: `1px solid ${isFiltered ? "rgba(59,130,246,0.4)" : "var(--border)"}`,
        borderRadius: 10, fontSize: 13, fontWeight: isFiltered ? 600 : 500,
        color: isFiltered ? "#60a5fa" : "var(--text-2)", cursor: "pointer",
        whiteSpace: "nowrap", transition: "all .15s",
        minWidth: 130,
      }}>
        <span style={{ flex: 1, textAlign: "left" }}>{active?.label ?? placeholder}</span>
        <ChevronDown style={{
          width: 13, height: 13, flexShrink: 0, color: "var(--text-3)",
          transform: open ? "rotate(180deg)" : "none", transition: "transform .2s",
        }} />
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 490 }} />
          <div style={{
            position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 500,
            background: "var(--bg-card)", border: "1px solid var(--border)",
            borderRadius: 12, overflow: "hidden",
            boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
            minWidth: "100%", animation: "dropIn .18s ease both",
          }}>
            {options.map(opt => (
              <button key={opt.value} onClick={() => { onChange(opt.value); setOpen(false); }}
                style={{
                  width: "100%", padding: "9px 14px", display: "flex", alignItems: "center",
                  gap: 8, border: "none", textAlign: "left", cursor: "pointer",
                  fontSize: 13, fontWeight: opt.value === value ? 600 : 400,
                  color: opt.value === value ? "#60a5fa" : "var(--text-2)",
                  background: opt.value === value ? "rgba(59,130,246,0.08)" : "transparent",
                  transition: "background .12s",
                }}
                onMouseEnter={e => { if (opt.value !== value) e.currentTarget.style.background = "var(--bg-surface)"; }}
                onMouseLeave={e => { if (opt.value !== value) e.currentTarget.style.background = "transparent"; }}
              >
                {opt.value === value && <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3b82f6", flexShrink: 0 }} />}
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ── Type Chip ──────────────────────────────────────────────── */
function TypeChip({ label, active, onClick, color }) {
  return (
    <button onClick={onClick} style={{
      padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: active ? 700 : 500,
      cursor: "pointer", transition: "all .18s",
      border: `1px solid ${active ? color : "var(--border)"}`,
      background: active ? `${color}15` : "transparent",
      color: active ? color : "var(--text-3)",
      letterSpacing: active ? ".01em" : "normal",
    }}>
      {label}
    </button>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN PAGE
   ══════════════════════════════════════════════════════════════ */
export default function TransactionsPage() {
  const dispatch  = useDispatch();
  const txs       = useSelector(selectFilteredTransactions);
  const filters   = useSelector((s) => s.transactions.filters);
  const isAdmin   = useSelector(selectIsAdmin);
  const allTxs    = useSelector((s) => s.transactions.items);
  const { exportCSV, exportJSON } = useExport();

  const [modal,      setModal]      = useState(false);
  const [confirm,    setConfirm]    = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const exportRef = useRef(null);

  const totalIncome   = allTxs.filter(t => t.type === "income"  ).reduce((s, t) => s + t.amount, 0);
  const totalExpenses = allTxs.filter(t => t.type === "expense" ).reduce((s, t) => s + t.amount, 0);
  const hasFilters    = filters.search || filters.category !== "all" || filters.type !== "all" || filters.sortBy !== "date-desc";

  useEffect(() => {
    const close = (e) => { if (!exportRef.current?.contains(e.target)) setExportOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handleDelete = useCallback((id) => {
    dispatch(deleteTransaction(id));
    setConfirm(null);
  }, [dispatch]);

  const CATEGORIES_OPTIONS = [
    { value: "all", label: "All Categories" },
    ...CATEGORIES.map(c => ({ value: c, label: c })),
  ];

  const SORT_OPT = SORT_OPTIONS.map(o => ({ value: o.value, label: o.label }));

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-page)", display: "flex" }}>
      <Sidebar />

      <div className="main-content" style={{ marginLeft: 260, flex: "1 1 0%", minWidth: 0, display: "flex", flexDirection: "column", transition: "margin-left .28s" }}>
        <Navbar />

        <main style={{ flex: 1, padding: "28px 28px 60px" }}>

          {/* ── Page Header ─── */}
          <div className="anim-1" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
            <div className="header-text">
              <h1 className="page-title" style={{ fontSize: 26, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.4px" }}>Transactions</h1>
              <div className="page-subtitle" style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13, color: "var(--text-3)" }}>
                  {txs.length} transaction{txs.length !== 1 ? "s" : ""}
                </span>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--border)" }} />
                <span style={{ fontSize: 13, color: "#34d399", fontWeight: 600 }}>↑ {fmt(totalIncome)}</span>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--border)" }} />
                <span style={{ fontSize: 13, color: "#f87171", fontWeight: 600 }}>↓ {fmt(totalExpenses)}</span>
              </div>
            </div>

            <div className="header-actions" style={{ display: "flex", gap: 10, alignItems: "center" }}>
              {/* Export */}
              <div ref={exportRef} style={{ position: "relative" }}>
                <button onClick={() => setExportOpen(o => !o)} style={{
                  display: "flex", alignItems: "center", gap: 7, padding: "10px 16px",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: 12, color: "var(--text-2)", fontSize: 13, fontWeight: 600,
                  cursor: "pointer", transition: "all .15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-hover)"; e.currentTarget.style.color = "var(--text-1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
                >
                  <Download style={{ width: 14, height: 14 }} /> Export
                  <ChevronDown style={{ width: 12, height: 12, color: "var(--text-3)", transform: exportOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
                </button>
                {exportOpen && (
                  <div style={{
                    position: "absolute", top: "calc(100% + 6px)", right: 0, zIndex: 100,
                    background: "var(--bg-card)", border: "1px solid var(--border)",
                    borderRadius: 12, overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
                    minWidth: 190, animation: "dropIn .18s ease both",
                  }}>
                    <p style={{ fontSize: 10, fontWeight: 700, color: "var(--text-3)", letterSpacing: ".1em", textTransform: "uppercase", padding: "10px 14px 6px" }}>
                      {hasFilters ? "Export filtered" : "Export all"}
                    </p>
                    {[
                      { label: "CSV spreadsheet", Icon: FileText, action: () => { exportCSV(true); setExportOpen(false); } },
                      { label: "JSON data",        Icon: FileJson, action: () => { exportJSON(true); setExportOpen(false); } },
                    ].map(({ label, Icon, action }) => (
                      <button key={label} onClick={action} style={{
                        width: "100%", display: "flex", alignItems: "center", gap: 10,
                        padding: "10px 14px", border: "none", background: "transparent",
                        color: "var(--text-2)", fontSize: 13, cursor: "pointer",
                        transition: "background .12s, color .12s",
                      }}
                        onMouseEnter={e => { e.currentTarget.style.background = "var(--bg-surface)"; e.currentTarget.style.color = "var(--text-1)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-2)"; }}
                      >
                        <Icon style={{ width: 14, height: 14 }} /> {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Transaction (Admin) */}
              {isAdmin && (
                <button onClick={() => setModal(true)} style={{
                  display: "flex", alignItems: "center", gap: 7, padding: "10px 18px",
                  borderRadius: 12, border: "none",
                  background: "linear-gradient(135deg,#3b82f6,#6366f1)",
                  color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer",
                  boxShadow: "0 4px 14px rgba(59,130,246,0.35)",
                  transition: "opacity .15s, transform .15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = ".9"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "none"; }}
                >
                  <Plus style={{ width: 15, height: 15 }} /> Add Transaction
                </button>
              )}
            </div>
          </div>

          {/* Viewer notice */}
          {!isAdmin && (
            <div className="anim-1" style={{
              display: "flex", alignItems: "center", gap: 8, padding: "10px 16px",
              borderRadius: 10, marginBottom: 14,
              background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.2)",
            }}>
              <span style={{ fontSize: 12, color: "#fbbf24" }}>
                👁 Viewer mode — switch to Admin to add or delete transactions
              </span>
            </div>
          )}

          {/* ── Filter Bar ─────────────────────────────────── */}
          <div className="anim-2" style={{
            background: "var(--bg-card)", border: "1px solid var(--border)",
            borderRadius: 16, padding: "16px 18px", marginBottom: 16,
            position: "relative", zIndex: 10,
          }}>
            {/* Search */}
            <div style={{ position: "relative", marginBottom: 14 }}>
              <Search style={{
                position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                width: 15, height: 15, color: "var(--text-3)",
              }} />
              <input type="text" placeholder="Search transactions by name or category…"
                value={filters.search}
                onChange={e => dispatch(setFilter({ key: "search", value: e.target.value }))}
                style={{
                  width: "100%", padding: "11px 40px 11px 42px",
                  background: "var(--bg-surface)", border: "1px solid var(--border)",
                  borderRadius: 12, fontSize: 13, color: "var(--text-1)", outline: "none",
                  transition: "border-color .15s, box-shadow .15s",
                }}
                onFocus={e => { e.target.style.borderColor = "#3b82f6"; e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.12)"; }}
                onBlur={e  => { e.target.style.borderColor = "var(--border)"; e.target.style.boxShadow = "none"; }}
              />
              {filters.search && (
                <button onClick={() => dispatch(setFilter({ key: "search", value: "" }))}
                  style={{
                    position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                    background: "var(--bg-elevated)", border: "none", color: "var(--text-3)",
                    cursor: "pointer", borderRadius: 6, padding: "2px", display: "flex",
                    transition: "color .15s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--text-1)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--text-3)"}
                >
                  <X style={{ width: 13, height: 13 }} />
                </button>
              )}
            </div>

            {/* Filter row */}
            <div className="filter-row" style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {/* Type chips */}
              <div className="filter-item" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Filter style={{ width: 13, height: 13, color: "var(--text-4)" }} />
                <span style={{ fontSize: 12, color: "var(--text-4)", marginRight: 2 }}>Type</span>
                {[
                  { value: "all",     label: "All",     color: "#3b82f6" },
                  { value: "income",  label: "Income",  color: "#10b981" },
                  { value: "expense", label: "Expense", color: "#ef4444" },
                ].map(t => (
                  <TypeChip key={t.value} label={t.label} color={t.color}
                    active={filters.type === t.value}
                    onClick={() => dispatch(setFilter({ key: "type", value: t.value }))}
                  />
                ))}
              </div>

              {/* Divider */}
              <div className="filter-divider" style={{ width: 1, height: 24, background: "var(--border)", flexShrink: 0 }} />

              {/* Category custom select */}
              <div className="filter-item" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <SlidersHorizontal style={{ width: 13, height: 13, color: "var(--text-4)" }} />
                <span style={{ fontSize: 12, color: "var(--text-4)" }}>Category</span>
                <CustomSelect
                  value={filters.category}
                  onChange={v => dispatch(setFilter({ key: "category", value: v }))}
                  options={CATEGORIES_OPTIONS}
                  placeholder="All Categories"
                />
              </div>

              {/* Sort custom select */}
              <div className="filter-item" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, color: "var(--text-4)" }}>Sort</span>
                <CustomSelect
                  value={filters.sortBy}
                  onChange={v => dispatch(setFilter({ key: "sortBy", value: v }))}
                  options={SORT_OPT}
                  placeholder="Date (Newest)"
                />
              </div>

              {/* Clear */}
              {hasFilters && (
                <button onClick={() => dispatch(resetFilters())} style={{
                  marginLeft: "auto", display: "flex", alignItems: "center", gap: 5,
                  fontSize: 12, color: "var(--text-3)", background: "none", border: "none",
                  cursor: "pointer", padding: "5px 10px", borderRadius: 8,
                  transition: "background .15s, color .15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--bg-surface)"; e.currentTarget.style.color = "var(--text-1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--text-3)"; }}
                >
                  <X style={{ width: 11, height: 11 }} /> Clear all
                </button>
              )}
            </div>
          </div>

          {/* ── Table ─────────────────────────────────────── */}
          <div className="anim-3" style={{
            background: "var(--bg-card)", border: "1px solid var(--border)",
            borderRadius: 16, overflowX: "auto", overflowY: "hidden", WebkitOverflowScrolling: "touch"
          }}>
            <div style={{ minWidth: 640 }}>
              {/* Table header */}
              <div style={{
                display: "grid", gridTemplateColumns: "minmax(0,2.3fr) minmax(130px,1.2fr) minmax(0,1.1fr) minmax(0,1.1fr) 40px",
                padding: "12px 20px", gap: 8,
                background: "var(--bg-surface)", borderBottom: "1px solid var(--border)",
                borderRadius: "16px 16px 0 0",
              }}>
                {["Description", "Category", "Date", "Amount", ""].map((h, i) => (
                  <span key={i} style={{
                    fontSize: 11, fontWeight: 700, color: "var(--text-4)",
                    textTransform: "uppercase", letterSpacing: ".08em",
                  }}>{h}</span>
                ))}
              </div>

            {/* Empty state */}
            {txs.length === 0 && (
              <div style={{ padding: "60px 24px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "var(--bg-surface)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <FileSearch style={{ width: 24, height: 24, color: "var(--text-3)" }} />
                </div>
                <p style={{ fontSize: 15, fontWeight: 700, color: "var(--text-2)", marginBottom: 6 }}>No transactions found</p>
                <p style={{ fontSize: 13, color: "var(--text-3)" }}>Try adjusting your search or filters</p>
                {hasFilters && (
                  <button onClick={() => dispatch(resetFilters())} style={{
                    marginTop: 16, padding: "8px 20px", borderRadius: 10, border: "none",
                    background: "var(--bg-surface)", color: "var(--text-2)",
                    fontSize: 13, fontWeight: 600, cursor: "pointer",
                    transition: "background .15s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--bg-elevated)"}
                    onMouseLeave={e => e.currentTarget.style.background = "var(--bg-surface)"}
                  >Clear filters</button>
                )}
              </div>
            )}

            {/* Rows */}
            {txs.map((tx, i) => {
              const Icon   = ICONS[tx.icon] ?? Package;
              const income = tx.type === "income";
              return (
                <div key={tx.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0,2.3fr) minmax(130px,1.2fr) minmax(0,1.1fr) minmax(0,1.1fr) 40px",
                    padding: "14px 20px", gap: 8,
                    borderBottom: i < txs.length - 1 ? "1px solid var(--border)" : "none",
                    alignItems: "center", transition: "background .12s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--bg-surface)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  {/* Description */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                      background: income ? "rgba(16,185,129,0.1)" : "var(--bg-surface)",
                      border: `1px solid ${income ? "rgba(16,185,129,0.2)" : "var(--border)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Icon style={{ width: 15, height: 15, color: income ? "#34d399" : "var(--text-3)" }} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {tx.name}
                      </p>
                      {tx.status === "pending" && (
                        <span style={{
                          fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em",
                          background: "rgba(245,158,11,0.12)", color: "#f59e0b",
                          border: "1px solid rgba(245,158,11,0.25)", padding: "1px 7px", borderRadius: 5,
                          display: "inline-block", marginTop: 3,
                        }}>Pending</span>
                      )}
                    </div>
                  </div>

                  {/* Category */}
                  <span style={{
                    fontSize: 12, color: "var(--text-3)", fontWeight: 500,
                    background: "var(--bg-surface)", border: "1px solid var(--border)",
                    padding: "4px 10px", borderRadius: 7, whiteSpace: "nowrap",
                    overflow: "hidden", textOverflow: "ellipsis", display: "inline-block",
                    maxWidth: "100%",
                  }}>
                    {tx.category}
                  </span>

                  {/* Date */}
                  <span style={{ fontSize: 12, color: "var(--text-3)" }}>
                    {new Date(tx.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>

                  {/* Amount */}
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    {income
                      ? <ArrowUpRight   style={{ width: 14, height: 14, color: "#34d399", flexShrink: 0 }} />
                      : <ArrowDownRight style={{ width: 14, height: 14, color: "#f87171", flexShrink: 0 }} />
                    }
                    <span style={{
                      fontSize: 14, fontWeight: 700,
                      color: income ? "#34d399" : "var(--text-1)",
                    }}>
                      {income ? "+" : "−"}{fmt(tx.amount)}
                    </span>
                  </div>

                  {/* Delete */}
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    {isAdmin && (
                      <button onClick={() => setConfirm(tx.id)}
                        style={{
                          width: 30, height: 30, borderRadius: 8, border: "none",
                          background: "transparent", color: "var(--text-4)",
                          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "background .12s, color .12s",
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.1)"; e.currentTarget.style.color = "#f87171"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-4)"; }}
                      >
                        <Trash2 style={{ width: 13, height: 13 }} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            
            {/* End of horizontally scrollable table wrapper */}
            </div>
          </div>

        </main>
      </div>

      <AddTransactionModal open={modal} onClose={() => setModal(false)} />

      {/* Delete confirm */}
      {confirm && (
        <>
          <div onClick={() => setConfirm(null)}
            style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} />
          <div style={{
            position: "fixed", zIndex: 201, top: "50%", left: "50%", transform: "translate(-50%,-50%)",
            width: 340, background: "var(--bg-card)", border: "1px solid var(--border)",
            borderRadius: 18, padding: "26px", boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
            animation: "dropIn .2s ease both",
          }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: "rgba(239,68,68,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Trash2 style={{ width: 20, height: 20, color: "#f87171" }} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", marginBottom: 8 }}>Delete Transaction?</h3>
            <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 22, lineHeight: 1.55 }}>
              This will permanently remove the transaction. This action cannot be undone.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setConfirm(null)} style={{
                flex: 1, padding: "11px", borderRadius: 11,
                background: "var(--bg-surface)", border: "1px solid var(--border)",
                color: "var(--text-2)", fontWeight: 600, cursor: "pointer", fontSize: 13,
                transition: "background .15s",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg-elevated)"}
                onMouseLeave={e => e.currentTarget.style.background = "var(--bg-surface)"}
              >Cancel</button>
              <button onClick={() => handleDelete(confirm)} style={{
                flex: 1, padding: "11px", borderRadius: 11,
                background: "linear-gradient(135deg,#ef4444,#b91c1c)",
                border: "none", color: "#fff", fontWeight: 700,
                cursor: "pointer", fontSize: 13,
                boxShadow: "0 4px 14px rgba(239,68,68,0.35)",
                transition: "opacity .15s",
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = ".9"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >Delete</button>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-8px) scale(.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media (max-width: 900px) {
          .main-content { margin-left: 0 !important; width: 100% !important; max-width: 100vw !important; overflow-x: hidden !important; }
          body { max-width: 100vw; overflow-x: hidden; }
          main { padding: 20px 16px 80px !important; }
        }
        @media (max-width: 600px) {
          .filter-row { display: grid !important; grid-template-columns: 1fr; gap: 12px !important; }
          .filter-divider { display: none !important; }
          .filter-item { width: 100%; }
          .page-title { font-size: 22px !important; text-align: center !important; }
          .header-text { width: 100%; display: flex; flex-direction: column; align-items: center; text-align: center; }
          .page-subtitle { justify-content: center !important; }
          .header-actions { width: 100%; justify-content: center !important; }
        }
      `}</style>
    </div>
  );
}
