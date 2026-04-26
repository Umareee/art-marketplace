"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Artwork } from "@/data/artworks";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";

interface Props {
  artwork: Artwork;
  size?: "sm" | "md" | "lg";
}

export default function ArtworkCard({ artwork, size = "md" }: Props) {
  const { addItem } = useCartStore();
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const heights: Record<string, number> = { sm: 220, md: 280, lg: 360 };
  const imgHeight = heights[size];

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(artwork);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked(!liked);
  };

  return (
    <Link href={`/artwork/${artwork.id}`} style={{ textDecoration: "none", display: "block" }}>
      <div className="artwork-card">
        {/* Image */}
        <div style={{ position: "relative", height: imgHeight, overflow: "hidden" }}>
          <Image
            src={artwork.image}
            alt={artwork.title}
            fill
            style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
            className="artwork-img"
          />

          {/* Badges top-left */}
          <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 6, zIndex: 2 }}>
            {artwork.featured && <span className="badge badge-gold">Featured</span>}
            {artwork.edition && <span className="badge badge-violet">{artwork.edition.split(" ")[0]}</span>}
          </div>

          {/* Like btn top-right */}
          <button
            onClick={handleLike}
            style={{
              position: "absolute", top: 12, right: 12, zIndex: 2,
              width: 34, height: 34, borderRadius: "50%",
              background: liked ? "rgba(239,68,68,0.2)" : "rgba(0,0,0,0.4)",
              border: liked ? "1px solid rgba(239,68,68,0.5)" : "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", transition: "all 0.2s",
            }}
          >
            <Heart
              size={14}
              color={liked ? "#ef4444" : "#fff"}
              fill={liked ? "#ef4444" : "none"}
            />
          </button>

          {/* Hover overlay */}
          <div className="overlay">
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={handleAdd}
                style={{
                  flex: 1, padding: "8px 12px",
                  borderRadius: 8, border: "none", cursor: "pointer",
                  background: added ? "var(--success)" : "var(--gold)",
                  color: "#0a0a0f", fontWeight: 600, fontSize: 13,
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  transition: "all 0.2s",
                }}
              >
                <ShoppingBag size={13} />
                {added ? "Added!" : "Add to Cart"}
              </button>
              <Link
                href={`/artwork/${artwork.id}`}
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  backdropFilter: "blur(8px)",
                }}
              >
                <Eye size={14} color="#fff" />
              </Link>
            </div>
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: "14px 16px 16px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
            <div style={{ minWidth: 0 }}>
              <h3 style={{
                fontSize: size === "sm" ? 14 : 15,
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                marginBottom: 3,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>
                {artwork.title}
              </h3>
              <Link
                href={`/artist/${artwork.artistId}`}
                onClick={(e) => e.stopPropagation()}
                style={{
                  fontSize: 12, color: "var(--text-muted)", textDecoration: "none",
                  display: "block",
                }}
              >
                {artwork.artistName}
              </Link>
            </div>
            <div style={{ flexShrink: 0, textAlign: "right" }}>
              {artwork.originalPrice && (
                <div style={{ fontSize: 11, color: "var(--text-muted)", textDecoration: "line-through" }}>
                  ${artwork.originalPrice.toLocaleString()}
                </div>
              )}
              <div className="gold-text" style={{ fontWeight: 700, fontSize: 16 }}>
                ${artwork.price.toLocaleString()}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span style={{
              fontSize: 11, color: "var(--text-muted)",
              background: "rgba(255,255,255,0.04)",
              padding: "2px 8px", borderRadius: 4,
            }}>
              {artwork.medium}
            </span>
            <span style={{
              fontSize: 11, color: "var(--text-muted)",
              background: "rgba(255,255,255,0.04)",
              padding: "2px 8px", borderRadius: 4,
            }}>
              {artwork.dimensions}
            </span>
          </div>
          <div style={{
            marginTop: 10, display: "flex", alignItems: "center", gap: 10,
            color: "var(--text-muted)", fontSize: 11,
          }}>
            {/* <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <Heart size={10} /> {artwork.likes.toLocaleString()}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <Eye size={10} /> {artwork.views.toLocaleString()}
            </span> */}
          </div>
        </div>
      </div>

      <style>{`
        .artwork-card:hover .artwork-img { transform: scale(1.06); }
      `}</style>
    </Link>
  );
}
