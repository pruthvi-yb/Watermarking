import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Verify Identity — CipherWeave",
  description: "Confirm your email address to activate your Vault",
};

export default function SignUpSuccessPage() {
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
              <div className="w-10 h-10 rounded-full border border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center mb-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
              <CardTitle className="text-3xl font-sans font-bold text-white tracking-tight">
                Signal Broadcasted
              </CardTitle>
              <CardDescription className="text-muted-foreground font-mono text-xs uppercase tracking-widest text-balance mt-2">
                Protocol Verification Sent
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-0">
            <p className="font-mono text-sm text-muted-foreground text-center leading-relaxed">
              Click the link in your email to verify your identity and access
              your CipherWeave Vault.
            </p>
            <div className="rounded-lg bg-black/40 border border-white/5 p-4 mt-2">
              <p className="text-[10px] text-muted-foreground text-center uppercase tracking-widest">
                Didn&apos;t receive the email? Check your spam folder or{" "}
                <Link
                  href="/auth/sign-up"
                  className="text-primary hover:underline underline-offset-4"
                >
                  execute retry
                </Link>
                .
              </p>
            </div>
            <Link
              href="/login"
              className="text-center font-mono text-xs text-primary hover:underline underline-offset-4 mt-4"
            >
              Return to connection terminal
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
