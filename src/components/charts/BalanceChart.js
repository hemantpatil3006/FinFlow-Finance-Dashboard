"use client";

import { memo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { balanceOverTime } from "@/data/mockData";

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p style={{ fontSize:12, fontWeight:700, color:"var(--text-2)", marginBottom:8 }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display:"flex", alignItems:"center", gap:7, marginBottom:3 }}>
          <span style={{ width:7, height:7, borderRadius:"50%", background:p.color, flexShrink:0 }} />
          <span style={{ fontSize:12, color:"var(--text-3)", textTransform:"capitalize" }}>{p.dataKey}:</span>
          <span style={{ fontSize:12, fontWeight:700, color:"var(--text-1)" }}>${p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

const LEGEND = [
  { key:"balance",  color:"#3b82f6", label:"Balance"  },
  { key:"income",   color:"#10b981", label:"Income"   },
  { key:"expenses", color:"#ef4444", label:"Expenses" },
];

const BalanceChart = memo(function BalanceChart() {
  return (
    <div className="card" style={{ padding:"22px 24px 16px" }}>
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:20, flexWrap:"wrap", gap:10 }}>
        <div>
          <h3 style={{ fontSize:16, fontWeight:700, color:"var(--text-1)" }}>Balance Overview</h3>
          <p style={{ fontSize:12, color:"var(--text-3)", marginTop:3 }}>Monthly trend — Jan to Dec 2026</p>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          {LEGEND.map(l=>(
            <div key={l.key} style={{ display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ width:8, height:8, borderRadius:"50%", background:l.color, flexShrink:0 }} />
              <span style={{ fontSize:12, color:"var(--text-3)" }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ width:"100%", height:260, touchAction: "pan-y" }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={balanceOverTime} margin={{ top:4, right:4, left:-18, bottom:0 }}>
            <defs>
              <linearGradient id="gBal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#3b82f6" stopOpacity={0.25}/>
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="gInc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#10b981" stopOpacity={0.18}/>
                <stop offset="100%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="gExp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#ef4444" stopOpacity={0.12}/>
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false}/>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill:"var(--chart-axis)", fontSize:11 }}/>
            <YAxis axisLine={false} tickLine={false} tick={{ fill:"var(--chart-axis)", fontSize:11 }} tickFormatter={v=>`$${v/1000}k`}/>
            <Tooltip content={<Tip/>}/>
            <Area type="monotone" dataKey="balance"  stroke="#3b82f6" strokeWidth={2.5} fill="url(#gBal)" dot={false} activeDot={{ r:5, fill:"#3b82f6", stroke:"#1e3a5f", strokeWidth:2 }}/>
            <Area type="monotone" dataKey="income"   stroke="#10b981" strokeWidth={2}   fill="url(#gInc)" dot={false} activeDot={{ r:4, fill:"#10b981", strokeWidth:2 }}/>
            <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2}   fill="url(#gExp)" dot={false} activeDot={{ r:4, fill:"#ef4444", strokeWidth:2 }}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

export default BalanceChart;
