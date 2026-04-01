"use client";

import { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { addTransaction } from "@/store/transactionsSlice";
import { CATEGORIES } from "@/store/constants";
import { X, Plus, AlertCircle } from "lucide-react";

const INITIAL = { name: "", amount: "", category: "Food & Dining", type: "expense", date: "" };

export default function AddTransactionModal({ open, onClose }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const firstRef = useRef(null);

  useEffect(() => {
    if (open) {
      setForm({ ...INITIAL, date: new Date().toISOString().split("T")[0] });
      setErrors({});
      setTimeout(() => firstRef.current?.focus(), 50);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Description is required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = "Enter a valid positive amount";
    if (!form.date) e.date = "Date is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 400)); // UX: brief "saving" feel
    dispatch(addTransaction({
      ...form,
      amount: parseFloat(form.amount),
    }));
    setSaving(false);
    onClose();
  };

  const field = (key, label, type = "text", extra = {}) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 6, letterSpacing: ".04em" }}>
        {label}
      </label>
      <input
        ref={key === "name" ? firstRef : undefined}
        type={type}
        value={form[key]}
        onChange={(e) => { setForm((f) => ({ ...f, [key]: e.target.value })); setErrors((er) => ({ ...er, [key]: undefined })); }}
        style={{
          width: "100%", padding: "10px 12px",
          background: "#0f172a", border: `1px solid ${errors[key] ? "#ef4444" : "#1e293b"}`,
          borderRadius: 10, fontSize: 14, color: "#f1f5f9", outline: "none",
          transition: "border-color .15s",
        }}
        onFocus={e => e.target.style.borderColor = errors[key] ? "#ef4444" : "#3b82f6"}
        onBlur={e  => e.target.style.borderColor = errors[key] ? "#ef4444" : "#1e293b"}
        {...extra}
      />
      {errors[key] && (
        <p style={{ marginTop: 5, fontSize: 11, color: "#f87171", display: "flex", alignItems: "center", gap: 4 }}>
          <AlertCircle style={{ width: 11, height: 11 }} /> {errors[key]}
        </p>
      )}
    </div>
  );

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)",
      }} />

      {/* Modal */}
      <div style={{
        position: "fixed", zIndex: 201,
        top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "min(480px, calc(100vw - 32px))",
        background: "#111827", border: "1px solid #1e293b",
        borderRadius: 20, boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
        animation: "fadeUp .25s ease-out both",
      }}>
        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "20px 24px 0",
        }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: "#f8fafc" }}>Add Transaction</h2>
            <p style={{ fontSize: 12, color: "#475569", marginTop: 3 }}>Fill in the details below</p>
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: 8, border: "none",
            background: "#1e293b", color: "#64748b", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background .15s, color .15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#334155"; e.currentTarget.style.color = "#f1f5f9"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#1e293b"; e.currentTarget.style.color = "#64748b"; }}
          >
            <X style={{ width: 15, height: 15 }} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: "20px 24px 24px" }}>
          {field("name", "Description", "text", { placeholder: "e.g. Netflix Subscription" })}

          {/* Amount + Type row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 6, letterSpacing: ".04em" }}>Amount ($)</label>
              <input
                type="number" min="0.01" step="0.01"
                value={form.amount}
                onChange={e => { setForm(f => ({ ...f, amount: e.target.value })); setErrors(er => ({ ...er, amount: undefined })); }}
                placeholder="0.00"
                style={{
                  width: "100%", padding: "10px 12px",
                  background: "#0f172a", border: `1px solid ${errors.amount ? "#ef4444" : "#1e293b"}`,
                  borderRadius: 10, fontSize: 14, color: "#f1f5f9", outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = errors.amount ? "#ef4444" : "#3b82f6"}
                onBlur={e  => e.target.style.borderColor = errors.amount ? "#ef4444" : "#1e293b"}
              />
              {errors.amount && <p style={{ marginTop: 5, fontSize: 11, color: "#f87171", display: "flex", alignItems: "center", gap: 4 }}><AlertCircle style={{ width: 11, height: 11 }} /> {errors.amount}</p>}
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 6, letterSpacing: ".04em" }}>Type</label>
              <div style={{ display: "flex", gap: 6 }}>
                {["expense", "income"].map(t => (
                  <button key={t} type="button"
                    onClick={() => setForm(f => ({ ...f, type: t }))}
                    style={{
                      flex: 1, padding: "10px 4px", borderRadius: 10, border: "1px solid",
                      fontSize: 13, fontWeight: 600, cursor: "pointer",
                      borderColor: form.type === t ? (t === "income" ? "#10b981" : "#ef4444") : "#1e293b",
                      background: form.type === t ? (t === "income" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)") : "#0f172a",
                      color: form.type === t ? (t === "income" ? "#34d399" : "#f87171") : "#64748b",
                      transition: "all .15s",
                      textTransform: "capitalize",
                    }}
                  >{t}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Category */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 6, letterSpacing: ".04em" }}>Category</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              style={{
                width: "100%", padding: "10px 12px",
                background: "#0f172a", border: "1px solid #1e293b",
                borderRadius: 10, fontSize: 14, color: "#f1f5f9", outline: "none",
                cursor: "pointer",
              }}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e  => e.target.style.borderColor = "#1e293b"}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Date */}
          {field("date", "Date", "date")}

          {/* Actions */}
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <button type="button" onClick={onClose} style={{
              flex: 1, padding: "11px", borderRadius: 11,
              background: "#1e293b", border: "none", color: "#64748b",
              fontSize: 14, fontWeight: 600, cursor: "pointer",
              transition: "background .15s, color .15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "#334155"; e.currentTarget.style.color = "#f1f5f9"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#1e293b"; e.currentTarget.style.color = "#64748b"; }}
            >
              Cancel
            </button>
            <button type="submit" disabled={saving} style={{
              flex: 2, padding: "11px", borderRadius: 11, border: "none",
              background: saving ? "#1e3a5f" : "linear-gradient(135deg,#3b82f6,#6366f1)",
              color: "#fff", fontSize: 14, fontWeight: 700, cursor: saving ? "wait" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
              transition: "opacity .15s",
              opacity: saving ? 0.7 : 1,
            }}>
              {saving ? (
                <><span style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", animation: "spin 0.7s linear infinite", display: "inline-block" }} />Saving…</>
              ) : (
                <><Plus style={{ width: 15, height: 15 }} />Add Transaction</>
              )}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translate(-50%,-46%); } to { opacity:1; transform:translate(-50%,-50%); } }
      `}</style>
    </>
  );
}
