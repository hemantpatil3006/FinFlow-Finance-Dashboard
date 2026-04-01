"use client";

import { memo } from "react";
import { TrendingUp, TrendingDown, Wallet, CreditCard, PiggyBank } from "lucide-react";

const CONFIGS = {
  balance:  { Icon:Wallet,     from:"#3b82f6", to:"#6366f1", glow:"rgba(59,130,246,0.22)",  accent:"#60a5fa" },
  income:   { Icon:TrendingUp, from:"#10b981", to:"#059669", glow:"rgba(16,185,129,0.22)",  accent:"#34d399" },
  expenses: { Icon:CreditCard, from:"#ef4444", to:"#b91c1c", glow:"rgba(239,68,68,0.22)",   accent:"#f87171" },
  savings:  { Icon:PiggyBank,  from:"#8b5cf6", to:"#6d28d9", glow:"rgba(139,92,246,0.22)",  accent:"#a78bfa" },
};

const SummaryCard = memo(function SummaryCard({ title, amount, type, change, changeType }) {
  const cfg = CONFIGS[type] ?? CONFIGS.balance;
  const { Icon } = cfg;
  const up = changeType === "positive";

  const formatted = new Intl.NumberFormat("en-US", {
    style:"currency", currency:"USD", minimumFractionDigits:2,
  }).format(amount ?? 0);

  return (
    <div style={{
      background:"var(--bg-card)", border:"1px solid var(--border)",
      borderRadius:16, padding:"20px 20px 18px",
      position:"relative", overflow:"hidden",
      transition:"border-color .2s, transform .2s, background .35s",
      cursor:"default",
    }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor="var(--border-hover)"; e.currentTarget.style.transform="translateY(-2px)"; }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.transform="none"; }}
    >
      {/* Glow blob */}
      <div style={{ position:"absolute", top:-20, right:-20, width:100, height:100, borderRadius:"50%", background:`radial-gradient(circle,${cfg.glow} 0%,transparent 70%)`, pointerEvents:"none" }} />

      {/* Icon + badge */}
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:18 }}>
        <div style={{ width:42, height:42, borderRadius:11, flexShrink:0, background:`linear-gradient(135deg,${cfg.from},${cfg.to})`, boxShadow:`0 6px 20px ${cfg.glow}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Icon style={{width:19,height:19,color:"#fff"}}/>
        </div>
        {change != null && (
          <span style={{ display:"inline-flex", alignItems:"center", gap:3, fontSize:11, fontWeight:700, letterSpacing:".02em", background:up?"rgba(16,185,129,0.12)":"rgba(239,68,68,0.12)", color:up?"#34d399":"#f87171", padding:"4px 9px", borderRadius:8 }}>
            {up ? <TrendingUp style={{width:11,height:11}}/> : <TrendingDown style={{width:11,height:11}}/>}
            {change}%
          </span>
        )}
      </div>

      <p style={{ fontSize:26, fontWeight:800, color:"var(--text-1)", letterSpacing:"-0.6px", lineHeight:1, marginBottom:5 }}>{formatted}</p>
      <p style={{ fontSize:12, color:"var(--text-3)", fontWeight:500 }}>{title}</p>

      {/* Bottom accent */}
      <div style={{ position:"absolute", bottom:0, left:0, right:0, height:2, background:`linear-gradient(to right,${cfg.from}60,transparent)`, borderRadius:"0 0 16px 16px" }} />
    </div>
  );
});

export default SummaryCard;
