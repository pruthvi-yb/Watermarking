import { Eye, Lock, Zap } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center justify-center pt-32 pb-40 px-6 relative z-10 w-full selection:bg-primary/30">
      <div className="max-w-4xl mx-auto text-center mb-24 flex flex-col items-center">
        <h3 className="text-primary font-mono text-xs uppercase tracking-widest mb-4">
          Philosophy
        </h3>
        <h1 className="text-4xl md:text-6xl font-sans font-bold tracking-tight text-white mb-6">
          Securing authenticity for the{" "}
          <span className="text-primary italic">AI generation</span>
        </h1>
        <p className="text-muted-foreground font-mono text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          We believe that as artificial intelligence proliferates, the ability
          to irrefutably prove the origin and ownership of digital content will
          become the most critical infrastructure on the internet.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto items-center mb-32">
        <div className="space-y-6 text-muted-foreground font-mono leading-relaxed text-sm md:text-base">
          <p>
            CipherWeave was founded by a team of cryptographers and machine
            learning engineers who recognized a growing crisis: the ease of
            digital replication was outpacing our ability to secure original
            value.
          </p>
          <p>
            By combining military-grade AES encryption with advanced
            steganography, we&apos;ve created a platform that weaves invisible,
            persistent proofs of ownership directly into the binary fabric of
            your images, audio, and documents.
          </p>
          <p>
            We don&apos;t just protect files; we protect the{" "}
            <span className="text-white font-sans font-semibold tracking-wide">
              livelihood of creators
            </span>{" "}
            and the{" "}
            <span className="text-white font-sans font-semibold tracking-wide">
              integrity of enterprise data
            </span>
            .
          </p>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full group-hover:bg-primary/30 transition-colors duration-1000" />
          <div className="w-full aspect-square bg-secondary/30 border border-white/5 rounded-3xl backdrop-blur-xl p-8 flex flex-col justify-center gap-8 relative z-10 transition-transform duration-700 hover:scale-[1.02]">
            <div className="flex items-start gap-5 border-b border-white/5 pb-6">
              <Lock className="w-6 h-6 text-primary mt-1" />
              <div>
                <h4 className="text-white font-sans font-semibold mb-1">
                  Zero-Knowledge Vault
                </h4>
                <p className="text-xs font-mono text-muted-foreground">
                  We cannot read your encrypted watermarks.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5 border-b border-white/5 pb-6">
              <Zap className="w-6 h-6 text-primary mt-1" />
              <div>
                <h4 className="text-white font-sans font-semibold mb-1">
                  Sub-millisecond Streams
                </h4>
                <p className="text-xs font-mono text-muted-foreground">
                  Native edge deployment for speed.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <Eye className="w-6 h-6 text-primary mt-1" />
              <div>
                <h4 className="text-white font-sans font-semibold mb-1">
                  Biometric Gating
                </h4>
                <p className="text-xs font-mono text-muted-foreground">
                  Hardware-level decryption controls.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center bg-secondary/30 border border-white/5 rounded-3xl p-16 max-w-4xl w-full mx-auto backdrop-blur-md relative overflow-hidden group">
        <div className="absolute inset-0 bg-linear-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <h2 className="text-3xl md:text-5xl font-sans tracking-tight text-white mb-6 relative z-10">
          Join the Protocol
        </h2>
        <p className="text-muted-foreground font-mono text-sm max-w-lg mx-auto mb-10 relative z-10">
          Ready to integrate irrefutable provenance into your workflow?
          We&apos;re here to help you secure the vault.
        </p>
        <Link
          href="/auth/sign-up"
          className="inline-flex py-3.5 px-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-semibold tracking-widest uppercase text-sm transition-transform hover:scale-105 shadow-[0_0_20px_rgba(191,175,76,0.2)] relative z-10"
        >
          Access Pipeline
        </Link>
      </div>
    </div>
  );
}
