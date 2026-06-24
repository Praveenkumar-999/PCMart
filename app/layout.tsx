import type { Metadata } from "next";
import { CartProvider } from "./context/CartContext";
import { CartDrawer } from "./components/CartDrawer";
import { ParticleBackground } from "./components/ParticleBackground";
import "./globals.css";

export const metadata: Metadata = {
  title: "PCMart | Efficiency in every aisle",
  description: "PCMart Supermarkets. Freshness & Efficiency Delivered. Order fresh organic produce, bakery, dairy, and meats delivered in minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
      style={{
        ["--font-plus-jakarta" as any]: "'Plus Jakarta Sans', sans-serif",
        ["--font-work-sans" as any]: "'Work Sans', sans-serif"
      }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Work+Sans:wght@400;500;600&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-background">
        <ParticleBackground />
        {/* Tech Grid Overlay & Glowing Ambient Orbs */}
        <div className="tech-grid-overlay" />
        <div className="glow-orb-ambient" />
        {/* Blue Rays Background Animations */}
        <div className="bg-ray-blue-1" />
        <div className="bg-ray-blue-2" />
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
