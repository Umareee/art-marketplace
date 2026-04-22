"use client";

import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total } = useCartStore();
  const cartTotal = total();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={closeCart}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(4px)",
            zIndex: 200,
            animation: "fadeIn 0.2s ease",
          }}
        />
      )}

      {/* Drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0,
        width: 420, maxWidth: "100vw",
        background: "var(--bg-secondary)",
        borderLeft: "1px solid var(--border)",
        zIndex: 201,
        display: "flex", flexDirection: "column",
        transform: isOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
      }}>
        {/* Header */}
        <div style={{
          padding: "20px 24px",
          borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShoppingBag size={18} color="var(--gold)" />
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 600 }}>
              Your Cart
            </span>
            {items.length > 0 && (
              <span className="badge badge-gold">{items.length}</span>
            )}
          </div>
          <button
            onClick={closeCart}
            style={{
              width: 34, height: 34, borderRadius: 8,
              border: "1px solid var(--border)", background: "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "var(--text-secondary)",
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {items.length === 0 ? (
            <div style={{
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              height: "100%", gap: 16, textAlign: "center",
            }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "var(--bg-card)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <ShoppingBag size={28} color="var(--text-muted)" />
              </div>
              <div>
                <p style={{ color: "var(--text-primary)", fontWeight: 600, marginBottom: 6 }}>
                  Your cart is empty
                </p>
                <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
                  Discover artworks and add them here
                </p>
              </div>
              <Link href="/browse" onClick={closeCart} className="btn btn-gold">
                Browse Art
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {items.map(({ artwork, quantity }) => (
                <div key={artwork.id} style={{
                  display: "flex", gap: 14,
                  padding: 14, borderRadius: 12,
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                }}>
                  <div style={{ position: "relative", width: 72, height: 72, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                    <Image src={artwork.image} alt={artwork.title} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {artwork.title}
                    </p>
                    <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>
                      {artwork.artistName}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button
                          onClick={() => updateQuantity(artwork.id, quantity - 1)}
                          style={{
                            width: 26, height: 26, borderRadius: 6,
                            border: "1px solid var(--border)", background: "transparent",
                            cursor: "pointer", color: "var(--text-primary)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 16,
                          }}
                        >−</button>
                        <span style={{ fontSize: 14, minWidth: 20, textAlign: "center" }}>{quantity}</span>
                        <button
                          onClick={() => updateQuantity(artwork.id, quantity + 1)}
                          style={{
                            width: 26, height: 26, borderRadius: 6,
                            border: "1px solid var(--border)", background: "transparent",
                            cursor: "pointer", color: "var(--text-primary)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 16,
                          }}
                        >+</button>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span className="gold-text" style={{ fontWeight: 700, fontSize: 15 }}>
                          ${(artwork.price * quantity).toLocaleString()}
                        </span>
                        <button
                          onClick={() => removeItem(artwork.id)}
                          style={{
                            background: "transparent", border: "none",
                            cursor: "pointer", color: "var(--text-muted)",
                            display: "flex", padding: 4,
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{
            padding: "20px 24px",
            borderTop: "1px solid var(--border)",
            background: "var(--bg-primary)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "var(--text-secondary)", fontSize: 14 }}>Subtotal</span>
              <span style={{ fontWeight: 700, fontSize: 18 }} className="gold-text">
                ${cartTotal.toLocaleString()}
              </span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 16 }}>
              Shipping & taxes calculated at checkout
            </p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn btn-gold"
              style={{ width: "100%", fontSize: 15, padding: "13px 24px", gap: 8 }}
            >
              Checkout <ArrowRight size={16} />
            </Link>
            <button
              onClick={closeCart}
              className="btn btn-ghost"
              style={{ width: "100%", marginTop: 8, fontSize: 14 }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </>
  );
}
