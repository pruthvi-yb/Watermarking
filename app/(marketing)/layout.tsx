import React from "react";
import { Footer } from "@/components/landing/footer";
import { Navbar } from "@/components/landing/navbar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col selection:bg-primary/30 text-foreground font-sans relative">
      {/* Global CSS noise overlay using an inline SVG <feTurbulence> filter at 0.04 opacity */}
      <svg
        className="pointer-events-none fixed isolate z-50 opacity-[0.04] mix-blend-soft-light w-full h-full"
        width="100%"
        height="100%"
      >
        <filter id="pedroduarteisalegend">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.80"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#pedroduarteisalegend)" />
      </svg>

      {/* Universal Background Glows tailored to Cipher Champagne / Midnight Stealth */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-60 -right-60 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -left-60 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px]" />
      </div>

      <Navbar />

      <main className="flex-1 w-full z-10 relative">{children}</main>

      <div className="z-10 relative">
        <Footer />
      </div>
    </div>
  );
}
