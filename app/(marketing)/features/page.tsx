import { Activity, Layers, Lock, Shield, Zap } from "lucide-react";

export const metadata = {
  title: "Features — CipherWeave",
  description: "Enterprise steganography and provenance artifacts",
};

export default function FeaturesPage() {
  return (
    <div className="bg-background text-foreground min-h-screen pt-32 pb-24 selection:bg-primary/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-24">
        <div className="mb-20">
          <h3 className="text-primary font-mono text-sm uppercase tracking-widest mb-4">
            Provenance Artifacts
          </h3>
          <h1 className="text-5xl md:text-7xl font-sans font-bold tracking-tight mb-8">
            Enterprise Steganography
          </h1>
          <p className="max-w-2xl text-xl font-mono text-muted-foreground">
            CipherWeave provides invisible cryptographic provenance for digital
            media authenticity. Military-grade steganography built for the
            enterprise vault.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature Card 1 */}
          <div className="bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="h-48 mb-6 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <Layers className="w-16 h-16 text-primary absolute group-hover:-translate-y-4 group-hover:-translate-x-4 transition-transform duration-700 ease-in-out" />
                <Layers className="w-16 h-16 text-muted-foreground absolute opacity-50 backdrop-blur-sm group-hover:translate-y-4 group-hover:translate-x-4 transition-transform duration-700 ease-in-out" />
              </div>
            </div>
            <h4 className="text-2xl font-sans font-semibold mb-3 relative z-10">
              Invisible Embedding
            </h4>
            <p className="text-muted-foreground font-mono text-sm relative z-10">
              Weave redundant encrypted payloads directly into the binary fabric
              of the media, surviving aggressive compression and tampering.
            </p>
          </div>

          {/* Feature Card 2 */}
          <div className="bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="h-48 mb-6 relative bg-black/40 rounded-xl border border-white/5 p-4 flex flex-col justify-end overflow-hidden font-mono text-xs text-primary/80">
              <div className="group-hover:-translate-y-12 transition-transform duration-1000">
                <p>{">"} Initialize AES-256...</p>
                <p>{">"} Generating keypack...</p>
                <p>{">"} Securing payload...</p>
                <p className="text-white mt-2">ENCRYPTED_STREAM_LOCKED</p>
              </div>
            </div>
            <h4 className="text-2xl font-sans font-semibold mb-3 relative z-10">
              Military-Grade AES
            </h4>
            <p className="text-muted-foreground font-mono text-sm relative z-10">
              Payloads are secured using biometric gating and advanced AES
              encryption standards.
            </p>
          </div>

          {/* Feature Card 3 */}
          <div className="bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="h-48 mb-6 relative flex items-center justify-center">
              <div className="w-full h-1 bg-white/10 relative">
                <div className="absolute h-full w-1/3 bg-primary group-hover:w-full transition-all duration-1000 ease-out" />
                <div className="absolute w-4 h-4 rounded-full bg-white top-1/2 -translate-y-1/2 left-1/3 group-hover:left-full transition-all duration-1000 ease-out shadow-[0_0_15px_#BFAF4C]" />
              </div>
            </div>
            <h4 className="text-2xl font-sans font-semibold mb-3 relative z-10">
              Immutable Tracking
            </h4>
            <p className="text-muted-foreground font-mono text-sm relative z-10">
              Irrefutable proof of media origin, tracking exactly who minted the
              file and when the data was authored.
            </p>
          </div>

          {/* Feature Card 4 */}
          <div className="bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="h-48 mb-6 flex items-center justify-center">
              <Shield className="w-16 h-16 text-primary" />
            </div>
            <h4 className="text-2xl font-sans font-semibold mb-3 relative z-10">
              Tamper Evidence
            </h4>
            <p className="text-muted-foreground font-mono text-sm relative z-10">
              Any manipulation of the asset automatically breaks the
              cryptographic seal, rendering it mathematically verifiable as
              altered.
            </p>
          </div>

          {/* Feature Card 5 */}
          <div className="bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="h-48 mb-6 flex items-center justify-center">
              <Zap className="w-16 h-16 text-primary group-hover:animate-pulse" />
            </div>
            <h4 className="text-2xl font-sans font-semibold mb-3 relative z-10">
              High Velocity Processing
            </h4>
            <p className="text-muted-foreground font-mono text-sm relative z-10">
              Optimized for high-throughput environments. Embed or verify
              thousands of assets concurrently through batch API endpoints.
            </p>
          </div>

          {/* Feature Card 6 */}
          <div className="bg-secondary/30 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="h-48 mb-6 flex items-center justify-center">
              <Activity className="w-16 h-16 text-primary group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h4 className="text-2xl font-sans font-semibold mb-3 relative z-10">
              Live Registry
            </h4>
            <p className="text-muted-foreground font-mono text-sm relative z-10">
              A real-time ledger that maintains global consistency for
              enterprise compliance and auditing protocols natively built-in.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
