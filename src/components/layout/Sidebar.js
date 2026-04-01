"use client";

import { useState, memo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ArrowLeftRight, TrendingUp, ChevronLeft, ChevronRight, Wallet } from "lucide-react";

const NAV = [
  { label:"Dashboard",    Icon:LayoutDashboard, href:"/"             },
  { label:"Transactions", Icon:ArrowLeftRight,  href:"/transactions" },
  { label:"Insights",     Icon:TrendingUp,      href:"/insights"     },
];

const Sidebar = memo(function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const W = collapsed ? 72 : 260;

  return (
    <>
      <aside style={{
        position:"fixed", top:0, left:0, height:"100vh", width:W, zIndex:50,
        display:"flex", flexDirection:"column",
        background:"var(--sidebar-bg)",
        backdropFilter:"blur(20px)", WebkitBackdropFilter:"blur(20px)",
        borderRight:"1px solid var(--border)",
        transition:"width .28s cubic-bezier(.4,0,.2,1), background .35s",
        overflow:"hidden",
      }}
        className="hidden-mobile"
      >
        {/* Logo */}
        <div style={{ height:68, display:"flex", alignItems:"center", padding:collapsed?"0 0 0 16px":"0 20px", borderBottom:"1px solid var(--border)", gap:12, overflow:"hidden" }}>
          <div style={{ width:38, height:38, borderRadius:10, flexShrink:0, background:"linear-gradient(135deg,#3b82f6,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 14px rgba(59,130,246,0.35)" }}>
            <Wallet style={{width:18,height:18,color:"#fff"}}/>
          </div>
          {!collapsed && (
            <div>
              <p style={{ fontSize:17, fontWeight:800, color:"var(--text-1)", letterSpacing:"-0.3px", lineHeight:1 }}>
                Fin<span style={{color:"#60a5fa"}}>Flow</span>
              </p>
              <p style={{ fontSize:10, color:"var(--text-4)", letterSpacing:".12em", textTransform:"uppercase", marginTop:2 }}>Dashboard</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:"20px 10px", display:"flex", flexDirection:"column", gap:4 }}>
          {!collapsed && (
            <p style={{ fontSize:10, textTransform:"uppercase", letterSpacing:".12em", color:"var(--text-4)", fontWeight:600, paddingLeft:10, marginBottom:8 }}>Menu</p>
          )}
          {NAV.map(({ label, Icon, href }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} style={{
                display:"flex", alignItems:"center", gap:10,
                padding: collapsed ? "11px 0" : "11px 12px",
                justifyContent: collapsed ? "center" : "flex-start",
                borderRadius:12, textDecoration:"none", position:"relative",
                background: active ? "rgba(59,130,246,0.1)" : "transparent",
                color:      active ? "#60a5fa" : "var(--text-3)",
                fontWeight: active ? 600 : 500,
                fontSize:14, transition:"background .15s, color .15s",
              }}
                onMouseEnter={e => { if(!active){ e.currentTarget.style.background="var(--bg-elevated)"; e.currentTarget.style.color="var(--text-1)"; }}}
                onMouseLeave={e => { if(!active){ e.currentTarget.style.background="transparent"; e.currentTarget.style.color="var(--text-3)"; }}}
              >
                {active && <span style={{ position:"absolute", left:0, top:"50%", transform:"translateY(-50%)", width:3, height:26, borderRadius:"0 3px 3px 0", background:"linear-gradient(to bottom,#3b82f6,#8b5cf6)" }} />}
                <Icon style={{width:18,height:18,flexShrink:0}}/>
                {!collapsed && <span>{label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <button onClick={() => setCollapsed(c => !c)} style={{
          display:"flex", alignItems:"center", justifyContent:collapsed?"center":"flex-start",
          gap:8, padding:"12px 14px", margin:"0 10px 12px",
          borderRadius:12, border:"none", background:"transparent",
          color:"var(--text-4)", fontSize:13, cursor:"pointer",
          transition:"background .15s, color .15s",
        }}
          onMouseEnter={e=>{ e.currentTarget.style.background="var(--bg-elevated)"; e.currentTarget.style.color="var(--text-2)"; }}
          onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.color="var(--text-4)"; }}
        >
          {collapsed
            ? <ChevronRight style={{width:16,height:16}}/>
            : <><ChevronLeft style={{width:15,height:15}}/><span>Collapse</span></>
          }
        </button>
      </aside>

      {/* Mobile bottom nav */}
      <nav style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:9999, display:"none", background:"var(--sidebar-bg)", backdropFilter:"blur(16px)", WebkitBackdropFilter:"blur(16px)", borderTop:"1px solid var(--border)", padding:"8px 12px calc(8px + env(safe-area-inset-bottom)) 12px", justifyContent:"space-around", alignItems:"center" }}
        className="show-mobile-nav">
        {NAV.map(({ label, Icon, href }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} style={{
              display:"flex", flexDirection:"column", alignItems:"center", gap:3,
              padding:"6px 16px", borderRadius:10, textDecoration:"none",
              color: active ? "#60a5fa" : "var(--text-3)",
              background: active ? "rgba(59,130,246,0.1)" : "transparent",
            }}>
              <Icon style={{width:18,height:18}}/><span style={{fontSize:10,fontWeight:500}}>{label}</span>
            </Link>
          );
        })}
      </nav>

      <style>{`
        @media (max-width: 1023px) {
          .hidden-mobile { display: none !important; }
          .show-mobile-nav { display: flex !important; }
          body { padding-bottom: 70px !important; }
        }
      `}</style>
    </>
  );
});

export default Sidebar;
