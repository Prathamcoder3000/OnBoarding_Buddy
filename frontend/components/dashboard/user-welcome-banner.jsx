"use client";
import { useAuth } from "@/contexts/auth-context";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles, Clock, Code2 } from "lucide-react";
function getInitials(name) {
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}
function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12)
        return "Good morning";
    if (hour < 17)
        return "Good afternoon";
    return "Good evening";
}
export function UserWelcomeBanner() {
    const { user } = useAuth();
    if (!user)
        return null;
    return (<header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      {/* Left: greeting + meta */}
      <div className="flex items-center gap-4">
        <Avatar className="h-12 w-12 ring-2 ring-primary/30 shrink-0">
          <AvatarFallback className="bg-primary text-primary-foreground text-base font-semibold">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {getGreeting()}, {user.name.split(" ")[0]}!
            </h1>
            <Sparkles className="h-5 w-5 text-primary shrink-0"/>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            Overview of your development analytics and project insights
          </p>
        </div>
      </div>

      {/* Right: developer meta badges */}
      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        {/* Role badge */}
        <Badge className="bg-primary/10 text-primary border-primary/20 gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary"/>
          {user.role}
        </Badge>

        {/* Experience */}
        {user.experience && (<Badge variant="outline" className="gap-1.5 text-muted-foreground border-border/60">
            <Clock className="h-3 w-3"/>
            {user.experience}
          </Badge>)}

        {/* Tech stack count */}
        {user.tech_stack && user.tech_stack.length > 0 && (<Badge variant="outline" className="gap-1.5 text-muted-foreground border-border/60">
            <Code2 className="h-3 w-3"/>
            {user.tech_stack.length} technologies
          </Badge>)}
      </div>

      {/* Tech stack pill row (below on mobile, subtle) */}
      {user.tech_stack && user.tech_stack.length > 0 && (<div className="sm:hidden flex flex-wrap gap-1.5 mt-1">
          {user.tech_stack.map(t => (<span key={t} className="rounded-full bg-muted/60 border border-border/40 px-2.5 py-0.5 text-[11px] text-muted-foreground">
              {t}
            </span>))}
        </div>)}
    </header>);
}
