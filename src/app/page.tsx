"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Shield, Truck, TrendingUp } from "lucide-react";
import { artworks, artists } from "@/data/artworks";
import ArtworkCard from "@/components/artwork/ArtworkCard";

const featured = artworks.filter((a) => a.featured).slice(0, 4);
const trending = artworks.slice().sort((a, b) => b.likes - a.likes).slice(0, 6);

export default function HomePage() {
  return (
    <div>
      {/* ===== HERO ===== */}
      <section style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(124,58,237,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 50%, rgba(201,168,76,0.12) 0%, transparent 60%)",
          pointerEvents: "none",
        }} />
        <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }} />

        <div className="container" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
          paddingTop: 100,
          paddingBottom: 80,
        }}>
          <div className="fade-up">
            {/* <div className="badge badge-gold" style={{ marginBottom: 20 }}>
              <Star size={10} fill="var(--gold)" />
              Trusted by 50,000+ collectors worldwide
            </div> */}
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(40px, 5vw, 72px)",
              lineHeight: 1.1,
              fontWeight: 700,
              marginBottom: 24,
              letterSpacing: "-0.02em",
            }}>
              Where Art Finds{" "}
              <span className="shine-text">Its Collector</span>
            </h1>
            <p style={{
              fontSize: 18, lineHeight: 1.7,
              color: "var(--text-secondary)", marginBottom: 36,
              maxWidth: 480,
            }}>
              Discover original paintings, sculptures, prints, and digital art
              from the world&apos;s most talented independent artists. Every piece
              tells a story — find yours.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link href="/browse" className="btn btn-gold" style={{ fontSize: 16, padding: "13px 28px" }}>
                Explore Art <ArrowRight size={16} />
              </Link>
              <Link href="/signup" className="btn btn-ghost" style={{ fontSize: 16, padding: "13px 28px" }}>
                Start Selling
              </Link>
            </div>

            <div style={{
              display: "flex", gap: 32, marginTop: 48,
              paddingTop: 32, borderTop: "1px solid var(--border)",
            }}>
              {[
                { value: "10+", label: "Artworks" },
                { value: "6+", label: "Artists" },
                { value: "6+", label: "Collectors" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Playfair Display',serif" }} className="gold-text">
                    {s.value}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative", height: 560 }} className="hero-grid">
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1fr 1fr",
              gap: 12,
              height: "100%",
            }}>
              {[artworks[0], artworks[4], artworks[6], artworks[7]].map((art, i) => (
                <div key={art.id} style={{
                  position: "relative",
                  borderRadius: 16,
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                }}>
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    style={{ objectFit: "cover" }}
                    priority={i < 2}
                  />
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to top, rgba(10,10,15,0.8) 0%, transparent 50%)",
                  }} />
                  <div style={{ position: "absolute", bottom: 12, left: 12, right: 12 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>{art.title}</p>
                    <p style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{art.artistName}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* <div className="glass pulse-glow" style={{
              position: "absolute", bottom: -20, left: -10,
              padding: "14px 18px", borderRadius: 14,
            }}>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>Starting from</p>
              <p className="gold-text" style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Playfair Display',serif" }}>
                $299
              </p>
            </div> */}
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-secondary)",
        padding: "28px 0",
      }}>
        <div className="container" style={{
          display: "flex", justifyContent: "center",
          gap: 48, flexWrap: "wrap",
        }}>
          {[
            { icon: Shield, text: "Authenticity Guaranteed" },
            { icon: Truck, text: "Insured Worldwide Shipping" },
            { icon: Star, text: "30-Day Returns" },
            { icon: TrendingUp, text: "Investment-Grade Art" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} style={{
              display: "flex", alignItems: "center", gap: 10,
              color: "var(--text-secondary)", fontSize: 14,
            }}>
              <Icon size={16} color="var(--gold)" />
              {text}
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURED ARTWORKS ===== */}
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 40 }}>
            <div>
              <p style={{ fontSize: 12, color: "var(--gold)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                Curated for you
              </p>
              <h2 style={{ fontSize: "clamp(28px,3vw,42px)", fontFamily: "'Playfair Display',serif" }}>
                Featured Artworks
              </h2>
            </div>
            <Link href="/browse" className="btn btn-outline">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 24,
          }}>
            {featured.map((art) => (
              <ArtworkCard key={art.id} artwork={art} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== ARTIST SPOTLIGHT ===== */}
      <section className="section" style={{ background: "var(--bg-secondary)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 12, color: "var(--violet-light)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
              Meet the creators
            </p>
            <h2 style={{ fontSize: "clamp(28px,3vw,42px)", fontFamily: "'Playfair Display',serif" }}>
              Featured Artists
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 20,
          }}>
            {artists.slice(0, 4).map((artist) => (
              <Link key={artist.id} href={`/artist/${artist.id}`} style={{ textDecoration: "none" }}>
                <div style={{
                  padding: 24, borderRadius: 16,
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  transition: "all 0.25s",
                  cursor: "pointer",
                  textAlign: "center",
                }} className="artist-card">
                  <div style={{
                    width: 80, height: 80, borderRadius: "50%",
                    overflow: "hidden", margin: "0 auto 16px",
                    border: "2px solid var(--gold)",
                    position: "relative",
                  }}>
                    <Image src={artist.avatar} alt={artist.name} fill style={{ objectFit: "cover" }} />
                  </div>
                  <h3 style={{ fontSize: 16, fontFamily: "'Playfair Display',serif", marginBottom: 4 }}>
                    {artist.name}
                  </h3>
                  {artist.verified && (
                    <span className="badge badge-gold" style={{ margin: "4px auto 8px" }}>
                      <Shield size={9} /> Verified
                    </span>
                  )}
                  <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }}>
                    {artist.specialty}
                  </p>
                  <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
                    {/* <div>
                      <div style={{ fontSize: 15, fontWeight: 700 }} className="gold-text">
                        {artist.followers.toLocaleString()}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Followers</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700 }} className="gold-text">
                        {artist.sales}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Sales</div>
                    </div> */}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link href="/artists" className="btn btn-ghost">
              View all artists <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TRENDING NOW ===== */}
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 40 }}>
            <div>
              <p style={{ fontSize: 12, color: "var(--gold)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                Most loved
              </p>
              <h2 style={{ fontSize: "clamp(28px,3vw,42px)", fontFamily: "'Playfair Display',serif" }}>
                Trending Now
              </h2>
            </div>
            <Link href="/browse" className="btn btn-outline">
              Explore all <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 20,
          }}>
            {trending.map((art) => (
              <ArtworkCard key={art.id} artwork={art} size="sm" />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section style={{
        padding: "80px 0",
        background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(201,168,76,0.08) 100%)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(30px, 4vw, 54px)",
            marginBottom: 16, lineHeight: 1.15,
          }}>
            Are you an artist?<br />
            <span className="shine-text">Start selling today.</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 16, maxWidth: 500, margin: "0 auto 36px" }}>
            Join thousands of independent artists earning from their passion.
            No upfront costs. Set your own prices. Keep 85% of every sale.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/signup" className="btn btn-gold" style={{ fontSize: 16, padding: "13px 32px" }}>
              Open Your Gallery <ArrowRight size={16} />
            </Link>
            <Link href="/browse" className="btn btn-ghost" style={{ fontSize: 16, padding: "13px 28px" }}>
              Explore Art
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .artist-card:hover {
          border-color: rgba(201,168,76,0.3) !important;
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.4);
        }
        @media (max-width: 768px) {
          .hero-grid { display: none !important; }
        }
      `}</style>
    </div>
  );
}
