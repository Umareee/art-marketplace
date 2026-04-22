"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard, Package, PlusCircle, DollarSign, TrendingUp, Eye, Heart,
  Edit2, Trash2, Check, X, ArrowRight,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { artworks } from "@/data/artworks";

const TABS = ["overview", "listings", "add-artwork", "orders"] as const;
type Tab = typeof TABS[number];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [addSuccess, setAddSuccess] = useState(false);

  // Form state
  const [form, setForm] = useState({
    title: "", price: "", medium: "", dimensions: "", description: "", tags: "",
  });

  if (!user) {
    return (
      <div style={{ paddingTop: 120, textAlign: "center", padding: "140px 24px" }}>
        <p style={{ marginBottom: 16, color: "var(--text-secondary)" }}>You must be signed in to access your dashboard.</p>
        <Link href="/login" className="btn btn-gold">Sign In <ArrowRight size={14} /></Link>
      </div>
    );
  }

  if (user.role !== "artist") {
    return (
      <div style={{ paddingTop: 120, textAlign: "center", padding: "140px 24px" }}>
        <p style={{ marginBottom: 16, color: "var(--text-secondary)" }}>The dashboard is only available for artist accounts.</p>
        <Link href="/browse" className="btn btn-gold">Browse Art <ArrowRight size={14} /></Link>
      </div>
    );
  }

  const myArtworks = artworks.filter((a) => a.artistId === user.artistId);
  const totalRevenue = myArtworks.reduce((s, a) => s + a.price, 0);
  const totalViews = myArtworks.reduce((s, a) => s + a.views, 0);
  const totalLikes = myArtworks.reduce((s, a) => s + a.likes, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAddSuccess(true);
    setForm({ title: "", price: "", medium: "", dimensions: "", description: "", tags: "" });
    setTimeout(() => setAddSuccess(false), 3000);
  };

  const TAB_ICONS: Record<Tab, React.ReactNode> = {
    overview: <LayoutDashboard size={15} />,
    listings: <Package size={15} />,
    "add-artwork": <PlusCircle size={15} />,
    orders: <DollarSign size={15} />,
  };

  const TAB_LABELS: Record<Tab, string> = {
    overview: "Overview",
    listings: "My Listings",
    "add-artwork": "Add Artwork",
    orders: "Orders",
  };

  return (
    <div style={{ paddingTop: 70, minHeight: "100vh", display: "flex" }}>
      {/* Sidebar */}
      <aside style={{
        width: 220, flexShrink: 0,
        background: "var(--bg-secondary)",
        borderRight: "1px solid var(--border)",
        padding: "32px 16px",
        position: "sticky", top: 70,
        height: "calc(100vh - 70px)",
        overflowY: "auto",
      }}>
        <div style={{ marginBottom: 32 }}>
          {user.avatar && (
            <div style={{ width: 48, height: 48, borderRadius: "50%", overflow: "hidden", border: "2px solid var(--gold)", position: "relative", marginBottom: 10 }}>
              <Image src={user.avatar} alt={user.name} fill style={{ objectFit: "cover" }} />
            </div>
          )}
          <p style={{ fontWeight: 600, fontSize: 14 }}>{user.name}</p>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Artist</p>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "9px 12px", borderRadius: 8,
                border: "none", cursor: "pointer",
                background: tab === t ? "rgba(201,168,76,0.1)" : "transparent",
                color: tab === t ? "var(--gold)" : "var(--text-secondary)",
                fontSize: 14, fontWeight: tab === t ? 600 : 400,
                textAlign: "left", width: "100%",
                borderLeft: tab === t ? "2px solid var(--gold)" : "2px solid transparent",
                transition: "all 0.2s",
              }}
            >
              {TAB_ICONS[t]} {TAB_LABELS[t]}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: "32px 36px", overflowY: "auto" }}>
        {/* ===== OVERVIEW ===== */}
        {tab === "overview" && (
          <div>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 6 }}>
              Welcome back, {user.name.split(" ")[0]} 👋
            </h1>
            <p style={{ color: "var(--text-muted)", marginBottom: 32, fontSize: 14 }}>
              Here&apos;s how your gallery is performing
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 36 }}>
              {[
                { icon: Package, label: "Total Artworks", value: myArtworks.length, color: "var(--gold)" },
                { icon: DollarSign, label: "Est. Revenue", value: `$${totalRevenue.toLocaleString()}`, color: "#22c55e" },
                { icon: Eye, label: "Total Views", value: totalViews.toLocaleString(), color: "var(--violet-light)" },
                { icon: Heart, label: "Total Likes", value: totalLikes.toLocaleString(), color: "#f472b6" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} style={{
                  padding: 20, borderRadius: 14,
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: `${color}18`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 12,
                  }}>
                    <Icon size={16} color={color} />
                  </div>
                  <p style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Playfair Display',serif", color }}>{value}</p>
                  <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{label}</p>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setTab("add-artwork")} className="btn btn-gold">
                <PlusCircle size={14} /> Add Artwork
              </button>
              <button onClick={() => setTab("listings")} className="btn btn-ghost">
                <Package size={14} /> View Listings
              </button>
            </div>
          </div>
        )}

        {/* ===== LISTINGS ===== */}
        {tab === "listings" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24 }}>My Listings</h2>
              <button onClick={() => setTab("add-artwork")} className="btn btn-gold" style={{ fontSize: 13 }}>
                <PlusCircle size={13} /> Add New
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {myArtworks.map((art) => (
                <div key={art.id} style={{
                  display: "flex", gap: 16, alignItems: "center",
                  padding: 16, borderRadius: 12,
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                }}>
                  <div style={{ width: 64, height: 64, borderRadius: 8, overflow: "hidden", flexShrink: 0, position: "relative" }}>
                    <Image src={art.image} alt={art.title} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 2 }}>{art.title}</p>
                    <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{art.medium} · {art.dimensions}</p>
                    <div style={{ display: "flex", gap: 16, marginTop: 6 }}>
                      <span style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 3 }}>
                        <Eye size={10} /> {art.views.toLocaleString()}
                      </span>
                      <span style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 3 }}>
                        <Heart size={10} /> {art.likes.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p className="gold-text" style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>
                      ${art.price.toLocaleString()}
                    </p>
                    <div style={{ display: "flex", gap: 8 }}>
                      <Link href={`/artwork/${art.id}`} style={{
                        width: 30, height: 30, borderRadius: 7,
                        border: "1px solid var(--border)", background: "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "var(--text-muted)",
                      }}>
                        <Eye size={12} />
                      </Link>
                      <button style={{
                        width: 30, height: 30, borderRadius: 7,
                        border: "1px solid var(--border)", background: "transparent",
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                        color: "var(--text-muted)",
                      }}>
                        <Edit2 size={12} />
                      </button>
                      <button style={{
                        width: 30, height: 30, borderRadius: 7,
                        border: "1px solid rgba(239,68,68,0.3)", background: "transparent",
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                        color: "var(--error)",
                      }}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== ADD ARTWORK ===== */}
        {tab === "add-artwork" && (
          <div style={{ maxWidth: 600 }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, marginBottom: 6 }}>
              Add New Artwork
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 28 }}>
              List a new piece in your gallery
            </p>

            {addSuccess && (
              <div style={{
                padding: "12px 16px", borderRadius: 10,
                background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)",
                display: "flex", alignItems: "center", gap: 8,
                color: "#4ade80", fontSize: 14, marginBottom: 20,
              }}>
                <Check size={16} /> Artwork listed successfully! (demo — not persisted)
              </div>
            )}

            <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { id: "art-title", label: "Title *", key: "title", placeholder: "e.g. Autumn Dreams", type: "text" },
                  { id: "art-price", label: "Price (USD) *", key: "price", placeholder: "e.g. 1200", type: "number" },
                  { id: "art-medium", label: "Medium *", key: "medium", placeholder: "e.g. Oil on Canvas", type: "text" },
                  { id: "art-dim", label: "Dimensions", key: "dimensions", placeholder: "e.g. 60 × 80 cm", type: "text" },
                ].map(({ id, label, key, placeholder, type }) => (
                  <div key={id}>
                    <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>{label}</label>
                    <input
                      id={id}
                      type={type}
                      className="input"
                      placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Description</label>
                <textarea
                  id="art-desc"
                  className="input"
                  rows={4}
                  placeholder="Describe your artwork, inspiration, technique…"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  style={{ resize: "vertical" }}
                />
              </div>

              <div>
                <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Tags (comma separated)</label>
                <input
                  id="art-tags"
                  className="input"
                  placeholder="abstract, oil, blue, large-format"
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                />
              </div>

              {/* Image upload placeholder */}
              <div>
                <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Artwork Image</label>
                <div style={{
                  border: "2px dashed var(--border)",
                  borderRadius: 12, padding: "32px 24px",
                  textAlign: "center", cursor: "pointer",
                  transition: "border-color 0.2s",
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: "var(--bg-card)", margin: "0 auto 12px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <PlusCircle size={22} color="var(--text-muted)" />
                  </div>
                  <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>Click to upload or drag & drop</p>
                  <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>PNG, JPG up to 20MB</p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <button id="add-artwork-submit" type="submit" className="btn btn-gold" style={{ flex: 1 }}>
                  <Check size={14} /> List Artwork
                </button>
                <button type="button" onClick={() => setForm({ title:"",price:"",medium:"",dimensions:"",description:"",tags:"" })} className="btn btn-ghost">
                  <X size={14} /> Clear
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ===== ORDERS ===== */}
        {tab === "orders" && (
          <div>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, marginBottom: 28 }}>Orders</h2>
            {/* Mock orders */}
            {[
              { id: "#ORD-001", buyer: "James Alderton", artwork: "Oceanic Reverie", amount: 2400, status: "Shipped", date: "Apr 18, 2025" },
              { id: "#ORD-002", buyer: "Maria Santos", artwork: "Bauhaus No. 7", amount: 780, status: "Delivered", date: "Apr 12, 2025" },
              { id: "#ORD-003", buyer: "Tom Eriksen", artwork: "Oceanic Reverie", amount: 2400, status: "Processing", date: "Apr 20, 2025" },
            ].map((order) => (
              <div key={order.id} style={{
                display: "flex", alignItems: "center", gap: 16,
                padding: 16, borderRadius: 12,
                background: "var(--bg-card)", border: "1px solid var(--border)",
                marginBottom: 12,
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{order.id}</span>
                    <span className={`badge ${order.status === "Delivered" ? "badge-green" : order.status === "Shipped" ? "badge-violet" : "badge-gold"}`}>
                      {order.status}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text-muted)" }}>{order.artwork} · {order.buyer}</p>
                  <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{order.date}</p>
                </div>
                <div className="gold-text" style={{ fontWeight: 700, fontSize: 18 }}>
                  ${order.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
