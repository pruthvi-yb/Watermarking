import Link from "next/link";
import React from "react";

export default function PricingPage() {
  return (
    <div className="flex flex-col items-center justify-center pt-32 pb-40 px-6 relative z-10 selection:bg-primary/30">
      <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
        <h3 className="text-primary font-mono text-xs uppercase tracking-widest mb-4">
          Access Tiers
        </h3>
        <h1 className="text-4xl md:text-6xl font-sans font-bold tracking-tight text-white mb-6">
          Cryptographic <span className="text-primary">Scale</span>
        </h1>
        <p className="text-muted-foreground text-lg font-mono max-w-xl">
          Scale your digital asset authenticity gracefully. No hidden fees.
          Secure infrastructure built for trust.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full mx-auto">
        {/* Basic / Free */}
        <div className="bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden flex flex-col">
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="text-2xl font-sans font-semibold mb-2 relative z-10">
            Starter Proof
          </h3>
          <p className="text-muted-foreground font-mono text-sm mb-6 relative z-10">
            Perfect for individual creators validating authenticity.
          </p>
          <div className="mb-8 relative z-10">
            <span className="text-4xl font-sans font-bold text-white">$0</span>
            <span className="text-muted-foreground font-mono text-sm ml-2">
              / forever
            </span>
          </div>
          <Link
            href="/auth/sign-up"
            className="w-full py-3 px-4 rounded-full border border-white/10 hover:bg-white/5 text-center text-sm font-sans uppercase tracking-widest transition-colors mb-8 relative z-10"
          >
            Get Started
          </Link>
          <ul className="space-y-4 text-sm font-mono flex-1 relative z-10 text-muted-foreground">
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> 50 Watermarks / month
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> Standard Images (JPG, PNG)
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> Basic cryptographic
              embedding
            </li>
          </ul>
        </div>

        {/* Pro */}
        <div className="bg-secondary/40 backdrop-blur-xl border border-primary/40 rounded-3xl p-8 shadow-[0_0_40px_rgba(191,175,76,0.1)] flex flex-col relative transform md:-translate-y-4 overflow-hidden group">
          <div className="absolute inset-0 bg-linear-to-b from-primary/10 to-transparent" />
          <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-primary-foreground text-[10px] font-sans font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
            Popular
          </div>
          <h3 className="text-2xl font-sans font-semibold mb-2 relative z-10">
            Advanced Cipher
          </h3>
          <p className="text-primary/80 font-mono text-sm mb-6 relative z-10">
            For serious professionals & studios.
          </p>
          <div className="mb-8 relative z-10">
            <span className="text-4xl font-sans font-bold text-white">$29</span>
            <span className="text-muted-foreground font-mono text-sm ml-2">
              / month
            </span>
          </div>
          <Link
            href="/auth/sign-up"
            className="w-full py-3.5 px-4 rounded-full bg-primary hover:scale-105 hover:bg-primary/90 text-center text-primary-foreground font-sans uppercase tracking-widest text-sm transition-all shadow-[0_0_20px_rgba(191,175,76,0.2)] mb-8 relative z-10"
          >
            Start 14-Day Free Trial
          </Link>
          <ul className="space-y-4 text-sm font-mono flex-1 relative z-10 text-muted-foreground">
            <li className="flex items-center gap-3 text-white">
              <span className="text-primary">•</span> Unlimited Watermarks
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> PDF & Audio support
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> Invisible steganography
              payloads
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> AES-256 layer unlocking
            </li>
          </ul>
        </div>

        {/* Enterprise */}
        <div className="bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden flex flex-col">
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="text-2xl font-sans font-semibold mb-2 relative z-10">
            Full Integrity
          </h3>
          <p className="text-muted-foreground font-mono text-sm mb-6 relative z-10">
            Custom scale and security infrastructure.
          </p>
          <div className="mb-8 relative z-10">
            <span className="text-4xl font-sans font-bold text-white">
              Custom
            </span>
          </div>
          <Link
            href="/about"
            className="w-full py-3 px-4 rounded-full border border-white/10 hover:bg-white/5 text-center text-sm font-sans uppercase tracking-widest transition-colors mb-8 relative z-10"
          >
            Contact Vault
          </Link>
          <ul className="space-y-4 text-sm font-mono flex-1 relative z-10 text-muted-foreground">
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> Dedicated API endpoints
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> Custom provenance models
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> Active leak tracing engine
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">•</span> SLA & 24/7 Security
              Support
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
