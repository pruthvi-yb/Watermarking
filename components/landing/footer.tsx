import { Github, Linkedin, Shield, Twitter } from "lucide-react";
import Link from "next/link";
import React from "react";

export function Footer() {
  return (
    <footer className="bg-black/95 border-t border-white/10 rounded-t-4xl overflow-hidden relative text-foreground">
      {/* Visual noise overlay for footer */}
      <div className="absolute inset-0 bg-primary/5 opacity-50 pointer-events-none mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          <div className="col-span-1 md:col-span-5 flex flex-col items-start gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center p-2 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-full h-full text-primary" />
              </div>
              <span className="text-foreground font-sans font-bold text-xl tracking-tight uppercase">
                Cipher<span className="text-primary font-normal">Weave</span>
              </span>
            </Link>
            <p className="text-muted-foreground font-mono text-sm max-w-sm leading-relaxed">
              Invisible cryptographic provenance for digital media authenticity.
              The infrastructure standard for irrefutable media truth.
            </p>

            <div className="mt-6 flex items-center gap-4 border border-white/10 bg-white/5 rounded-full px-4 py-2 w-fit">
              <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse shadow-[0_0_10px_#BFAF4C]" />
              <span className="font-mono text-xs text-primary/80 uppercase tracking-widest">
                System Secure
              </span>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-sans font-semibold tracking-widest uppercase text-sm mb-6 text-white">
              Platform
            </h4>
            <ul className="space-y-4 font-mono text-sm text-muted-foreground">
              <li>
                <Link
                  href="/dashboard/playground"
                  className="hover:text-primary transition-colors"
                >
                  Playground
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className="hover:text-primary transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-primary transition-colors"
                >
                  Algorithms
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-primary transition-colors"
                >
                  Access Tiers
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-sans font-semibold tracking-widest uppercase text-sm mb-6 text-white">
              Resources
            </h4>
            <ul className="space-y-4 font-mono text-sm text-muted-foreground">
              <li>
                <Link
                  href="/docs"
                  className="hover:text-primary transition-colors"
                >
                  API Docs
                </Link>
              </li>
              <li>
                <Link
                  href="/whitepaper"
                  className="hover:text-primary transition-colors"
                >
                  Whitepaper
                </Link>
              </li>
              <li>
                <Link
                  href="/github"
                  className="hover:text-primary transition-colors"
                >
                  Open Source
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h4 className="font-sans font-semibold tracking-widest uppercase text-sm mb-6 text-white">
              Connect
            </h4>
            <div className="flex items-center gap-4 mb-8">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CipherWeave. All rights reserved.</p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/security"
              className="hover:text-primary transition-colors"
            >
              Security Disclosure
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
