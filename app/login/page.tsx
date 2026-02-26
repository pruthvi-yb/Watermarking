import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Vault Access — CipherWeave",
  description: "Secure biometric and passphrase authentication",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-4 relative selection:bg-primary/30">
      <svg
        className="pointer-events-none fixed isolate z-50 opacity-[0.04] mix-blend-overlay w-full h-full"
        width="100%"
        height="100%"
      >
        <filter id="pedantic">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#pedantic)"></rect>
      </svg>
      <div className="w-full max-w-4xl relative z-10">
        <LoginForm />
      </div>
    </div>
  );
}
