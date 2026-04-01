"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bell, Search, ChevronDown, User, Settings, LogOut, Shield, Eye, Sun, Moon, Sparkles, Wallet } from "lucide-react";
import { setRole, selectRole } from "@/store/roleSlice";
import { toggleTheme, selectTheme } from "@/store/themeSlice";
import { userProfile } from "@/data/mockData";

export default function Navbar() {
  const dispatch    = useDispatch();
  const currentRole = useSelector(selectRole);
  const theme       = useSelector(selectTheme);
  const isDark      = theme === "dark";

  const [profileOpen, setProfileOpen] = useState(false);
  const [roleOpen,    setRoleOpen]    = useState(false);
  const [roleSwitching, setRoleSwitching] = useState(false);
  const profileRef = useRef(null);
  const roleRef    = useRef(null);
  const prevRoleRef = useRef(currentRole);

  useEffect(() => {
    const close = (e) => {
      if (!profileRef.current?.contains(e.target)) setProfileOpen(false);
      if (!roleRef.current?.contains(e.target))    setRoleOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  // Detect role change → trigger animation
  useEffect(() => {
    if (prevRoleRef.current !== currentRole) {
      setRoleSwitching(true);
      const t = setTimeout(() => setRoleSwitching(false), 500);
      prevRoleRef.current = currentRole;
      return () => clearTimeout(t);
    }
  }, [currentRole]);

  function handleRoleSwitch(id) {
    if (id === currentRole) { setRoleOpen(false); return; }
    dispatch(setRole(id));
    setRoleOpen(false);
  }

  const ROLES = [
    { id:"admin",  label:"Admin",  Icon:Shield, color:"#3b82f6", desc:"Can add & edit transactions" },
    { id:"viewer", label:"Viewer", Icon:Eye,    color:"#8b5cf6", desc:"View only access"            },
  ];
  const activeRole = ROLES.find(r => r.id === currentRole) ?? ROLES[0];

  const dropStyle = {
    position:"absolute", top:"calc(100% + 8px)", right:0,
    background:"var(--bg-card)", border:"1px solid var(--border)",
    borderRadius:14, boxShadow:"0 20px 50px rgba(0,0,0,0.4)",
    overflow:"hidden", zIndex:100,
  };

  const iconBtn = useCallback((onClick, children) => (
    <button onClick={onClick} style={{
      position:"relative", padding:9, background:"transparent",
      border:"none", color:"var(--text-3)", cursor:"pointer", borderRadius:10,
      display:"flex", alignItems:"center", justifyContent:"center",
      transition:"background .15s, color .15s",
    }}
      onMouseEnter={e => { e.currentTarget.style.background = "var(--bg-elevated)"; e.currentTarget.style.color = "var(--text-1)"; }}
      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-3)"; }}
    >{children}</button>
  ), []);

  return (
    <header className="navbar-header" style={{
      position:"sticky", top:0, zIndex:30, height:68,
      background:"var(--navbar-bg)", backdropFilter:"blur(18px)",
      WebkitBackdropFilter:"blur(18px)",
      borderBottom:"1px solid var(--border)",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"0 28px", gap:16,
    }}>

      {/* Mobile Logo */}
      <div className="navbar-mobile-logo" style={{ display:"none", alignItems:"center", gap:8, overflow:"hidden" }}>
        <div style={{ width:32, height:32, borderRadius:8, flexShrink:0, background:"linear-gradient(135deg,#3b82f6,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 10px rgba(59,130,246,0.3)" }}>
          <Wallet style={{width:16,height:16,color:"#fff"}}/>
        </div>
      </div>

      {/* Search */}
      <div className="navbar-search" style={{ position:"relative", flex:"1 1 auto", maxWidth:320, display:"flex", alignItems:"center" }}>
        <Search style={{ position:"absolute", left:11, width:14, height:14, color:"var(--text-3)" }} />
        <input type="text" placeholder="Search transactions…"
          style={{
            width:"100%", paddingLeft:34, paddingRight:12, paddingTop:9, paddingBottom:9,
            background:"var(--bg-card)", border:"1px solid var(--border)",
            borderRadius:10, fontSize:13, color:"var(--text-1)", outline:"none",
            transition:"border-color .15s",
          }}
          onFocus={e => e.target.style.borderColor = "#3b82f6"}
          onBlur={e  => e.target.style.borderColor = "var(--border)"}
        />
      </div>

      {/* Right group */}
      <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0, marginLeft:"auto" }}>

        {/* Role Switcher */}
        <div ref={roleRef} style={{ position:"relative" }}>
          <button
            onClick={() => setRoleOpen(o => !o)}
            className={`role-btn ${roleSwitching ? "role-switching" : ""}`}
            style={{
              display:"flex", alignItems:"center", gap:7, padding:"7px 12px",
              background: roleSwitching ? `${activeRole.color}12` : "var(--bg-card)",
              border:`1px solid ${roleSwitching ? activeRole.color : "var(--border)"}`,
              borderRadius:10, color:"var(--text-2)", fontSize:13, fontWeight:600,
              cursor:"pointer",
              transition:"background .3s, border-color .3s, color .3s",
              perspective:"400px",
            }}
            onMouseEnter={e => { if(!roleSwitching) e.currentTarget.style.borderColor = "var(--border-hover)"; }}
            onMouseLeave={e => { if(!roleSwitching) e.currentTarget.style.borderColor = roleSwitching ? activeRole.color : "var(--border)"; }}
          >
            <span className="role-icon-wrapper" style={{ display:"inline-flex", transition:"transform .35s cubic-bezier(.34,1.56,.64,1)",
              transform: roleSwitching ? "rotate(360deg) scale(1.2)" : "none" }}>
              <activeRole.Icon style={{ width:13, height:13, color:activeRole.color }} />
            </span>
            <span className="role-label-text" style={{ transition:"opacity .2s", opacity: roleSwitching ? 0.5 : 1 }}>
              {activeRole.label}
            </span>
            {roleSwitching && (
              <Sparkles style={{ width:11, height:11, color:activeRole.color, opacity:.8 }} />
            )}
            <ChevronDown style={{ width:12, height:12, color:"var(--text-3)",
              transform:roleOpen?"rotate(180deg)":"none", transition:"transform .25s" }} />
          </button>

          {roleOpen && (
            <div className="mobile-dropdown" style={{
              ...dropStyle, minWidth:220,
              animation:"dropIn .2s cubic-bezier(.4,0,.2,1) both",
            }}>
              <div style={{ padding:"10px 14px 8px", borderBottom:"1px solid var(--border)" }}>
                <p style={{ fontSize:10, fontWeight:700, color:"var(--text-3)", letterSpacing:".1em", textTransform:"uppercase" }}>Switch Role</p>
              </div>
              {ROLES.map(role => {
                const isActive = currentRole === role.id;
                return (
                  <button key={role.id}
                    onClick={() => handleRoleSwitch(role.id)}
                    style={{
                      width:"100%", display:"flex", alignItems:"center", gap:12,
                      padding:"12px 14px", border:"none", textAlign:"left", cursor:"pointer",
                      background: isActive ? `${role.color}12` : "transparent",
                      borderLeft: isActive ? `3px solid ${role.color}` : "3px solid transparent",
                      transition:"background .15s, border-color .15s",
                    }}
                    onMouseEnter={e => { if(!isActive) e.currentTarget.style.background = "var(--bg-surface)"; }}
                    onMouseLeave={e => { if(!isActive) e.currentTarget.style.background = "transparent"; }}
                  >
                    <div style={{
                      width:36, height:36, borderRadius:9, flexShrink:0,
                      background:`${role.color}18`,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      boxShadow: isActive ? `0 0 0 2px ${role.color}40` : "none",
                      transition:"box-shadow .2s",
                    }}>
                      <role.Icon style={{ width:15, height:15, color:role.color }} />
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:13, fontWeight:700, color:isActive?role.color:"var(--text-1)", transition:"color .2s" }}>{role.label}</p>
                      <p style={{ fontSize:11, color:"var(--text-3)", marginTop:2 }}>{role.desc}</p>
                    </div>
                    <span style={{
                      width:20, height:20, borderRadius:"50%", flexShrink:0,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      background: isActive ? `${role.color}20` : "transparent",
                      transition:"all .2s",
                    }}>
                      {isActive && <span style={{ width:7, height:7, borderRadius:"50%", background:role.color }} />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <style>{`
          @keyframes dropIn {
            from { opacity:0; transform:translateY(-8px) scale(.97); }
            to   { opacity:1; transform:translateY(0)   scale(1);    }
          }
          @media (max-width: 900px) {
            .navbar-header { padding: 0 16px !important; gap: 8px !important; }
            .navbar-search { display: none !important; }
            .navbar-mobile-logo { display: flex !important; }
            .role-label-text { display: none !important; }
            .role-btn { padding: 7px 8px !important; }
            .profile-text-block { display: none !important; }
            .profile-chevron { display: none !important; }
            .mobile-dropdown {
              position: fixed !important;
              top: 76px !important;
              left: 16px !important;
              right: 16px !important;
              width: calc(100vw - 32px) !important;
              min-width: 0 !important;
              box-shadow: 0 40px 100px rgba(0,0,0,0.8) !important;
            }
          }
        `}</style>

        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          style={{
            position:"relative", padding:"8px", background:"var(--bg-card)",
            border:"1px solid var(--border)", borderRadius:10,
            color:"var(--text-2)", cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center",
            transition:"all .2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-hover)"; e.currentTarget.style.color = "var(--text-1)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
        >
          {isDark
            ? <Sun  style={{ width:16, height:16 }} />
            : <Moon style={{ width:16, height:16 }} />
          }
        </button>

        {/* Notifications */}
        {iconBtn(null,
          <>
            <Bell style={{ width:18, height:18 }} />
            <span className="pulse-dot" style={{ position:"absolute", top:8, right:8, width:7, height:7, borderRadius:"50%", background:"#ef4444" }} />
          </>
        )}

        {/* Profile */}
        <div ref={profileRef} style={{ position:"relative" }}>
          <button onClick={() => setProfileOpen(o => !o)} style={{
            display:"flex", alignItems:"center", gap:10,
            padding:"4px 8px 4px 4px", background:"transparent",
            border:"none", borderRadius:12, cursor:"pointer", transition:"background .15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--bg-card)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <div style={{
              width:36, height:36, borderRadius:10, flexShrink:0,
              background:"linear-gradient(135deg,#3b82f6,#8b5cf6)",
              display:"flex", alignItems:"center", justifyContent:"center",
              color:"#fff", fontSize:13, fontWeight:700,
              boxShadow:"0 4px 12px rgba(59,130,246,0.3)",
            }}>{userProfile.avatar}</div>
            <div className="profile-text-block" style={{ textAlign:"left" }}>
              <p style={{ fontSize:13, fontWeight:600, color:"var(--text-1)", lineHeight:1.2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:"160px" }}>{userProfile.name}</p>
              <p style={{ fontSize:11, color:"var(--text-3)", marginTop:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:"160px" }}>{userProfile.email}</p>
            </div>
            <ChevronDown className="profile-chevron" style={{ width:12, height:12, color:"var(--text-3)", transform:profileOpen?"rotate(180deg)":"none", transition:"transform .2s" }} />
          </button>

          {profileOpen && (
            <div className="mobile-dropdown" style={{ ...dropStyle, minWidth:220 }}>
              <div style={{ padding:"12px 16px", borderBottom:"1px solid var(--border)" }}>
                <p style={{ fontSize:13, fontWeight:700, color:"var(--text-1)" }}>{userProfile.name}</p>
                <p style={{ fontSize:11, color:"var(--text-3)", marginTop:2 }}>{userProfile.email}</p>
                <span style={{
                  display:"inline-flex", alignItems:"center", gap:4, marginTop:6,
                  fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:".08em",
                  background: currentRole==="admin"?"rgba(59,130,246,0.1)":"rgba(139,92,246,0.1)",
                  color: currentRole==="admin"?"#60a5fa":"#a78bfa",
                  padding:"3px 8px", borderRadius:6,
                }}>
                  {currentRole==="admin" ? <Shield style={{width:9,height:9}}/> : <Eye style={{width:9,height:9}}/>}
                  {currentRole}
                </span>
              </div>
              {[{Icon:User,label:"Profile"},{Icon:Settings,label:"Settings"}].map(({Icon,label}) => (
                <button key={label} style={{
                  width:"100%", display:"flex", alignItems:"center", gap:10,
                  padding:"10px 16px", border:"none", background:"transparent",
                  color:"var(--text-2)", fontSize:13, cursor:"pointer", textAlign:"left",
                  transition:"background .12s, color .12s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--bg-surface)"; e.currentTarget.style.color = "var(--text-1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-2)"; }}
                >
                  <Icon style={{width:15,height:15}}/>{label}
                </button>
              ))}
              <div style={{ borderTop:"1px solid var(--border)", paddingTop:4 }}>
                <button style={{
                  width:"100%", display:"flex", alignItems:"center", gap:10,
                  padding:"10px 16px", border:"none", background:"transparent",
                  color:"#f87171", fontSize:13, cursor:"pointer", textAlign:"left",
                  transition:"background .12s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.06)"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <LogOut style={{width:15,height:15}}/>Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
