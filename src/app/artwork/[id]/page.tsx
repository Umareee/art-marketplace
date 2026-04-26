"use client";

import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Eye, Share2, Shield, Truck, ArrowLeft, Star } from "lucide-react";
import { artworks, artists } from "@/data/artworks";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";
import ArtworkCard from "@/components/artwork/ArtworkCard";

export default function ArtworkDetailPage() {
  const params = useParams();
  const { addItem } = useCartStore();
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const artwork = artworks.find((a) => a.id === params.id);
  if (!artwork) return notFound();

  const artist = artists.find((a) => a.id === artwork.artistId);
  const related = artworks.filter((a) => a.id !== artwork.id && a.artistId === artwork.artistId).slice(0, 3);

  const handleAdd = () => {
    addItem(artwork);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh" }}>
      <div className="container" style={{ paddingTop: 32, paddingBottom: 80 }}>
        {/* Back */}
        <Link href="/browse" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: 14, color: "var(--text-muted)", textDecoration: "none",
          marginBottom: 32,
        }}>
          <ArrowLeft size={14} /> Back to Browse
        </Link>

        {/* Main grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          alignItems: "start",
        }} className="artwork-detail-grid">
          {/* Image */}
          <div style={{ position: "sticky", top: 90 }}>
            <div style={{
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "4/3",
              border: "1px solid var(--border)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
            }}>
              <Image
                src={artwork.image}
                alt={artwork.title}
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
            <div style={{
              display: "flex", gap: 12, marginTop: 16,
              justifyContent: "center",
            }}>
              <button
                onClick={() => setLiked(!liked)}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "8px 16px", borderRadius: 8,
                  border: "1px solid",
                  borderColor: liked ? "rgba(239,68,68,0.4)" : "var(--border)",
                  background: liked ? "rgba(239,68,68,0.08)" : "transparent",
                  cursor: "pointer",
                  color: liked ? "#ef4444" : "var(--text-muted)",
                  fontSize: 13,
                }}
              >
                <Heart size={13} fill={liked ? "#ef4444" : "none"} />
                {liked ? "Liked" : "Like"} 
                {/* · {artwork.likes.toLocaleString()} */}
              </button>
              {/* <button style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 16px", borderRadius: 8,
                border: "1px solid var(--border)",
                background: "transparent", cursor: "pointer",
                color: "var(--text-muted)", fontSize: 13,
              }}>
                <Eye size={13} /> {artwork.views.toLocaleString()} views
              </button> */}
              <button style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 16px", borderRadius: 8,
                border: "1px solid var(--border)",
                background: "transparent", cursor: "pointer",
                color: "var(--text-muted)", fontSize: 13,
              }}>
                <Share2 size={13} /> Share
              </button>
            </div>
          </div>

          {/* Details */}
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {artwork.featured && <span className="badge badge-gold"><Star size={9} fill="var(--gold)" /> Featured</span>}
              {artwork.edition && <span className="badge badge-violet">{artwork.edition}</span>}
              <span className="badge badge-green">In Stock</span>
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 3vw, 44px)",
              lineHeight: 1.15, marginBottom: 8,
            }}>
              {artwork.title}
            </h1>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", marginBottom: 24 }}>
              {artwork.year} · {artwork.style}
            </p>

            {/* Price */}
            <div style={{
              display: "flex", alignItems: "center", gap: 14,
              marginBottom: 28,
              padding: "20px 24px",
              background: "var(--bg-card)",
              borderRadius: 14, border: "1px solid var(--border)",
            }}>
              <div>
                {artwork.originalPrice && (
                  <p style={{ fontSize: 14, color: "var(--text-muted)", textDecoration: "line-through" }}>
                    ${artwork.originalPrice.toLocaleString()}
                  </p>
                )}
                <p className="gold-text" style={{ fontSize: 36, fontWeight: 700, fontFamily: "'Playfair Display',serif" }}>
                  ${artwork.price.toLocaleString()}
                </p>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
                <button
                  id="add-to-cart-btn"
                  onClick={handleAdd}
                  className="btn btn-gold"
                  style={{ fontSize: 15, padding: "12px 28px" }}
                >
                  <ShoppingBag size={16} />
                  {added ? "Added to Cart!" : "Add to Cart"}
                </button>
              </div>
            </div>

            {/* Description */}
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 10, fontFamily: "Inter,sans-serif" }}>
                About this piece
              </h2>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--text-secondary)" }}>
                {artwork.description}
              </p>
            </div>

            {/* Specs */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: 0, borderRadius: 12, overflow: "hidden",
              border: "1px solid var(--border)", marginBottom: 28,
            }}>
              {[
                { label: "Medium", value: artwork.medium },
                { label: "Dimensions", value: artwork.dimensions },
                { label: "Year", value: artwork.year },
                { label: "Category", value: artwork.category },
              ].map((spec, i) => (
                <div key={spec.label} style={{
                  padding: "14px 18px",
                  background: i % 2 === 0 ? "var(--bg-card)" : "rgba(255,255,255,0.02)",
                  borderBottom: i < 2 ? "1px solid var(--border)" : "none",
                  borderRight: i % 2 === 0 ? "1px solid var(--border)" : "none",
                }}>
                  <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {spec.label}
                  </p>
                  <p style={{ fontSize: 14, fontWeight: 500 }}>{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 28 }}>
              {artwork.tags.map((tag) => (
                <span key={tag} style={{
                  fontSize: 12, padding: "4px 10px", borderRadius: 6,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--border)",
                  color: "var(--text-muted)",
                }}>
                  #{tag}
                </span>
              ))}
            </div>

            {/* Guarantees */}
            <div style={{
              display: "flex", gap: 16, flexWrap: "wrap",
              padding: "16px 0", borderTop: "1px solid var(--border)",
            }}>
              {[
                { icon: Shield, text: "Certificate of Authenticity" },
                { icon: Truck, text: "Insured & tracked shipping" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  fontSize: 13, color: "var(--text-secondary)",
                }}>
                  <Icon size={14} color="var(--gold)" /> {text}
                </div>
              ))}
            </div>

            {/* Artist card */}
            {artist && (
              <div style={{
                marginTop: 24, padding: 20, borderRadius: 14,
                background: "var(--bg-card)", border: "1px solid var(--border)",
                display: "flex", gap: 16, alignItems: "center",
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  overflow: "hidden", flexShrink: 0,
                  border: "2px solid var(--gold)", position: "relative",
                }}>
                  <Image src={artist.avatar} alt={artist.name} fill style={{ objectFit: "cover" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <p style={{ fontWeight: 600, fontSize: 15, fontFamily: "'Playfair Display',serif" }}>{artist.name}</p>
                    {artist.verified && <span className="badge badge-gold"><Shield size={9} /> Verified</span>}
                  </div>
                  <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{artist.location} · {artist.specialty}</p>
                </div>
                <Link href={`/artist/${artist.id}`} className="btn btn-ghost" style={{ fontSize: 12, padding: "7px 14px" }}>
                  View Profile
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div style={{ marginTop: 80 }}>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 28 }}>
              More by {artwork.artistName}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px,1fr))", gap: 24 }}>
              {related.map((art) => <ArtworkCard key={art.id} artwork={art} />)}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .artwork-detail-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </div>
  );
}
