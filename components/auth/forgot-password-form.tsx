"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/update-password`,
      });
      if (error) throw error;
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {success ? (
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
            </div>
            <CardTitle className="text-3xl font-sans font-bold text-primary tracking-tight">
              Signal Broadcasted
            </CardTitle>
            <CardDescription className="text-muted-foreground font-mono text-xs uppercase tracking-widest text-balance mt-2">
              Password reset link sent
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <p className="font-mono text-sm text-muted-foreground text-center">
              If an account exists for{" "}
              <span className="text-primary">{email}</span>, you&apos;ll receive
              a secure handshake link shortly.
            </p>
            <div className="mt-8 text-center font-mono">
              <Link
                href="/auth/login"
                className="text-xs text-primary hover:text-primary/80 underline underline-offset-4"
              >
                Cancel and return
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-white/5 bg-secondary/30 backdrop-blur-xl shadow-2xl p-6 md:p-8 rounded-[2rem]">
          <CardHeader className="text-center p-0 mb-6">
            <div className="flex flex-col items-center gap-2 text-center mb-4">
              <div className="w-10 h-10 rounded-full border border-primary/20 bg-primary/10 flex items-center justify-center mb-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-primary animate-pulse"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                  />
                </svg>
              </div>
              <CardTitle className="text-3xl font-sans font-bold text-primary tracking-tight">
                Reset Handshake
              </CardTitle>
              <CardDescription className="text-muted-foreground font-mono text-xs uppercase tracking-widest text-balance mt-2">
                Protocol recovery via email
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <form
              onSubmit={handleForgotPassword}
              className="flex flex-col gap-4"
            >
              <div className="grid gap-2 mb-2">
                <Label
                  htmlFor="email"
                  className="text-muted-foreground font-mono text-sm"
                >
                  Identity Token
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="operator@vault.co"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/50 focus:border-primary font-mono"
                />
              </div>
              {error && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-semibold uppercase tracking-widest rounded-full h-11 transition-all shadow-[0_0_15px_rgba(191,175,76,0.1)] hover:scale-[1.02] mt-4"
                disabled={isLoading}
              >
                {isLoading ? "Broadcasting..." : "Broadcast Signal"}
              </Button>
              <div className="text-center font-mono text-xs text-muted-foreground mt-4">
                Remembered it?{" "}
                <Link
                  href="/auth/login"
                  className="text-primary hover:underline underline-offset-4"
                >
                  Sign in
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
