"use client";

import { Shield } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/dashboard` },
      });
      if (error) throw error;
      router.push("/auth/sign-up-success");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 border-white/5 bg-secondary/30 backdrop-blur-xl shadow-2xl">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSignUp}>
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center mb-4">
                <div className="w-10 h-10 rounded-full border border-primary/20 bg-primary/10 flex items-center justify-center mb-2">
                  <div className="w-5 h-5 border-[3px] border-primary rounded-full animate-[pulse_2s_ease-in-out_infinite]" />
                </div>
                <h1 className="text-3xl font-sans font-bold text-primary tracking-tight">
                  Initialize Credentials
                </h1>
                <p className="text-muted-foreground font-mono text-xs uppercase tracking-widest text-balance">
                  Generate securing protocol credentials
                </p>
              </div>

              {error && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <Field>
                <FieldLabel
                  htmlFor="email"
                  className="text-muted-foreground font-mono text-sm"
                >
                  Identity Token
                </FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="operator@vault.co"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/50 focus:border-primary font-mono"
                />
              </Field>

              <Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field>
                    <FieldLabel
                      htmlFor="password"
                      className="text-muted-foreground font-mono text-sm"
                    >
                      Passphrase
                    </FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-black/40 border-white/10 text-white focus:border-primary font-mono"
                    />
                  </Field>
                  <Field>
                    <FieldLabel
                      htmlFor="confirm-password"
                      className="text-muted-foreground font-mono text-sm"
                    >
                      Confirm
                    </FieldLabel>
                    <Input
                      id="confirm-password"
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="bg-black/40 border-white/10 text-white focus:border-primary font-mono"
                    />
                  </Field>
                </div>
                <p className="text-[10px] text-muted-foreground font-mono mt-1 uppercase tracking-widest">
                  Minimum 8 characters required
                </p>
              </Field>

              <Field>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-semibold uppercase tracking-widest rounded-full h-11 transition-all shadow-[0_0_15px_rgba(191,175,76,0.1)] hover:scale-[1.02]"
                  disabled={isLoading}
                >
                  {isLoading ? "Generating Keys..." : "Establish Identity"}
                </Button>
              </Field>

              <p className="text-center font-mono text-xs text-muted-foreground mt-4">
                Already established?{" "}
                <Link
                  href="/login"
                  className="text-primary hover:underline underline-offset-4"
                >
                  Sign in
                </Link>
              </p>
            </FieldGroup>
          </form>

          {/* Right panel */}
          <div className="relative hidden md:flex flex-col items-center justify-center bg-black p-8 overflow-hidden border-l border-white/5">
            <div className="absolute inset-0 bg-primary/5 mix-blend-screen opacity-50 z-10" />
            <img
              src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1200&auto=format&fit=crop"
              alt="Cryptographic Vault"
              className="absolute inset-0 h-full w-full object-cover grayscale opacity-20 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/90 z-20" />
            <div className="relative z-30 text-center flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center p-4">
                <Shield className="w-full h-full text-primary" />
              </div>
              <h2 className="text-3xl font-sans font-bold text-primary tracking-tight">
                CipherWeave
              </h2>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed max-w-xs">
                Zero-Knowledge architecture for stealth provenance generation.
              </p>
              <div className="mt-8 space-y-2 text-left w-full">
                {[
                  "No payload restrictions",
                  "AES-256 Protocol",
                  "Audio, PDF, Images",
                ].map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2 text-muted-foreground font-mono text-xs"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <p className="text-center font-mono text-xs text-muted-foreground/60 max-w-sm mx-auto">
        By initializing, you acknowledge the{" "}
        <a href="#" className="underline hover:text-primary">
          Vault Protocol
        </a>{" "}
        and{" "}
        <a href="#" className="underline hover:text-primary">
          Security Terms
        </a>
        .
      </p>
    </div>
  );
}
