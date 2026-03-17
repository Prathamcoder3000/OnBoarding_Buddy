"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, Eye, EyeOff, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";
import { useAuth } from "@/contexts/auth-context";
// Demo credentials that are pre-filled for easy testing
const DEMO_EMAIL = "admin@devsight.ai";
const DEMO_PASSWORD = "devsight123";
export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);
        const result = await login(email, password);
        if (result.success) {
            router.push("/dashboard");
        }
        else {
            setError(result.error ?? "Login failed. Please try again.");
            setIsLoading(false);
        }
    };
    const fillDemo = () => {
        setEmail(DEMO_EMAIL);
        setPassword(DEMO_PASSWORD);
        setError(null);
    };
    return (<div className="relative min-h-screen flex items-center justify-center bg-background p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl"/>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl"/>
      </div>

      <div className="relative w-full max-w-md space-y-4">
        {/* Demo credentials hint */}
        <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 cursor-pointer hover:bg-primary/10 transition-colors" onClick={fillDemo} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && fillDemo()} aria-label="Fill demo credentials">
          <Sparkles className="h-4 w-4 text-primary mt-0.5 shrink-0"/>
          <div>
            <p className="text-xs font-medium text-primary">Demo Account — click to fill</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {DEMO_EMAIL} / {DEMO_PASSWORD}
            </p>
          </div>
        </div>

        <Card className="border-border/50 bg-card/95 backdrop-blur shadow-xl">
          <CardHeader className="space-y-4 text-center pb-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg">
              <Sparkles className="h-7 w-7 text-primary-foreground"/>
            </div>
            <div>
              <CardTitle className="text-2xl font-semibold">Welcome back</CardTitle>
              <CardDescription className="mt-1">Sign in to your Onboarding Buddy account</CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Error banner */}
              {error && (<div className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5">
                  <AlertCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0"/>
                  <p className="text-xs text-destructive leading-relaxed">{error}</p>
                </div>)}

              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input id="email" type="email" placeholder="name@company.com" value={email} onChange={e => { setEmail(e.target.value); setError(null); }} className="bg-muted/50" autoComplete="email" required disabled={isLoading}/>
                </Field>

                <Field>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <span className="text-xs text-muted-foreground">
                      Forgot password?
                    </span>
                  </div>
                  <div className="relative">
                    <Input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={e => { setPassword(e.target.value); setError(null); }} className="bg-muted/50 pr-10" autoComplete="current-password" required disabled={isLoading}/>
                    <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground" onClick={() => setShowPassword(v => !v)} tabIndex={-1}>
                      {showPassword ? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
                    </Button>
                  </div>
                </Field>
              </FieldGroup>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (<span className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin"/>
                    Signing in…
                  </span>) : "Sign in"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {"Don't have an account? "}
              <Link href="/signup" className="text-primary hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>);
}
