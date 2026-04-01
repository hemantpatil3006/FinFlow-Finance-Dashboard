"use client";

import { lazy, Suspense, memo } from "react";
import { useSelector } from "react-redux";
import Sidebar from "@/components/layout/Sidebar";
import Navbar  from "@/components/layout/Navbar";
import { useTransactionStats } from "@/hooks/useTransactionStats";
import {
  TrendingUp, TrendingDown, Target, Zap,
  AlertCircle, CheckCircle, Info, Star, Brain,
  ShoppingBag, ArrowUp, ArrowDown, Utensils, Monitor, Car, Briefcase, Activity, Package
} from "lucide-react";

// Category icon map
const getCategoryIcon = (cat) => {
  const c = (cat || "").toLowerCase();
  if (c.includes("food") || c.includes("dining")) return Utensils;
  if (c.includes("util")) return Zap;
  if (c.includes("shop")) return ShoppingBag;
  if (c.includes("entertain")) return Monitor;
  if (c.includes("trans")) return Car;
  if (c.includes("health")) return Activity;
  return Package;
};

// Lazy-load heavy chart
const MonthlyExpensesBar = lazy(() => import("@/components/charts/MonthlyExpensesBar"));

const fmt  = (n) => new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", maximumFractionDigits:0 }).format(n);
const fmtD = (n) => new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", minimumFractionDigits:2 }).format(n);

/* ── Health Score Gauge ──────────────────────────────────────── */
const SCORE_TIERS = [
  { min:80, label:"Excellent", color:"#10b981", emoji:"🏆" },
  { min:60, label:"Good",      color:"#3b82f6", emoji:"✅" },
  { min:40, label:"Fair",      color:"#f59e0b", emoji:"⚠️" },
  { min:0,  label:"Needs Work",color:"#ef4444", emoji:"🔴" },
];

function ScoreGauge({ score = 0 }) {
  const tier = SCORE_TIERS.find(t => score >= t.min) ?? SCORE_TIERS[3];
  const deg  = (score / 100) * 180;

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"24px 20px" }}>
      {/* Semi-circle gauge */}
      <div style={{ position:"relative", width:200, height:100, overflow:"hidden", marginBottom:16 }}>
        {/* Track */}
        <div style={{
          position:"absolute", bottom:0, left:0, right:0,
          width:200, height:200, borderRadius:"50%",
          background:`conic-gradient(var(--border) 0deg 180deg, transparent 180deg)`,
          transform:"rotate(0deg)",
        }} />
        {/* Fill */}
        <div style={{
          position:"absolute", bottom:0, left:0, right:0,
          width:200, height:200, borderRadius:"50%",
          background:`conic-gradient(${tier.color} 0deg ${deg}deg, transparent ${deg}deg 180deg)`,
          transition:"all 1s ease-out",
        }} />
        {/* Mask */}
        <div style={{
          position:"absolute", bottom:0, left:20, right:20,
          width:160, height:160, borderRadius:"50%",
          background:"var(--bg-card)",
        }} />
        {/* Needle */}
        <div style={{
          position:"absolute", bottom:4, left:"50%",
          width:2, height:80, background:tier.color,
          transformOrigin:"bottom center",
          transform:`translateX(-50%) rotate(${deg - 90}deg)`,
          transition:"transform 1s ease-out",
          borderRadius:2,
          boxShadow:`0 0 8px ${tier.color}`,
        }} />
        {/* Center dot */}
        <div style={{
          position:"absolute", bottom:0, left:"50%", transform:"translateX(-50%)",
          width:12, height:12, borderRadius:"50%",
          background:tier.color, boxShadow:`0 0 12px ${tier.color}`,
          marginBottom:-4,
        }} />
      </div>

      <div style={{ textAlign:"center" }}>
        <p style={{ fontSize:42, fontWeight:900, color:tier.color, lineHeight:1 }}>{score}</p>
        <p style={{ fontSize:12, color:"var(--text-3)", marginTop:4, letterSpacing:".04em" }}>/ 100</p>
        <div style={{
          display:"inline-flex", alignItems:"center", gap:6, marginTop:10,
          background:`${tier.color}15`, border:`1px solid ${tier.color}30`,
          borderRadius:20, padding:"5px 14px",
        }}>
          <span>{tier.emoji}</span>
          <span style={{ fontSize:13, fontWeight:700, color:tier.color }}>{tier.label}</span>
        </div>
      </div>
    </div>
  );
}

/* ── Stat Card ───────────────────────────────────────────────── */
const StatCard = memo(function StatCard({ icon: Icon, label, value, sub, color, trend }) {
  const up = trend > 0;
  return (
    <div className="card" style={{
      padding:"22px 20px",
      display:"flex", flexDirection:"column", gap:14,
      position:"relative", overflow:"hidden",
      transition:"transform .2s, border-color .2s",
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "none"}
    >
      {/* Subtle corner glow */}
      <div style={{ position:"absolute", top:-16, right:-16, width:80, height:80, borderRadius:"50%",
        background:`radial-gradient(circle,${color}22 0%,transparent 70%)`, pointerEvents:"none" }} />

      {/* Icon + trend row */}
      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
        {/* Animated icon orb */}
        <div className="insight-icon" style={{
          width:44, height:44, borderRadius:12, flexShrink:0,
          background:`linear-gradient(135deg,${color}22,${color}10)`,
          border:`1px solid ${color}30`,
          boxShadow:`0 4px 14px ${color}18`,
          display:"flex", alignItems:"center", justifyContent:"center",
          cursor:"default",
          transition:"box-shadow .2s, transform .2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 6px 20px ${color}40`; e.currentTarget.style.transform = "scale(1.08) rotate(-3deg)"; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 4px 14px ${color}18`; e.currentTarget.style.transform = "none"; }}
        >
          <Icon style={{ width:20, height:20, color }} />
        </div>

        {/* Trend badge */}
        {trend != null && (
          <span style={{
            display:"flex", alignItems:"center", gap:3, fontSize:11, fontWeight:700,
            background: up ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
            color: up ? "#34d399" : "#f87171",
            padding:"4px 9px", borderRadius:8,
            border: `1px solid ${up ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}`,
          }}>
            {up ? <ArrowUp style={{width:10,height:10}}/> : <ArrowDown style={{width:10,height:10}}/>}
            {Math.abs(trend).toFixed(1)}%
          </span>
        )}
      </div>

      {/* Value + label */}
      <div>
        <p className="stat-num" style={{ fontSize:24, fontWeight:800, color:"var(--text-1)", letterSpacing:"-0.5px", lineHeight:1.1 }}>{value}</p>
        <p style={{ fontSize:12, color:"var(--text-3)", marginTop:4, fontWeight:500 }}>{label}</p>
        {sub && <p style={{ fontSize:11, color:"var(--text-4)", marginTop:4, lineHeight:1.4 }}>{sub}</p>}
      </div>
    </div>
  );
});

/* ── Insight Tip ─────────────────────────────────────────────── */
const TIP_CFG = {
  positive: { Icon:CheckCircle, color:"#10b981", bg:"rgba(16,185,129,0.08)", border:"rgba(16,185,129,0.2)" },
  warning:  { Icon:AlertCircle, color:"#f59e0b", bg:"rgba(245,158,11,0.08)", border:"rgba(245,158,11,0.2)" },
  info:     { Icon:Info,        color:"#3b82f6", bg:"rgba(59,130,246,0.08)",  border:"rgba(59,130,246,0.2)"  },
};

function InsightTip({ type = "info", text, idx = 0 }) {
  const cfg = TIP_CFG[type] ?? TIP_CFG.info;
  return (
    <div className={`tip-${Math.min(idx, 3)}`} style={{
      display:"flex", gap:12, padding:"12px 14px",
      background:cfg.bg, border:`1px solid ${cfg.border}`, borderRadius:12,
      transition:"transform .15s, box-shadow .15s",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateX(4px)"; e.currentTarget.style.boxShadow = `0 4px 12px ${cfg.border}`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ width:28, height:28, borderRadius:8, background:cfg.bg, border:`1px solid ${cfg.border}`,
        display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <cfg.Icon style={{ width:14, height:14, color:cfg.color }} />
      </div>
      <p style={{ fontSize:13, color:"var(--text-2)", lineHeight:1.55, paddingTop:4 }}>{text}</p>
    </div>
  );
}

/* ── Category Progress Row ───────────────────────────────────── */
const CAT_COLORS = ["#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4","#ec4899","#f97316"];

function CategoryBar({ name, pct, total, rank }) {
  const color = CAT_COLORS[rank % CAT_COLORS.length];
  return (
    <div style={{ marginBottom:14 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ width:8, height:8, borderRadius:"50%", background:color, flexShrink:0 }} />
          <span style={{ fontSize:13, fontWeight:500, color:"var(--text-2)" }}>{name}</span>
        </div>
        <div style={{ display:"flex", gap:12 }}>
          <span style={{ fontSize:12, fontWeight:700, color:"var(--text-1)" }}>{pct.toFixed(1)}%</span>
          <span style={{ fontSize:12, color:"var(--text-3)", minWidth:72, textAlign:"right" }}>{fmtD(total)}</span>
        </div>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width:`${pct}%`, background:`linear-gradient(to right,${color},${color}aa)` }} />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN PAGE
   ══════════════════════════════════════════════════════════════ */
export default function InsightsPage() {
  const stats = useTransactionStats();

  return (
    <div style={{ minHeight:"100vh", background:"var(--bg-page)", display:"flex" }}>
      <Sidebar />

      <div className="main-content" style={{ marginLeft:260, flex:"1 1 0%", minWidth:0, display:"flex", flexDirection:"column", transition: "margin-left .28s" }}>
        <Navbar />

        <main style={{ flex:1, padding:"28px 28px 60px" }}>

          {/* ── Header ───────────────────────────────── */}
          <div className="anim-1 header-container" style={{ marginBottom:28 }}>
            <div className="header-text">
              <h1 className="page-title" style={{ fontSize:26, fontWeight:800, color:"var(--text-1)", letterSpacing:"-0.4px" }}>
                Financial Insights
              </h1>
              <p className="page-subtitle" style={{ fontSize:13, color:"var(--text-3)", marginTop:5, display:"flex", alignItems:"center", gap:6 }}>
                <Brain style={{ width:13, height:13, color:"#a78bfa" }} />
                AI-powered analysis of your spending patterns
              </p>
            </div>
          </div>

          {!stats ? (
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"80px 24px", color:"var(--text-3)", textAlign:"center" }}>
              <Brain style={{ width:48, height:48, marginBottom:16, opacity:.3 }} />
              <p style={{ fontSize:16, fontWeight:600 }}>No data yet</p>
              <p style={{ fontSize:13, marginTop:6 }}>Add some transactions to unlock insights.</p>
            </div>
          ) : (
            <>
              {/* ── Row 1: Health Score + 3 Stat Cards ── */}
              <div className="anim-2" style={{
                display:"grid",
                gridTemplateColumns:"1fr 1fr 1fr 1fr",
                gap:16, marginBottom:20,
              }}>
                {/* Health Score */}
                <div className="card" style={{ gridColumn:"span 1", overflow:"hidden", position:"relative" }}>
                  {/* Animated background pulse */}
                  <div style={{ position:"absolute", inset:0, pointerEvents:"none",
                    background:"radial-gradient(ellipse at 50% 100%,rgba(16,185,129,0.07) 0%,transparent 65%)" }} />
                  <div style={{ padding:"14px 18px 0", borderBottom:"1px solid var(--border)", position:"relative" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ width:26, height:26, borderRadius:7, background:"rgba(245,158,11,0.12)",
                        display:"flex", alignItems:"center", justifyContent:"center" }}>
                        <Star style={{ width:13, height:13, color:"#f59e0b" }} />
                      </div>
                      <p style={{ fontSize:12, fontWeight:700, color:"var(--text-3)", textTransform:"uppercase", letterSpacing:".06em" }}>
                        Financial Health
                      </p>
                    </div>
                  </div>
                  <ScoreGauge score={stats.score} />
                </div>

                {/* Savings Rate */}
                <StatCard
                  icon={Target}
                  label="Savings Rate"
                  value={`${stats.savingsRate.toFixed(1)}%`}
                  sub={`${fmt(stats.netSavings)} saved total`}
                  color="#10b981"
                  trend={stats.savingsRate - 20}
                />

                {/* Top Spending Category */}
                <StatCard
                  icon={getCategoryIcon(stats.topCategory.name)}
                  label="Top Expense"
                  value={stats.topCategory.name}
                  sub={`${stats.topCategory.pct.toFixed(1)}% of spending · ${fmtD(stats.topCategory.total)}`}
                  color="#f59e0b"
                />

                {/* Month vs Last Month */}
                <StatCard
                  icon={stats.monthDelta >= 0 ? TrendingUp : TrendingDown}
                  label="vs Last Month"
                  value={stats.currentMonth ? fmt(stats.currentMonth.expenses) : "—"}
                  sub={stats.previousMonth ? `Last month: ${fmt(stats.previousMonth.expenses)}` : "No previous data"}
                  color={stats.monthDelta >= 0 ? "#ef4444" : "#10b981"}
                  trend={stats.monthDelta}
                />
              </div>

              {/* ── Row 2: Monthly Bar Chart ─────────── */}
              <div className="anim-3" style={{ marginBottom:20 }}>
                <Suspense fallback={
                  <div className="card" style={{ height:360, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <div style={{ width:36, height:36, borderRadius:"50%", border:"3px solid rgba(255,255,255,.1)", borderTopColor:"#3b82f6", animation:"spin .8s linear infinite" }} />
                  </div>
                }>
                  <MonthlyExpensesBar />
                </Suspense>
              </div>

              {/* ── Row 3: Category Breakdown + Smart Insights ── */}
              <div className="anim-4 grid-2-col" style={{
                display:"grid", gridTemplateColumns:"minmax(0,1fr) minmax(0,1fr)",
                gap:16,
              }}>
                {/* Category Breakdown */}
                <div className="card" style={{ padding:"20px 22px" }}>
                  <h3 style={{ fontSize:15, fontWeight:700, color:"var(--text-1)", marginBottom:4 }}>Spending Breakdown</h3>
                  <p style={{ fontSize:12, color:"var(--text-3)", marginBottom:20 }}>Where your money goes</p>
                  {stats.categoryList.length === 0 ? (
                    <p style={{ fontSize:13, color:"var(--text-3)", textAlign:"center", padding:"32px 0" }}>No expense data</p>
                  ) : (
                    stats.categoryList.map((c, i) => (
                      <CategoryBar key={c.name} name={c.name} pct={c.pct} total={c.total} rank={i} />
                    ))
                  )}
                </div>

                {/* Smart Insights */}
                <div className="card" style={{ padding:"20px 22px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                    <div style={{ width:32, height:32, borderRadius:8, background:"rgba(167,139,250,0.15)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Brain style={{ width:15, height:15, color:"#a78bfa" }} />
                    </div>
                    <h3 style={{ fontSize:15, fontWeight:700, color:"var(--text-1)" }}>Smart Insights</h3>
                  </div>
                  <p style={{ fontSize:12, color:"var(--text-3)", marginBottom:18, marginLeft:40 }}>Personalized recommendations</p>

                  <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                    {stats.insights.map((insight, i) => (
                      <InsightTip key={i} type={insight.type} text={insight.text} idx={i} />
                    ))}
                  </div>

                  {/* Monthly Summary Table */}
                  <div style={{ marginTop:20, borderTop:"1px solid var(--border)", paddingTop:16 }}>
                    <p style={{ fontSize:12, fontWeight:700, color:"var(--text-3)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:12 }}>Monthly Summary</p>
                    <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                      {stats.months.slice(-4).reverse().map((m) => (
                        <div key={m.key} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"7px 10px", borderRadius:8, background:"var(--bg-surface)" }}>
                          <span style={{ fontSize:12, fontWeight:600, color:"var(--text-2)" }}>{m.label}</span>
                          <div style={{ display:"flex", gap:16 }}>
                            <span style={{ fontSize:12, color:"#34d399" }}>+{fmt(m.income)}</span>
                            <span style={{ fontSize:12, color:"#f87171" }}>-{fmt(m.expenses)}</span>
                            <span style={{ fontSize:12, fontWeight:700, color: m.net >= 0 ? "#34d399" : "#f87171" }}>
                              {m.net >= 0 ? "+" : ""}{fmt(m.net)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      <style>{`
        @media (max-width:1100px) {
          .main-content { margin-left: 0 !important; width: 100% !important; max-width: 100vw !important; overflow-x: hidden !important; }
          body { max-width: 100vw; overflow-x: hidden; }
          [style*="1fr 1fr 1fr 1fr"] { grid-template-columns: repeat(2,1fr) !important; }
          .grid-2-col { grid-template-columns: 1fr !important; }
        }
        @media (max-width:640px) {
          [style*="1fr 1fr 1fr 1fr"] { grid-template-columns: 1fr !important; }
          main { padding: 20px 16px 80px !important; }
          .page-title { font-size: 22px !important; text-align: center !important; }
          .header-container { display: flex; flex-direction: column; align-items: center; }
          .header-text { width: 100%; display: flex; flex-direction: column; align-items: center; text-align: center; }
          .page-subtitle { justify-content: center !important; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
