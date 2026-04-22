import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

export const metadata: Metadata = {
  title: "Arteva — Fine Art Marketplace",
  description: "Discover and collect original artwork from the world's most talented independent artists. Buy and sell fine art, prints, sculptures, and digital art.",
  keywords: "art marketplace, buy art, sell art, original artwork, fine art, digital art, prints",
  openGraph: {
    title: "Arteva — Fine Art Marketplace",
    description: "Discover and collect original artwork from talented independent artists.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
