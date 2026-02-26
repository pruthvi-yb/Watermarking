"use client";

import { useRouter } from "next/navigation";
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

export function UpdatePasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleUpdatePassword = async (e: React.FormEvent) => {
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
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      router.push("/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="border-white/5 bg-secondary/30 backdrop-blur-xl shadow-2xl p-6 md:p-8 rounded-[2rem]">
        <CardHeader className="text-center p-0 mb-6">
          <div className="flex flex-col items-center gap-2 text-center mb-4">
            <div className="w-10 h-10 rounded-full border border-primary/20 bg-primary/10 flex items-center justify-center mb-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-primary animate-spin-slow"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                />
              </svg>
            </div>
            <CardTitle className="text-3xl font-sans font-bold text-primary tracking-tight">
              Configure New Handshake
            </CardTitle>
            <CardDescription className="text-muted-foreground font-mono text-xs uppercase tracking-widest text-balance mt-2">
              Establish new secure passphrase
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <form onSubmit={handleUpdatePassword} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label
                htmlFor="password"
                className="text-muted-foreground font-mono text-sm"
              >
                New Passphrase
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Minimum 8 characters"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground/50 focus:border-primary font-mono"
              />
            </div>
            <div className="grid gap-2 mb-2">
              <Label
                htmlFor="confirm-password"
                className="text-muted-foreground font-mono text-sm"
              >
                Verify Passphrase
              </Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Repeat passphrase"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              {isLoading
                ? "Executing Handshake..."
                : "Commit Protocol Exchange"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
