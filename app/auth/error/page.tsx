import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Authentication Fault — CipherWeave",
  description: "Protocol validation encountered an anomaly",
};

export default function AuthErrorPage() {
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
      <div className="w-full max-w-md relative z-10">
        <Card className="border-white/5 bg-secondary/30 backdrop-blur-xl shadow-2xl p-6 md:p-8 rounded-[2rem]">
          <CardHeader className="text-center p-0 mb-6">
            <div className="flex flex-col items-center gap-2 text-center mb-4">
              <div className="w-10 h-10 rounded-full border border-red-500/20 bg-red-500/10 flex items-center justify-center mb-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-red-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                  />
                </svg>
              </div>
              <CardTitle className="text-3xl font-sans font-bold text-primary tracking-tight">
                Authentication Fault
              </CardTitle>
              <CardDescription className="text-muted-foreground font-mono text-xs uppercase tracking-widest text-balance mt-2">
                Verification Protocol Failed
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-0">
            <div className="rounded-lg bg-black/40 border border-red-500/20 p-4">
              <p className="font-mono text-sm text-red-400 text-center leading-relaxed">
                The handshake token may have expired or is invalid. Please
                restart the protocol.
              </p>
            </div>
            <div className="flex flex-col gap-4 mt-4">
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-semibold uppercase tracking-widest rounded-full transition-all shadow-[0_0_15px_rgba(191,175,76,0.1)] hover:scale-[1.02]"
              >
                Return to Login
              </Link>
              <Link
                href="/auth/forgot-password"
                className="text-center font-mono text-xs text-primary hover:underline underline-offset-4"
              >
                Request new tokens
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
