import { Fingerprint, Lock, Shield } from "lucide-react";

export const metadata = {
  title: "How It Works — CipherWeave",
  description: "Understanding the enterprise steganography protocol",
};

export default function HowItWorksPage() {
  const steps = [
    {
      step: "01",
      title: "Embed Signature",
      desc: "Upload local media, or connect CI pipelines via our REST API. We inject the cryptographic signature invisibly into the pixel or binary structures without altering the perceived quality.",
      icon: Fingerprint,
    },
    {
      step: "02",
      title: "Encrypt & Distribute",
      desc: "Sensors encode AES-256 signatures through multi-channel redundancy. This ensures indestructible survival rates even if the media is cropped, compressed, or transcoded multiple times.",
      icon: Lock,
    },
    {
      step: "03",
      title: "Verify Origin",
      desc: "Extract exactly and verify the cryptographically signed ledger for absolute truth of digital provenance. Establish a complete zero-trust verification system for all company assets.",
      icon: Shield,
    },
  ];

  return (
    <div className="bg-black text-foreground min-h-screen pt-32 pb-24 relative selection:bg-primary/30 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-12 md:px-24 relative z-10">
        <div className="mb-24 text-center">
          <h3 className="text-primary font-mono text-sm uppercase tracking-widest mb-4">
            Steganography Protocol
          </h3>
          <h1 className="text-5xl md:text-7xl font-sans font-bold tracking-tight mb-8">
            How It Works
          </h1>
          <p className="max-w-2xl mx-auto text-lg font-mono text-muted-foreground">
            A three-step process to secure digital material via invisible,
            immutable ledger injection.
          </p>
        </div>

        <div className="flex flex-col gap-24">
          {steps.map((item, i) => (
            <div
              key={item.step}
              className={`flex flex-col ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } items-center gap-12 md:gap-24`}
            >
              <div className="flex-1 w-full">
                <div className="w-full aspect-square md:aspect-video bg-zinc-900/50 rounded-3xl border border-white/10 flex items-center justify-center relative overflow-hidden group hover:border-primary/30 transition-colors duration-500">
                  <item.icon className="w-24 h-24 text-primary opacity-50 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent mix-blend-overlay" />
                </div>
              </div>
              <div className="flex-1 flex flex-col gap-6">
                <span className="font-mono text-primary text-2xl font-bold">
                  {item.step}
                </span>
                <h3 className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-lg font-mono text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
