"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowRight,
  Fingerprint,
  Layers,
  Lock,
  Shield,
  Zap,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export default function CipherWeavePage() {
  const container = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const featuresRef = useRef<HTMLDivElement>(null);
  const philosophyRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);

  const stepCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      if (heroTextRef.current?.children) {
        gsap.fromTo(
          heroTextRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.07,
            ease: "power3.out",
            delay: 0.2,
          },
        );
      }

      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.6 },
        );
      }

      // Philosophy Reveal
      if (philosophyRef.current) {
        gsap.fromTo(
          ".philosophy-text",
          { opacity: 0, filter: "blur(10px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.5,
            stagger: 0.4,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: philosophyRef.current,
              start: "top 60%",
            },
          },
        );
      }

      // Feature Cards Entrance
      gsap.fromTo(
        ".feature-card",
        { y: 100, opacity: 0, rotateX: -10 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 75%",
          },
        },
      );

      // How It Works Stacking Cards
      stepCardsRef.current.forEach((card, index) => {
        if (!card) return;
        const previousCard = stepCardsRef.current[index - 1];

        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          end: "+=100%",
          animation: previousCard
            ? gsap.to(previousCard, {
                scale: 0.92,
                opacity: 0.6,
                filter: "blur(5px)",
                ease: "none",
              })
            : undefined,
          scrub: true,
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={container}
      className="bg-background text-foreground overflow-x-hidden selection:bg-primary/30"
    >
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative h-dvh flex items-end pb-32 pt-40 px-6 sm:px-12 md:px-24"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/80 to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2664&auto=format&fit=crop"
            alt="Cryptographic Vault Texture"
            className="w-full h-full object-cover opacity-30 grayscale mix-blend-screen"
          />
          {/* Subtle thread weaving SVG */}
          <svg
            className="absolute inset-0 w-full h-full opacity-20 z-0"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              className="animate-[pulse_4s_ease-in-out_infinite]"
              d="M0,50 Q25,25 50,50 T100,50"
              stroke="currentColor"
              strokeWidth="0.1"
              fill="none"
            />
            <path
              className="animate-[pulse_5s_ease-in-out_infinite_reverse]"
              d="M0,60 Q25,85 50,60 T100,60"
              stroke="var(--color-primary)"
              strokeWidth="0.1"
              fill="none"
            />
          </svg>
        </div>

        <div className="relative z-20 max-w-5xl">
          <h1 ref={heroTextRef} className="flex flex-col gap-2">
            <span className="text-xl sm:text-2xl md:text-3xl tracking-wide uppercase font-sans text-primary">
              Authenticity meets
            </span>
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none font-sans font-bold text-foreground tracking-tighter">
              Cryptography.
            </span>
          </h1>

          <div
            ref={ctaRef}
            className="mt-12 md:mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <p className="max-w-md text-muted-foreground font-mono text-sm leading-relaxed">
              CipherWeave provides invisible cryptographic provenance for
              digital media authenticity. Military-grade steganography built for
              the enterprise vault.
            </p>
            <Button
              size="lg"
              className="relative rounded-full px-8 h-14 bg-primary text-primary-foreground hover:scale-105 hover:shadow-[0_0_30px_rgba(191,175,76,0.3)] transition-all duration-300 overflow-hidden group"
            >
              <span className="relative z-10 flex items-center font-sans font-semibold tracking-wide uppercase text-sm">
                Secure Your Media{" "}
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section
        ref={philosophyRef}
        className="relative py-40 px-6 sm:px-12 md:px-24 bg-black border-y border-white/5 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-12 relative z-10">
          <p className="philosophy-text text-xl md:text-2xl font-mono text-muted-foreground w-full md:w-2/3">
            Most platforms use visible watermarks:{" "}
            <span className="text-destructive">
              easily removed, aesthetically destructive.
            </span>
          </p>
          <h2 className="philosophy-text text-4xl sm:text-5xl md:text-7xl font-sans font-bold text-foreground leading-tight tracking-tight text-right w-full">
            We build <span className="text-primary italic">invisible</span>{" "}
            provenance.
          </h2>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        ref={featuresRef}
        className="py-40 px-6 sm:px-12 md:px-24 relative"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h3 className="text-primary font-mono text-sm uppercase tracking-widest mb-4">
              Provenance Artifacts
            </h3>
            <h2 className="text-4xl md:text-5xl font-sans tracking-tight">
              Enterprise Steganography
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="feature-card bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="h-48 mb-6 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Layers className="w-16 h-16 text-primary absolute group-hover:-translate-y-4 group-hover:-translate-x-4 transition-transform duration-700 ease-in-out" />
                  <Layers className="w-16 h-16 text-muted-foreground absolute opacity-50 backdrop-blur-sm group-hover:translate-y-4 group-hover:translate-x-4 transition-transform duration-700 ease-in-out" />
                </div>
              </div>
              <h4 className="text-2xl font-sans font-semibold mb-3">
                Invisible Embedding
              </h4>
              <p className="text-muted-foreground font-mono text-sm">
                Weave redundant encrypted payloads directly into the binary
                fabric of the media, surviving aggressive compression.
              </p>
            </div>

            {/* Card 2 */}
            <div className="feature-card bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="h-48 mb-6 relative bg-black/40 rounded-xl border border-white/5 p-4 flex flex-col justify-end overflow-hidden font-mono text-xs text-primary/80">
                <div className="group-hover:-translate-y-12 transition-transform duration-1000">
                  <p>{">"} Initialize AES-256...</p>
                  <p>{">"} Generating keypack...</p>
                  <p>{">"} Securing payload...</p>
                  <p className="text-white mt-2">ENCRYPTED_STREAM_LOCKED</p>
                </div>
              </div>
              <h4 className="text-2xl font-sans font-semibold mb-3">
                Military-Grade AES
              </h4>
              <p className="text-muted-foreground font-mono text-sm">
                Payloads are secured using biometric gating and advanced AES
                encryption standards.
              </p>
            </div>

            {/* Card 3 */}
            <div className="feature-card bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="h-48 mb-6 relative flex items-center justify-center">
                <div className="w-full h-1 bg-white/10 relative">
                  <div className="absolute h-full w-1/3 bg-primary group-hover:w-full transition-all duration-1000 ease-out" />
                  <div className="absolute w-4 h-4 rounded-full bg-white top-1/2 -translate-y-1/2 left-1/3 group-hover:left-full transition-all duration-1000 ease-out shadow-[0_0_15px_#BFAF4C]" />
                </div>
              </div>
              <h4 className="text-2xl font-sans font-semibold mb-3">
                Immutable Tracking
              </h4>
              <p className="text-muted-foreground font-mono text-sm">
                Irrefutable proof of media origin, tracking exactly who minted
                the file and when the data was authored.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS (STACKING) */}
      <section ref={howItWorksRef} className="py-24 relative bg-black">
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-24 mb-16">
          <h3 className="text-primary font-mono text-sm uppercase tracking-widest mb-4">
            Steganography Protocol
          </h3>
          <h2 className="text-4xl md:text-5xl font-sans tracking-tight">
            How It Works
          </h2>
        </div>

        <div className="relative">
          {[
            {
              step: "01",
              title: "Embed",
              desc: "Upload local media, or connect CI pipelines via API. We inject the cryptographic signature invisibly.",
              icon: Fingerprint,
            },
            {
              step: "02",
              title: "Encrypt",
              desc: "Sensors encode AES-256 signatures through multi-channel redundancy for indestructible survival rates.",
              icon: Lock,
            },
            {
              step: "03",
              title: "Verify",
              desc: "Extract exactly and verify the cryptographically signed ledger for absolute truth of digital provenance.",
              icon: Shield,
            },
          ].map((item, i) => (
            <div
              key={item.step}
              ref={(el) => {
                stepCardsRef.current[i] = el;
              }}
              className="h-dvh w-full flex items-center justify-center sticky top-0 bg-black z-10"
            >
              <div className="w-full max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 md:gap-24">
                <div className="flex-1 w-full relative">
                  <div className="w-full aspect-square md:aspect-video bg-zinc-900 rounded-3xl border border-white/10 flex items-center justify-center relative overflow-hidden">
                    <item.icon className="w-32 h-32 text-white/20" />
                    {/* Overlay Effect */}
                    <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent" />
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-6">
                  <span className="font-mono text-primary text-2xl">
                    {item.step}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-lg font-mono text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-40 px-6 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-linear-to-b from-black to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl flex flex-col items-center gap-8">
          <h2 className="text-4xl md:text-7xl font-sans tracking-tight">
            Secure Your Media Now
          </h2>
          <p className="text-xl font-mono text-muted-foreground">
            Join the beta waitlist for CipherWeave API access. Prove
            authenticity seamlessly.
          </p>
          <div className="flex items-center gap-4 mt-8">
            <Link href="/dashboard/playground">
              <Button
                size="lg"
                className="rounded-full px-8 h-14 bg-white text-black hover:bg-white/90 font-sans font-semibold tracking-wide uppercase text-sm hover:scale-105 transition-transform duration-300"
              >
                Interactive Demo
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 h-14 font-sans font-semibold tracking-wide uppercase text-sm border-white/20 hover:bg-white/5 hover:scale-105 transition-transform duration-300"
              >
                Join Beta Waitlist
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
