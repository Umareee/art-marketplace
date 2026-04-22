"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Palette, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import type { UserRole } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("buyer");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    await login(email, password, role);
    router.push(role === "artist" ? "/dashboard" : "/browse");
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "32px 24px",
      background: "radial-gradient(ellipse 80% 60% at 30% 30%, rgba(124,58,237,0.12), transparent 60%), radial-gradient(ellipse 60% 80% at 70% 70%, rgba(201,168,76,0.1), transparent 60%)",
    }}>
      <div style={{ width: "100%", maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            width: 52, height: 52,
            background: "linear-gradient(135deg, #c9a84c, #7c3aed)",
            borderRadius: 14, margin: "0 auto 16px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Palette size={26} color="#fff" />
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 6 }}>
            Welcome back
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Sign in to your Arteva account</p>
        </div>

        {/* Demo hint */}
        <div style={{
          padding: "12px 16px", borderRadius: 10,
          background: "rgba(201,168,76,0.07)",
          border: "1px solid rgba(201,168,76,0.2)",
          marginBottom: 24, fontSize: 13, color: "var(--text-secondary)",
          lineHeight: 1.6,
        }}>
          <strong style={{ color: "var(--gold)" }}>Demo credentials:</strong><br />
          Buyer: <code>buyer@arteva.com</code> · Artist: <code>artist@arteva.com</code><br />
          Any password works.
        </div>

        <div className="glass" style={{ borderRadius: 18, padding: 32 }}>
          {/* Role tabs */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: 0, borderRadius: 10, overflow: "hidden",
            border: "1px solid var(--border)", marginBottom: 24,
          }}>
            {(["buyer", "artist"] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  padding: "10px 0", border: "none", cursor: "pointer",
                  fontFamily: "Inter,sans-serif", fontSize: 14, fontWeight: 500,
                  background: role === r ? "rgba(201,168,76,0.12)" : "transparent",
                  color: role === r ? "var(--gold)" : "var(--text-muted)",
                  borderBottom: role === r ? "2px solid var(--gold)" : "2px solid transparent",
                  transition: "all 0.2s",
                  textTransform: "capitalize",
                }}
              >
                {r === "artist" ? "🎨 Artist" : "🖼 Buyer"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <input
                  id="login-password"
                  type={showPw ? "text" : "password"}
                  className="input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: 44 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  style={{
                    position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                    background: "transparent", border: "none", cursor: "pointer",
                    color: "var(--text-muted)", display: "flex",
                  }}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <p style={{ fontSize: 13, color: "var(--error)", background: "rgba(239,68,68,0.08)", padding: "8px 12px", borderRadius: 8 }}>
                {error}
              </p>
            )}

            <button
              id="login-submit"
              type="submit"
              className="btn btn-gold"
              disabled={isLoading}
              style={{ fontSize: 15, padding: "12px 24px", width: "100%", marginTop: 4, opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? "Signing in…" : <>Sign In <ArrowRight size={15} /></>}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "var(--text-muted)" }}>
          Don&apos;t have an account?{" "}
          <Link href="/signup" style={{ color: "var(--gold)", textDecoration: "none", fontWeight: 500 }}>
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
