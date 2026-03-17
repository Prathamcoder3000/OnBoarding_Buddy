"use client";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GitBranch, CheckCircle2, Sparkles, Users, ArrowRight, FileCode, Shield, Activity } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
// ── Static baseline events ────────────────────────────────────────────────────
const STATIC_EVENTS = [
    {
        id: 10,
        type: "repository",
        title: "PR #847 merged to main",
        description: "devsight-frontend: Add chart animations",
        time: "32 min",
        icon: GitBranch,
        color: "bg-blue-500/20 text-blue-400",
    },
    {
        id: 11,
        type: "ai",
        title: "AI analysis complete",
        description: "inference-engine scored 92/100",
        time: "4 hours",
        icon: Sparkles,
        color: "bg-purple-500/20 text-purple-400",
    },
    {
        id: 12,
        type: "evaluation",
        title: "Developer evaluation generated",
        description: "Skill assessment ready to review",
        time: "Yesterday",
        icon: Users,
        color: "bg-secondary/20 text-secondary",
    },
    {
        id: 13,
        type: "repository",
        title: "Code review approved",
        description: "api-gateway-v2 PR #156",
        time: "Yesterday",
        icon: FileCode,
        color: "bg-cyan-500/20 text-cyan-400",
    },
    {
        id: 14,
        type: "security",
        title: "Security scan passed",
        description: "0 vulnerabilities in 24 repos",
        time: "2 days",
        icon: Shield,
        color: "bg-green-500/20 text-green-400",
    },
];
// ── Build activity items from real data ───────────────────────────────────────
function buildDynamicEvents(userName, completedTasks) {
    const events = [];
    // Repository analyzed – from localStorage flag set by repository page
    const repoAnalyzed = typeof window !== "undefined"
        ? localStorage.getItem("lastAnalyzedRepo")
        : null;
    if (repoAnalyzed) {
        events.push({
            id: 1,
            type: "repository",
            title: "Repository analyzed",
            description: repoAnalyzed,
            time: "Recently",
            icon: GitBranch,
            color: "bg-blue-500/20 text-blue-400",
        });
    }
    // Most recently completed checklist task
    const lastCompleted = completedTasks
        .filter(t => t.completedAt)
        .sort((a, b) => (b.completedAt > a.completedAt ? 1 : -1))[0];
    if (lastCompleted) {
        events.push({
            id: 2,
            type: "checklist",
            title: "Checklist task completed",
            description: lastCompleted.title,
            time: "Today",
            icon: CheckCircle2,
            color: "bg-primary/20 text-primary",
        });
    }
    // Evaluation – from localStorage flag set by evaluation page
    const evalDone = typeof window !== "undefined"
        ? localStorage.getItem("lastEvaluation")
        : null;
    if (evalDone) {
        events.push({
            id: 3,
            type: "evaluation",
            title: "Developer evaluation generated",
            description: evalDone,
            time: "Recently",
            icon: Users,
            color: "bg-secondary/20 text-secondary",
        });
    }
    return events;
}
// ── Component ─────────────────────────────────────────────────────────────────
export function RecentActivity() {
    const { user } = useAuth();
    const [activities, setActivities] = useState(STATIC_EVENTS);
    useEffect(() => {
        // Read completed checklist tasks from localStorage
        let completedTasks = [];
        try {
            const raw = localStorage.getItem("checklistTasks");
            if (raw) {
                const all = JSON.parse(raw);
                completedTasks = all.filter((t) => t.completed);
            }
        }
        catch {
            // ignore
        }
        const dynamic = buildDynamicEvents(user?.name ?? "", completedTasks);
        // Merge: put dynamic events first, then fill with static ones to reach ~6
        const merged = [...dynamic, ...STATIC_EVENTS]
            .filter((item, index, self) => self.findIndex(i => i.id === item.id) === index)
            .slice(0, 6);
        setActivities(merged);
    }, [user]);
    return (<Card className="border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-xl hover:shadow-primary/10 h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary"/>
            <CardTitle className="text-lg font-medium">Recent Activity</CardTitle>
          </div>
          <Link href="/reports" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
            View all
            <ArrowRight className="h-3 w-3"/>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="relative flex flex-col gap-4">
          {/* Timeline line */}
          <div className="absolute left-[15px] top-4 bottom-4 w-px bg-gradient-to-b from-border via-border to-transparent"/>

          {activities.map(activity => (<div key={activity.id} className="relative flex gap-4 pl-12 py-3 rounded-lg transition-colors hover:bg-muted/20 group cursor-pointer">
              <div className={`absolute left-0 flex h-8 w-8 items-center justify-center rounded-full ${activity.color} border-2 border-background shadow-sm transition-transform group-hover:scale-110`}>
                <activity.icon className="h-4 w-4"/>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {activity.title}
                </p>
                <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
              </div>
              <span className="text-[10px] text-muted-foreground/70 flex-shrink-0 self-start pt-1">
                {activity.time}
              </span>
            </div>))}
        </div>
      </CardContent>
    </Card>);
}
