"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { artworks, categories } from "@/data/artworks";
import ArtworkCard from "@/components/artwork/ArtworkCard";

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $500", min: 0, max: 500 },
  { label: "$500 – $1,500", min: 500, max: 1500 },
  { label: "$1,500 – $5,000", min: 1500, max: 5000 },
  { label: "$5,000+", min: 5000, max: Infinity },
];

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [priceIdx, setPriceIdx] = useState(0);
  const [sortBy, setSortBy] = useState<"popular" | "newest" | "price-asc" | "price-desc">("popular");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...artworks];
    const pr = PRICE_RANGES[priceIdx];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.artistName.toLowerCase().includes(q) ||
          a.tags.some((t) => t.includes(q)) ||
          a.category.toLowerCase().includes(q)
      );
    }
    if (category !== "all") list = list.filter((a) => a.category === category);
    list = list.filter((a) => a.price >= pr.min && a.price <= pr.max);

    if (sortBy === "popular") list.sort((a, b) => b.likes - a.likes);
    else if (sortBy === "newest") list.sort((a, b) => b.year - a.year);
    else if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);

    return list;
  }, [search, category, priceIdx, sortBy]);

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh" }}>
      {/* Header */}
      <div style={{
        background: "var(--bg-secondary)",
        borderBottom: "1px solid var(--border)",
        padding: "32px 0 24px",
      }}>
        <div className="container">
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(28px,3vw,42px)",
            marginBottom: 8,
          }}>
            Browse Artworks
          </h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
            {artworks.length} original artworks from {new Set(artworks.map((a) => a.artistId)).size} artists
          </p>

          {/* Search */}
          <div style={{ position: "relative", maxWidth: 520 }}>
            <Search size={16} style={{
              position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
              color: "var(--text-muted)",
            }} />
            <input
              id="browse-search"
              className="input"
              placeholder="Search by title, artist, style, tag…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: 42 }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                  background: "transparent", border: "none", cursor: "pointer",
                  color: "var(--text-muted)", display: "flex",
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 28, paddingBottom: 80 }}>
        {/* Toolbar */}
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          gap: 16, flexWrap: "wrap",
          marginBottom: 24,
        }}>
          {/* Categories */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {categories.map((c) => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                style={{
                  padding: "6px 14px", borderRadius: 8, fontSize: 13, cursor: "pointer",
                  border: "1px solid",
                  borderColor: category === c.value ? "var(--gold)" : "var(--border)",
                  background: category === c.value ? "rgba(201,168,76,0.1)" : "transparent",
                  color: category === c.value ? "var(--gold)" : "var(--text-secondary)",
                  transition: "all 0.2s",
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn btn-ghost"
              style={{ gap: 6, padding: "7px 14px", fontSize: 13 }}
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="input"
              style={{ width: "auto", paddingRight: 32 }}
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div style={{
            background: "var(--bg-card)", border: "1px solid var(--border)",
            borderRadius: 12, padding: 20, marginBottom: 24,
            display: "flex", gap: 32, flexWrap: "wrap",
          }}>
            <div>
              <p style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12 }}>
                Price Range
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {PRICE_RANGES.map((pr, i) => (
                  <label key={pr.label} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                    <input
                      type="radio"
                      name="price"
                      checked={priceIdx === i}
                      onChange={() => setPriceIdx(i)}
                      style={{ accentColor: "var(--gold)" }}
                    />
                    <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{pr.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results count */}
        <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 24 }}>
          Showing <span style={{ color: "var(--gold)", fontWeight: 600 }}>{filtered.length}</span> results
          {search && ` for "${search}"`}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)" }}>
            <p style={{ fontSize: 18, marginBottom: 8 }}>No artworks found</p>
            <p style={{ fontSize: 14 }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 24,
          }}>
            {filtered.map((art) => (
              <ArtworkCard key={art.id} artwork={art} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
