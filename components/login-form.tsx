import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center mb-4">
                <div className="w-10 h-10 rounded-full border border-primary/20 bg-primary/10 flex items-center justify-center mb-2">
                  <div className="w-5 h-5 border-[3px] border-primary rounded-full animate-[pulse_2s_ease-in-out_infinite]" />
                </div>
                <h1 className="text-3xl font-sans font-bold text-primary tracking-tight">
                  Access Vault
                </h1>
                <p className="text-muted-foreground font-mono text-xs uppercase tracking-widest text-balance">
                  Authentication protocol required
                </p>
              </div>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto text-sm underline-offset-2 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required />
              </Field>
              <Field>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-semibold uppercase tracking-widest rounded-full h-11 transition-all shadow-[0_0_15px_rgba(191,175,76,0.1)] hover:scale-[1.02]"
                >
                  Authenticate
                </Button>
              </Field>

              <FieldDescription className="text-center font-mono mt-4">
                No active clearance?{" "}
                <a
                  href="/auth/sign-up"
                  className="text-primary hover:underline underline-offset-4"
                >
                  Request Access
                </a>
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="bg-secondary/20 relative hidden md:block overflow-hidden border-l border-white/5">
            <div className="absolute inset-0 bg-primary/5 mix-blend-screen opacity-50 z-10" />
            <img
              src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1200&auto=format&fit=crop"
              alt="Cryptographic Vault"
              className="absolute inset-0 h-full w-full object-cover grayscale opacity-40 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/80 z-20" />
            <div className="absolute bottom-8 left-8 right-8 z-30 font-mono text-xs text-primary/80">
              <p className="mb-2">{">"} Establishing secure tunnel...</p>
              <p>{">"} Keys accepted. Vault ready.</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center font-mono text-xs text-muted-foreground/60 max-w-sm mx-auto">
        By authenticating, you acknowledge the{" "}
        <a href="#" className="underline hover:text-primary">
          Vault Protocol
        </a>{" "}
        and{" "}
        <a href="#" className="underline hover:text-primary">
          Security Terms
        </a>
        .
      </FieldDescription>
    </div>
  );
}
