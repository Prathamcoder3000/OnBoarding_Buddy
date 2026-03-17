"use client";
import { useAuth } from "@/contexts/auth-context";
import { Sidebar } from "./sidebar";
import { TopNav } from "./top-nav";
import { Sparkles } from "lucide-react";
/** Full-screen auth loading screen shown while the session is being hydrated */
function AuthLoader() {
    return (<div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-background">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary animate-pulse">
        <Sparkles className="h-7 w-7 text-primary-foreground"/>
      </div>
      <div className="flex flex-col items-center gap-1">
        <p className="text-sm font-medium text-foreground">Onboarding Buddy</p>
        <p className="text-xs text-muted-foreground">Loading your workspace…</p>
      </div>
      {/* Spinner dots */}
      <div className="flex gap-1.5 mt-1">
        {[0, 150, 300].map(delay => (<span key={delay} className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: `${delay}ms` }}/>))}
      </div>
    </div>);
}
/** Unauthenticated state — silent, route guard in auth-context handles redirect */
function AuthRedirecting() {
    return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">Redirecting to login…</p>
    </div>);
}
export function AppLayout({ children }) {
    const { isLoading, user } = useAuth();
    // While hydrating the session, show a branded loading screen so the
    // protected content never flashes to unauthenticated users.
    if (isLoading)
        return <AuthLoader />;
    // Still no user after hydration — the route guard in AuthProvider is
    // running the redirect; show a minimal placeholder while it fires.
    if (!user)
        return <AuthRedirecting />;
    return (<div className="min-h-screen bg-background">
      <Sidebar />
      <div className="ml-64">
        <TopNav />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>);
}
