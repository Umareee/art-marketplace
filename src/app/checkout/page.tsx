"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft, Check, Shield, Lock } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

type Step = "cart" | "checkout" | "confirmation";

export default function CheckoutPage() {
  const { items, total, removeItem, clearCart } = useCartStore();
  const router = useRouter();
  const [step, setStep] = useState<Step>("cart");
  const [loading, setLoading] = useState(false);
  const [orderId] = useState(`ORD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);

  const cartTotal = total();

  const [form, setForm] = useState({
    name: "", email: "", address: "", city: "", country: "", zip: "",
    card: "", expiry: "", cvv: "",
  });

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    clearCart();
    setLoading(false);
    setStep("confirmation");
  };

  if (step === "confirmation") {
    return (
      <div style={{ paddingTop: 90, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", maxWidth: 480, padding: "0 24px" }}>
          <div style={{
            width: 80, height: 80, borderRadius: "50%",
            background: "rgba(34,197,94,0.12)",
            border: "2px solid rgba(34,197,94,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 24px",
          }}>
            <Check size={36} color="#4ade80" />
          </div>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, marginBottom: 12 }}>
            Order Confirmed!
          </h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: 8 }}>
            Thank you for your purchase. Your art is on its way.
          </p>
          <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 32 }}>
            Order ID: <strong style={{ color: "var(--gold)" }}>{orderId}</strong>
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Link href="/browse" className="btn btn-gold">
              Continue Browsing <ArrowRight size={14} />
            </Link>
            <Link href="/" className="btn btn-ghost">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0 && step === "cart") {
    return (
      <div style={{ paddingTop: 90, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <ShoppingBag size={48} color="var(--text-muted)" style={{ margin: "0 auto 16px", display: "block" }} />
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, marginBottom: 8 }}>Your cart is empty</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 24 }}>Add some art to get started</p>
          <Link href="/browse" className="btn btn-gold">Browse Art</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh" }}>
      <div className="container" style={{ paddingTop: 40, paddingBottom: 80 }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32, fontSize: 14 }}>
          {(["cart", "checkout"] as Step[]).map((s, i) => (
            <span key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {i > 0 && <span style={{ color: "var(--border)" }}>→</span>}
              <span style={{
                color: step === s ? "var(--gold)" : "var(--text-muted)",
                fontWeight: step === s ? 600 : 400,
                textTransform: "capitalize",
              }}>
                {s}
              </span>
            </span>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 40, alignItems: "start" }} className="checkout-grid">
          {/* Left */}
          <div>
            {step === "cart" && (
              <div>
                <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 24 }}>
                  Shopping Cart
                  <span style={{ fontSize: 16, fontFamily: "Inter,sans-serif", fontWeight: 400, color: "var(--text-muted)", marginLeft: 10 }}>
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </span>
                </h1>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {items.map(({ artwork, quantity }) => (
                    <div key={artwork.id} style={{
                      display: "flex", gap: 20, padding: 20,
                      borderRadius: 14, background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                    }}>
                      <div style={{ width: 90, height: 90, borderRadius: 10, overflow: "hidden", flexShrink: 0, position: "relative" }}>
                        <Image src={artwork.image} alt={artwork.title} fill style={{ objectFit: "cover" }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 600, fontSize: 16, marginBottom: 4, fontFamily: "'Playfair Display',serif" }}>
                          {artwork.title}
                        </p>
                        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 2 }}>{artwork.artistName}</p>
                        <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{artwork.medium} · {artwork.dimensions}</p>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between" }}>
                        <p className="gold-text" style={{ fontWeight: 700, fontSize: 20 }}>
                          ${(artwork.price * quantity).toLocaleString()}
                        </p>
                        <button onClick={() => removeItem(artwork.id)} style={{
                          background: "transparent", border: "none", cursor: "pointer",
                          color: "var(--error)", display: "flex", alignItems: "center", gap: 4,
                          fontSize: 12,
                        }}>
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
                  <Link href="/browse" className="btn btn-ghost" style={{ fontSize: 14 }}>
                    <ArrowLeft size={13} /> Continue Shopping
                  </Link>
                  <button onClick={() => setStep("checkout")} className="btn btn-gold" style={{ flex: 1 }}>
                    Proceed to Checkout <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {step === "checkout" && (
              <div>
                <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 24 }}>
                  Checkout
                </h1>
                <form onSubmit={handleOrder} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  {/* Shipping */}
                  <div style={{ padding: 24, borderRadius: 14, background: "var(--bg-card)", border: "1px solid var(--border)" }}>
                    <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 18, fontFamily: "Inter,sans-serif" }}>
                      Shipping Information
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      {[
                        { id:"checkout-name", label: "Full Name", key: "name", placeholder: "Jane Doe", span: 2 },
                        { id:"checkout-email", label: "Email", key: "email", placeholder: "jane@example.com", span: 2 },
                        { id:"checkout-address", label: "Street Address", key: "address", placeholder: "123 Gallery Lane", span: 2 },
                        { id:"checkout-city", label: "City", key: "city", placeholder: "London" },
                        { id:"checkout-zip", label: "Postal Code", key: "zip", placeholder: "EC1A 1BB" },
                        { id:"checkout-country", label: "Country", key: "country", placeholder: "United Kingdom", span: 2 },
                      ].map(({ id, label, key, placeholder, span }) => (
                        <div key={id} style={{ gridColumn: span === 2 ? "1 / -1" : undefined }}>
                          <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 5 }}>{label}</label>
                          <input
                            id={id}
                            required
                            className="input"
                            placeholder={placeholder}
                            value={form[key as keyof typeof form]}
                            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment */}
                  <div style={{ padding: 24, borderRadius: 14, background: "var(--bg-card)", border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
                      <h2 style={{ fontSize: 16, fontWeight: 600, fontFamily: "Inter,sans-serif" }}>
                        Payment Details
                      </h2>
                      <span className="badge badge-gold"><Lock size={9} /> Secure</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      <div style={{ gridColumn: "1 / -1" }}>
                        <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 5 }}>Card Number</label>
                        <input
                          id="checkout-card"
                          className="input"
                          placeholder="4242 4242 4242 4242"
                          value={form.card}
                          onChange={(e) => setForm({ ...form, card: e.target.value })}
                          maxLength={19}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 5 }}>Expiry</label>
                        <input id="checkout-expiry" className="input" placeholder="MM/YY" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 5 }}>CVV</label>
                        <input id="checkout-cvv" className="input" placeholder="•••" value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value })} type="password" maxLength={4} />
                      </div>
                    </div>
                    <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 12, display: "flex", alignItems: "center", gap: 5 }}>
                      <Shield size={11} /> This is a demo. No real payment is processed.
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: 12 }}>
                    <button type="button" onClick={() => setStep("cart")} className="btn btn-ghost">
                      <ArrowLeft size={13} /> Back
                    </button>
                    <button
                      id="place-order-btn"
                      type="submit"
                      className="btn btn-gold"
                      style={{ flex: 1, opacity: loading ? 0.7 : 1 }}
                      disabled={loading}
                    >
                      {loading ? "Processing…" : <>Place Order — ${cartTotal.toLocaleString()} <ArrowRight size={14} /></>}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div style={{
            position: "sticky", top: 90,
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 16, padding: 24,
          }}>
            <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 20, fontFamily: "'Playfair Display',serif" }}>
              Order Summary
            </h2>
            {items.map(({ artwork, quantity }) => (
              <div key={artwork.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}>
                <span style={{ color: "var(--text-secondary)", flex: 1, paddingRight: 8 }}>
                  {artwork.title} {quantity > 1 && `× ${quantity}`}
                </span>
                <span style={{ fontWeight: 500 }}>${(artwork.price * quantity).toLocaleString()}</span>
              </div>
            ))}
            <div style={{ height: 1, background: "var(--border)", margin: "16px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-muted)", marginBottom: 8 }}>
              <span>Subtotal</span><span>${cartTotal.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--text-muted)", marginBottom: 16 }}>
              <span>Shipping & Insurance</span><span className="badge badge-green" style={{ fontSize: 10 }}>FREE</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700 }}>
              <span>Total</span>
              <span className="gold-text">${cartTotal.toLocaleString()}</span>
            </div>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { icon: Shield, text: "Authenticity Certificate" },
                { icon: Lock, text: "Secure Payment" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-muted)" }}>
                  <Icon size={12} color="var(--gold)" /> {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
