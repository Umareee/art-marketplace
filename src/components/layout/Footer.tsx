import Link from "next/link";
import { Palette, Share2, Camera, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      background: "var(--bg-secondary)",
      padding: "60px 0 32px",
    }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 48,
          marginBottom: 48,
        }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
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
                fontSize: 22, fontWeight: 700,
                color: "var(--text-primary)",
              }}>Arteva</span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>
              The premier marketplace connecting independent artists with collectors and art lovers worldwide.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              {[Share2, Camera, Globe].map((Icon, i) => (
                <button key={i} style={{
                  width: 36, height: 36, borderRadius: 8,
                  border: "1px solid var(--border)",
                  background: "transparent", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--text-secondary)", transition: "all 0.2s",
                }}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: "Marketplace",
              links: [
                { label: "Browse Art", href: "/browse" },
                { label: "Artists", href: "/artists" },
                { label: "Categories", href: "/browse" },
                { label: "Trending", href: "/browse" },
              ],
            },
            {
              title: "Sell",
              links: [
                { label: "Start Selling", href: "/signup" },
                { label: "Artist Dashboard", href: "/dashboard" },
                { label: "Pricing", href: "/" },
                { label: "Guidelines", href: "/" },
              ],
            },
            {
              title: "Company",
              links: [
                { label: "About", href: "/" },
                { label: "Blog", href: "/" },
                { label: "Careers", href: "/" },
                { label: "Contact", href: "/" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 style={{
                fontSize: 12, fontWeight: 600, letterSpacing: "0.08em",
                textTransform: "uppercase", color: "var(--text-muted)",
                marginBottom: 16, fontFamily: "Inter, sans-serif",
              }}>
                {col.title}
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    style={{
                      fontSize: 14, color: "var(--text-secondary)",
                      textDecoration: "none", transition: "color 0.2s",
                    }}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: "1px solid var(--border)",
          paddingTop: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}>
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
            © 2025 Arteva. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((t) => (
              <Link key={t} href="/" style={{
                fontSize: 13, color: "var(--text-muted)", textDecoration: "none",
              }}>
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
