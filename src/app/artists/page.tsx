import Image from "next/image";
import Link from "next/link";
import { Shield, MapPin } from "lucide-react";
import { artists } from "@/data/artworks";

export const metadata = {
  title: "Artists — Arteva",
  description: "Discover talented independent artists on Arteva",
};

export default function ArtistsPage() {
  return (
    <div style={{ paddingTop: 90, minHeight: "100vh" }}>
      <div style={{
        background: "var(--bg-secondary)",
        borderBottom: "1px solid var(--border)",
        padding: "40px 0 32px",
      }}>
        <div className="container">
          <p style={{ fontSize: 12, color: "var(--gold)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
            Meet the creators
          </p>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,3vw,44px)", marginBottom: 8 }}>
            Our Artists
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 15 }}>
            {artists.length} independent artists from around the world
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
          {artists.map((artist) => (
            <Link key={artist.id} href={`/artist/${artist.id}`} style={{ textDecoration: "none" }}>
              <div style={{
                padding: 28, borderRadius: 18,
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                transition: "all 0.25s",
              }}
                className="artist-card"
              >
                <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{
                    width: 68, height: 68, borderRadius: "50%",
                    overflow: "hidden", flexShrink: 0,
                    border: "2px solid var(--gold)", position: "relative",
                  }}>
                    <Image src={artist.avatar} alt={artist.name} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <h2 style={{ fontSize: 17, fontFamily: "'Playfair Display',serif" }}>{artist.name}</h2>
                    </div>
                    {artist.verified && (
                      <span className="badge badge-gold" style={{ marginBottom: 4 }}>
                        <Shield size={9} /> Verified
                      </span>
                    )}
                    <p style={{ fontSize: 13, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                      <MapPin size={11} /> {artist.location}
                    </p>
                  </div>
                </div>

                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: 16,
                  display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden"
                }}>
                  {artist.bio}
                </p>

                <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
                  <span style={{
                    fontSize: 11, padding: "3px 8px", borderRadius: 6,
                    background: "rgba(124,58,237,0.1)", color: "var(--violet-light)",
                    border: "1px solid rgba(124,58,237,0.2)",
                  }}>
                    {artist.specialty}
                  </span>
                </div>

                <div style={{
                  display: "flex", justifyContent: "space-between",
                  paddingTop: 16, borderTop: "1px solid var(--border)",
                }}>
                  {[
                    { value: artist.followers.toLocaleString(), label: "Followers" },
                    { value: artist.sales, label: "Sales" },
                    { value: `${artist.joinedYear}`, label: "Joined" },
                  ].map((s) => (
                    <div key={s.label} style={{ textAlign: "center" }}>
                      <div className="gold-text" style={{ fontSize: 16, fontWeight: 700 }}>{s.value}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .artist-card:hover {
          border-color: rgba(201,168,76,0.3) !important;
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.4);
        }
      `}</style>
    </div>
  );
}
