"use client";

import { memo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { spendingByCategory } from "@/data/mockData";

const Tip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="custom-tooltip">
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: d.color }} />
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-1)" }}>{d.name}</span>
      </div>
      <p style={{ fontSize: 12, color: "var(--text-3)" }}>
        ${d.value.toLocaleString()} · <strong style={{ color: "var(--text-2)" }}>{d.percentage}%</strong>
      </p>
    </div>
  );
};

const SpendingChart = memo(function SpendingChart() {
  const total = spendingByCategory.reduce((s, i) => s + i.value, 0);

  return (
    <div className="card" style={{ padding: "22px 20px 20px", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>Spending by Category</h3>
        <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 3 }}>
          Total: <strong style={{ color: "var(--text-2)" }}>${total.toLocaleString()}</strong> this month
        </p>
      </div>

      {/* Donut chart */}
      <div style={{ position: "relative", width: "100%", height: 200, touchAction: "pan-y" }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={spendingByCategory}
              cx="50%" cy="50%"
              innerRadius={60} outerRadius={88}
              paddingAngle={2} dataKey="value"
              stroke="none"
              animationBegin={100} animationDuration={700}
            >
              {spendingByCategory.map((e, i) => (
                <Cell key={i} fill={e.color} />
              ))}
            </Pie>
            <Tooltip content={<Tip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          pointerEvents: "none",
        }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: "var(--text-1)" }}>
            ${(total / 1000).toFixed(1)}k
          </span>
          <span style={{ fontSize: 10, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 2 }}>
            Spent
          </span>
        </div>
      </div>

      {/* Legend grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "6px 10px", marginTop: 14,
      }}>
        {spendingByCategory.map(item => (
          <div key={item.name} style={{
            display: "flex", alignItems: "center", gap: 7,
            padding: "6px 8px", borderRadius: 8,
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
            transition: "border-color .15s, background .15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-hover)"; e.currentTarget.style.background = "var(--bg-elevated)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "var(--bg-surface)"; }}
          >
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: item.color, flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: "var(--text-3)", flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {item.name}
            </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text-2)", flexShrink: 0 }}>
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default SpendingChart;
