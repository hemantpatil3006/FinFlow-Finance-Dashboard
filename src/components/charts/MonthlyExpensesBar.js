"use client";

import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell,
} from "recharts";
import { useSelector } from "react-redux";
import { balanceOverTime } from "@/data/mockData";

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p style={{ fontSize: 12, fontWeight: 700, color: "var(--text-2)", marginBottom: 8 }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display:"flex", alignItems:"center", gap:7, marginBottom:3 }}>
          <span style={{ width:8, height:8, borderRadius:"50%", background:p.fill, flexShrink:0 }} />
          <span style={{ fontSize:12, color:"var(--text-3)", textTransform:"capitalize" }}>{p.name}:</span>
          <span style={{ fontSize:12, fontWeight:700, color:"var(--text-1)" }}>${p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

const MONTH_COLORS = [
  "#3b82f6","#6366f1","#8b5cf6","#a78bfa","#3b82f6","#6366f1",
  "#8b5cf6","#a78bfa","#3b82f6","#6366f1","#8b5cf6","#a78bfa",
];

export default function MonthlyExpensesBar({ data }) {
  // Use passed data or fall back to mockData
  const chartData = data ?? balanceOverTime.map((d, i) => ({
    month: d.month,
    Income: d.income,
    Expenses: d.expenses,
  }));

  return (
    <div className="card" style={{ padding:"22px 24px 16px" }}>
      <div style={{ marginBottom:20 }}>
        <h3 style={{ fontSize:16, fontWeight:700, color:"var(--text-1)" }}>Monthly Income vs Expenses</h3>
        <p style={{ fontSize:12, color:"var(--text-3)", marginTop:3 }}>Comparison across all months</p>
      </div>

      <div style={{ width:"100%", height:280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barCategoryGap="28%" barGap={3}
            margin={{ top:4, right:4, left:-14, bottom:0 }}>
            <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false}
              tick={{ fill:"var(--chart-axis)", fontSize:11 }} />
            <YAxis axisLine={false} tickLine={false}
              tick={{ fill:"var(--chart-axis)", fontSize:11 }}
              tickFormatter={v => `$${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`} />
            <Tooltip content={<Tip />} cursor={{ fill:"rgba(255,255,255,0.03)" }} />
            <Legend
              wrapperStyle={{ fontSize:12, color:"var(--text-3)", paddingTop:12 }}
              iconType="circle" iconSize={8}
            />
            <Bar dataKey="Income"   fill="#10b981" radius={[4,4,0,0]}
              animationDuration={800} animationEasing="ease-out" />
            <Bar dataKey="Expenses" fill="#3b82f6" radius={[4,4,0,0]}
              animationDuration={900} animationEasing="ease-out" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
