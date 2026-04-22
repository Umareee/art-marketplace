"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Palette, Eye, EyeOff, ArrowRight, Check } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import type { UserRole } from "@/store/authStore";

const PERKS: Record<UserRole, string[]> = {
  buyer: ["Discover 12,000+ original artworks", "Save favourites & follow artists", "Insured worldwide shipping", "30-day return guarantee"],
  artist: ["Free to list, keep 85% of sales", "Artist dashboard & analytics", "Certificate of authenticity support", "Global collector audience"],
};

export default function SignupPage() {
  const router = useRouter();
  const { signup, isLoading } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("buyer");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) { setError("Please fill in all fields."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    await signup(name, email, password, role);
    router.push(role === "artist" ? "/dashboard" : "/browse");
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "grid", gridTemplateColumns: "1fr 1fr",
      background: "radial-gradient(ellipse 80% 60% at 80% 20%, rgba(201,168,76,0.1), transparent 60%)",
    }} className="signup-layout">
      {/* Left panel */}
      <div style={{
        display: "flex", flexDirection: "column",
        justifyContent: "center",
        padding: "60px 48px",
        borderRight: "1px solid var(--border)",
        background: "rgba(21,21,30,0.5)",
      }} className="signup-left">
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", marginBottom: 48 }}>
          <div style={{
            width: 40, height: 40,
            background: "linear-gradient(135deg, #c9a84c, #7c3aed)",
            borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Palette size={20} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: "var(--text-primary)" }}>
            Arteva
          </span>
        </Link>

        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, lineHeight: 1.2, marginBottom: 16 }}>
          Join the world&apos;s most{" "}
          <span className="gold-text">vibrant art community</span>
        </h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: 36, lineHeight: 1.7, fontSize: 15 }}>
          {role === "buyer"
            ? "As a collector, discover one-of-a-kind artworks and build the collection of your dreams."
            : "As an artist, reach a global audience and turn your passion into a thriving business."}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {PERKS[role].map((perk) => (
            <div key={perk} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%",
                background: "rgba(201,168,76,0.15)",
                border: "1px solid rgba(201,168,76,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <Check size={11} color="var(--gold)" />
              </div>
              <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{perk}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "60px 48px",
      }}>
        <div style={{ width: "100%", maxWidth: 400 }}>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 6 }}>
            Create account
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 28 }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "var(--gold)", textDecoration: "none" }}>Sign in</Link>
          </p>

          {/* Role selector */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0,
            borderRadius: 10, overflow: "hidden", border: "1px solid var(--border)", marginBottom: 24,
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
                  transition: "all 0.2s", textTransform: "capitalize",
                }}
              >
                {r === "artist" ? "🎨 I'm an Artist" : "🖼 I'm a Buyer"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { id: "signup-name", label: "Full name", type: "text", value: name, setter: setName, placeholder: "Jane Doe" },
              { id: "signup-email", label: "Email address", type: "email", value: email, setter: setEmail, placeholder: "you@example.com" },
            ].map(({ id, label, type, value, setter, placeholder }) => (
              <div key={id}>
                <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>{label}</label>
                <input
                  id={id}
                  type={type}
                  className="input"
                  placeholder={placeholder}
                  value={value}
                  onChange={(e) => setter(e.target.value)}
                />
              </div>
            ))}

            <div>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  id="signup-password"
                  type={showPw ? "text" : "password"}
                  className="input"
                  placeholder="Min. 6 characters"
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
              id="signup-submit"
              type="submit"
              className="btn btn-gold"
              disabled={isLoading}
              style={{ fontSize: 15, padding: "12px 24px", width: "100%", marginTop: 4, opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? "Creating account…" : <>Create Account <ArrowRight size={15} /></>}
            </button>

            <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
              By joining, you agree to our{" "}
              <Link href="/" style={{ color: "var(--text-secondary)" }}>Terms</Link> and{" "}
              <Link href="/" style={{ color: "var(--text-secondary)" }}>Privacy Policy</Link>.
            </p>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .signup-layout { grid-template-columns: 1fr !important; }
          .signup-left { display: none !important; }
        }
      `}</style>
    </div>
  );
}
