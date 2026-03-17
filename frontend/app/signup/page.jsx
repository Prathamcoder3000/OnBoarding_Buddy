"use client";
import { useState } from "react";
import { apiPost } from "@/lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, Eye, EyeOff, AlertCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
// ── Options ──────────────────────────────────────────────────────────────────
const ROLE_OPTIONS = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "DevOps Engineer",
    "Data Engineer",
    "AI/ML Engineer",
];
const EXPERIENCE_OPTIONS = [
    "0–1 Years",
    "1–3 Years",
    "3–5 Years",
    "5+ Years",
];
const TECH_STACK_OPTIONS = [
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "Java",
    "Go",
    "Docker",
    "Kubernetes",
    "MongoDB",
    "PostgreSQL",
];
// ── Component ─────────────────────────────────────────────────────────────────
export default function SignUpPage() {
    const router = useRouter();
    const { loginWithData } = useAuth();
    // Form state
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState("");
    const [experience, setExperience] = useState("");
    const [techStack, setTechStack] = useState([]);
    // UI state
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    // ── Tech Stack toggle ──────────────────────────────────────────────────────
    const toggleTech = (tech) => {
        setTechStack(prev => prev.includes(tech) ? prev.filter(t => t !== tech) : [...prev, tech]);
        setError(null);
    };
    // ── Submit ─────────────────────────────────────────────────────────────────
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        // Client-side validation
        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }
        if (!role) {
            setError("Please select your role.");
            return;
        }
        if (!experience) {
            setError("Please select your experience level.");
            return;
        }
        if (techStack.length === 0) {
            setError("Please select at least one technology from your tech stack.");
            return;
        }
        setIsLoading(true);
        // Simulate API round-trip
        await new Promise(resolve => setTimeout(resolve, 900));
        const userData = {
            name: name.trim(),
            email: email.toLowerCase().trim(),
            id: `user-${Date.now()}`,
            role,
            experience,
            tech_stack: techStack,
        };
        // Persist account so it survives future login sessions
        try {
            const existing = JSON.parse(localStorage.getItem("signupAccounts") || "{}");
            existing[userData.email] = { ...userData, password };
            localStorage.setItem("signupAccounts", JSON.stringify(existing));
        }
        catch {
            // non-critical
        }
        loginWithData(userData);
        // Sync profile to backend — initializes persona + checklist
        try {
            const backendRes = await apiPost("/profile", {
                name: userData.name,
                role: userData.role,
                experience: userData.experience,
                tech_stack: techStack.join(", "),
            });
            // Store backend-generated checklist so dashboard/checklist pages use it
            if (backendRes.checklist) {
                const mapped = backendRes.checklist.map((t) => ({
                    id: String(t.id),
                    title: t.task,
                    description: t.task,
                    completed: t.done,
                    category: "Onboarding",
                }));
                localStorage.setItem("checklistTasks", JSON.stringify(mapped));
            }
            if (backendRes.welcome_message) {
                localStorage.setItem("welcomeMessage", backendRes.welcome_message);
            }
        }
        catch (err) {
            console.warn("Backend profile sync failed (non-blocking):", err);
        }
        router.push("/dashboard");
    };
    return (<div className="relative min-h-screen flex items-center justify-center bg-background p-4 py-8">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl"/>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl"/>
      </div>

      <Card className="relative w-full max-w-xl border-border/50 bg-card/95 backdrop-blur shadow-xl">
        <CardHeader className="space-y-3 text-center pb-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg">
            <Sparkles className="h-7 w-7 text-primary-foreground"/>
          </div>
          <div>
            <CardTitle className="text-2xl font-semibold">Create your account</CardTitle>
            <CardDescription className="mt-1">
              Join Onboarding Buddy and start your developer journey
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error Banner */}
            {error && (<div className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5">
                <AlertCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0"/>
                <p className="text-xs text-destructive leading-relaxed">{error}</p>
              </div>)}

            {/* ── Row 1: Full Name ── */}
            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name <span className="text-destructive">*</span></Label>
              <Input id="name" type="text" placeholder="John Doe" value={name} onChange={e => { setName(e.target.value); setError(null); }} className="bg-muted/50" autoComplete="name" required disabled={isLoading}/>
            </div>

            {/* ── Row 2: Email ── */}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email <span className="text-destructive">*</span></Label>
              <Input id="email" type="email" placeholder="name@company.com" value={email} onChange={e => { setEmail(e.target.value); setError(null); }} className="bg-muted/50" autoComplete="email" required disabled={isLoading}/>
            </div>

            {/* ── Row 3: Password ── */}
            <div className="space-y-1.5">
              <Label htmlFor="password">Password <span className="text-destructive">*</span></Label>
              <div className="relative">
                <Input id="password" type={showPassword ? "text" : "password"} placeholder="Minimum 8 characters" value={password} onChange={e => { setPassword(e.target.value); setError(null); }} className="bg-muted/50 pr-10" autoComplete="new-password" required disabled={isLoading}/>
                <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-foreground" onClick={() => setShowPassword(v => !v)} tabIndex={-1}>
                  {showPassword ? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
                </Button>
              </div>
              {/* Password strength dots */}
              <div className="flex gap-1 mt-1.5">
                {[8, 12, 16].map((len, i) => (<div key={len} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${password.length >= len
                ? i === 0 ? "bg-yellow-500" : i === 1 ? "bg-primary" : "bg-green-500"
                : "bg-muted"}`}/>))}
              </div>
              <p className="text-xs text-muted-foreground">Must be at least 8 characters</p>
            </div>

            {/* ── Row 4: Role + Experience (side‑by‑side on sm+) ── */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="role">Role <span className="text-destructive">*</span></Label>
                <Select value={role} onValueChange={v => { setRole(v); setError(null); }} disabled={isLoading}>
                  <SelectTrigger id="role" className="bg-muted/50">
                    <SelectValue placeholder="Select your role"/>
                  </SelectTrigger>
                  <SelectContent>
                    {ROLE_OPTIONS.map(opt => (<SelectItem key={opt} value={opt}>{opt}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="experience">Experience <span className="text-destructive">*</span></Label>
                <Select value={experience} onValueChange={v => { setExperience(v); setError(null); }} disabled={isLoading}>
                  <SelectTrigger id="experience" className="bg-muted/50">
                    <SelectValue placeholder="Years of experience"/>
                  </SelectTrigger>
                  <SelectContent>
                    {EXPERIENCE_OPTIONS.map(opt => (<SelectItem key={opt} value={opt}>{opt}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* ── Row 5: Tech Stack multi-select ── */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>
                  Tech Stack <span className="text-destructive">*</span>
                </Label>
                {techStack.length > 0 && (<span className="text-xs text-primary font-medium">
                    {techStack.length} selected
                  </span>)}
              </div>
              <div className="flex flex-wrap gap-2">
                {TECH_STACK_OPTIONS.map(tech => {
            const selected = techStack.includes(tech);
            return (<button key={tech} type="button" onClick={() => toggleTech(tech)} disabled={isLoading} className={`
                        inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium
                        transition-all duration-150 cursor-pointer select-none
                        ${selected
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border/60 bg-muted/30 text-muted-foreground hover:border-primary/40 hover:text-foreground"}
                      `}>
                      {selected && <Check className="h-3 w-3"/>}
                      {tech}
                    </button>);
        })}
              </div>
              {techStack.length > 0 && (<div className="flex flex-wrap gap-1.5 pt-1">
                  {techStack.map(t => (<Badge key={t} variant="secondary" className="text-xs gap-1 pr-1">
                      {t}
                      <button type="button" onClick={() => toggleTech(t)} className="ml-0.5 rounded-full hover:text-destructive transition-colors" aria-label={`Remove ${t}`}>
                        ×
                      </button>
                    </Badge>))}
                </div>)}
            </div>

            {/* ── Submit ── */}
            <Button type="submit" className="w-full mt-1" disabled={isLoading}>
              {isLoading ? (<span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin"/>
                  Creating account…
                </span>) : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>);
}
