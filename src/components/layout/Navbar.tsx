"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Search, Menu, X, Palette, LogOut, User, LayoutDashboard } from "lucide-react";
import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { count, toggleCart } = useCartStore();
  const { user, logout } = useAuthStore();

  const cartCount = count();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { href: "/browse", label: "Browse" },
    { href: "/artists", label: "Artists" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(10, 10, 15, 0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", height: 70, gap: 32 }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{
            width: 36, height: 36,
            background: "linear-gradient(135deg, #c9a84c, #7c3aed)",
            borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Palette size={20} color="#fff" />
          </div>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 22,
            fontWeight: 700,
            color: "var(--text-primary)",
            letterSpacing: "-0.02em",
          }}>
            Arteva
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, flex: 1 }} className="hidden-mobile">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                padding: "6px 14px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                color: pathname === l.href ? "var(--gold)" : "var(--text-secondary)",
                background: pathname === l.href ? "rgba(201,168,76,0.08)" : "transparent",
                transition: "all 0.2s",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
          <Link href="/browse" style={{
            width: 38, height: 38,
            display: "flex", alignItems: "center", justifyContent: "center",
            borderRadius: 10, border: "1px solid var(--border)",
            color: "var(--text-secondary)", textDecoration: "none",
            transition: "all 0.2s",
          }}>
            <Search size={16} />
          </Link>

          <button
            id="cart-button"
            onClick={toggleCart}
            style={{
              position: "relative",
              width: 38, height: 38,
              display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: 10, border: "1px solid var(--border)",
              background: "transparent", color: "var(--text-secondary)", cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            <ShoppingBag size={16} />
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: -6, right: -6,
                background: "var(--gold)", color: "#0a0a0f",
                borderRadius: "999px", width: 18, height: 18,
                fontSize: 10, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "6px 12px", borderRadius: 10,
                  border: "1px solid var(--border-hover)",
                  background: "rgba(201,168,76,0.06)", cursor: "pointer",
                }}
              >
                <div style={{
                  width: 26, height: 26, borderRadius: "50%",
                  background: "linear-gradient(135deg, #c9a84c, #7c3aed)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700, color: "#fff",
                  overflow: "hidden",
                }}>
                  {user.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.avatar} alt={user.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    user.name[0].toUpperCase()
                  )}
                </div>
                <span style={{ fontSize: 13, color: "var(--gold)", fontWeight: 500 }}>
                  {user.name.split(" ")[0]}
                </span>
              </button>
              {userMenuOpen && (
                <div style={{
                  position: "absolute", right: 0, top: "calc(100% + 8px)",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderRadius: 12, padding: 8, minWidth: 180,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                  zIndex: 200,
                }}>
                  {user.role === "artist" && (
                    <Link href="/dashboard" onClick={() => setUserMenuOpen(false)} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "8px 12px", borderRadius: 8, textDecoration: "none",
                      color: "var(--text-primary)", fontSize: 13,
                    }}>
                      <LayoutDashboard size={14} /> Dashboard
                    </Link>
                  )}
                  <Link href="/profile" onClick={() => setUserMenuOpen(false)} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "8px 12px", borderRadius: 8, textDecoration: "none",
                    color: "var(--text-primary)", fontSize: 13,
                  }}>
                    <User size={14} /> Profile
                  </Link>
                  <div style={{ height: 1, background: "var(--border)", margin: "4px 0" }} />
                  <button
                    onClick={() => { logout(); setUserMenuOpen(false); }}
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "8px 12px", borderRadius: 8, width: "100%",
                      background: "transparent", border: "none", cursor: "pointer",
                      color: "var(--error)", fontSize: 13,
                    }}
                  >
                    <LogOut size={14} /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <Link href="/login" className="btn btn-ghost" style={{ padding: "7px 16px", fontSize: 13 }}>
                Sign in
              </Link>
              <Link href="/signup" className="btn btn-gold" style={{ padding: "7px 16px", fontSize: 13 }}>
                Join
              </Link>
            </div>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              width: 38, height: 38,
              display: "none", alignItems: "center", justifyContent: "center",
              borderRadius: 10, border: "1px solid var(--border)",
              background: "transparent", color: "var(--text-primary)", cursor: "pointer",
            }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: "rgba(10,10,15,0.98)", borderTop: "1px solid var(--border)",
          padding: "16px 24px 24px",
        }}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: "block", padding: "12px 0",
                borderBottom: "1px solid var(--border)",
                color: "var(--text-primary)", textDecoration: "none",
                fontSize: 16,
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
