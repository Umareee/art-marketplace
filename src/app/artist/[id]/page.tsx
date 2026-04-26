"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { Shield, MapPin, Calendar, Users, ShoppingBag, ArrowLeft } from "lucide-react";
import { artists, artworks } from "@/data/artworks";
import ArtworkCard from "@/components/artwork/ArtworkCard";
import Link from "next/link";

export default function ArtistProfilePage() {
  const params = useParams();
  const artist = artists.find((a) => a.id === params.id);
  if (!artist) return <div style={{ paddingTop: 120, textAlign: "center" }}>Artist not found.</div>;

  const artistWorks = artworks.filter((a) => a.artistId === artist.id);

  return (
    <div style={{ paddingTop: 90, minHeight: "100vh" }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, rgba(124,58,237,0.1) 0%, rgba(201,168,76,0.07) 100%)",
        borderBottom: "1px solid var(--border)",
        padding: "48px 0 40px",
      }}>
        <div className="container">
          <Link href="/artists" style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 14, color: "var(--text-muted)", textDecoration: "none",
            marginBottom: 28,
          }}>
            <ArrowLeft size={14} /> All Artists
          </Link>

          <div style={{ display: "flex", gap: 32, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{
              width: 120, height: 120, borderRadius: "50%",
              overflow: "hidden", flexShrink: 0,
              border: "3px solid var(--gold)",
              position: "relative",
              boxShadow: "0 0 40px rgba(201,168,76,0.25)",
            }}>
              <Image src={artist.avatar} alt={artist.name} fill style={{ objectFit: "cover" }} />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,3vw,40px)" }}>
                  {artist.name}
                </h1>
                {artist.verified && (
                  <span className="badge badge-gold"><Shield size={9} /> Verified Artist</span>
                )}
              </div>
              <div style={{ display: "flex", gap: 20, marginBottom: 16, flexWrap: "wrap" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, color: "var(--text-muted)" }}>
                  <MapPin size={13} /> {artist.location}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, color: "var(--text-muted)" }}>
                  <Calendar size={13} /> Member since {artist.joinedYear}
                </span>
                <span style={{ fontSize: 14, color: "var(--text-muted)" }}>
                  {artist.specialty}
                </span>
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--text-secondary)", maxWidth: 680, marginBottom: 24 }}>
                {artist.bio}
              </p>

              {/* <div style={{ display: "flex", gap: 32 }}>
                {[
                  { icon: Users, value: artist.followers.toLocaleString(), label: "Followers" },
                  { icon: ShoppingBag, value: artist.sales, label: "Sales" },
                  { icon: undefined, value: artistWorks.length, label: "Artworks" },
                ].map(({ icon: Icon, value, label }) => (
                  <div key={label}>
                    <div className="gold-text" style={{ fontSize: 24, fontWeight: 700, fontFamily: "'Playfair Display',serif" }}>
                      {value}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {Icon && <Icon size={10} style={{ marginRight: 4 }} />}{label}
                    </div>
                  </div>
                ))}
              </div> */}
            </div>
          </div>
        </div>
      </div>

      {/* Artworks */}
      <div className="container" style={{ paddingTop: 48, paddingBottom: 80 }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, marginBottom: 28 }}>
          Portfolio
          <span style={{ fontSize: 16, color: "var(--text-muted)", fontFamily: "Inter,sans-serif", fontWeight: 400, marginLeft: 12 }}>
            {artistWorks.length} {artistWorks.length === 1 ? "work" : "works"}
          </span>
        </h2>
        {artistWorks.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>No artworks listed yet.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {artistWorks.map((art) => <ArtworkCard key={art.id} artwork={art} />)}
          </div>
        )}
      </div>
    </div>
  );
}
