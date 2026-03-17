"use client";
import { useAuth } from "@/contexts/auth-context";
import { GitBranch, Users, Code, Activity, TrendingUp, TrendingDown, Minus, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
// ── localStorage key used by the checklist page ──────────────────────────────
const CHECKLIST_KEY = "checklistTasks";
const TOTAL_TASKS = 7;
function getChecklistCompletedCount() {
    if (typeof window === "undefined")
        return 4;
    try {
        const raw = localStorage.getItem(CHECKLIST_KEY);
        if (!raw)
            return 4; // default: 4 pre-completed tasks
        const tasks = JSON.parse(raw);
        return tasks.filter(t => t.completed).length;
    }
    catch {
        return 4;
    }
}
function getWeeklyCommits() {
    if (typeof window === "undefined")
        return 92;
    try {
        return parseInt(localStorage.getItem("weeklyCommits") || "92", 10);
    }
    catch {
        return 92;
    }
}
function Sparkline({ data, trend }) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const height = 32;
    const width = 80;
    const points = data
        .map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * height}`)
        .join(" ");
    const stroke = trend === "up" ? "#2DD4BF" : trend === "down" ? "#EF4444" : "#6B7280";
    return (<svg width={width} height={height} className="overflow-visible">
      <polyline points={points} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>);
}
const getTrendIcon = (trend) => {
    if (trend === "up")
        return <TrendingUp className="h-3.5 w-3.5"/>;
    if (trend === "down")
        return <TrendingDown className="h-3.5 w-3.5"/>;
    return <Minus className="h-3.5 w-3.5"/>;
};
const getTrendColor = (trend) => {
    if (trend === "up")
        return "text-primary";
    if (trend === "down")
        return "text-destructive";
    return "text-muted-foreground";
};
export function StatsCards() {
    const { user } = useAuth();
    const techCount = user?.tech_stack?.length ?? 10;
    const reposCount = 24;
    const weeklyCommits = getWeeklyCommits();
    const completedTasks = getChecklistCompletedCount();
    const onboardingPct = Math.round((completedTasks / TOTAL_TASKS) * 100);
    // Skill score derived from onboarding progress + tech stack depth
    const skillScore = Math.min(100, 72 + Math.round(onboardingPct * 0.1) + Math.min(techCount * 1.5, 15));
    const stats = [
        {
            label: "Repositories Analyzed",
            value: String(reposCount),
            change: "+3 this week",
            trend: "up",
            icon: GitBranch,
            href: "/repository",
            sparklineData: [12, 14, 18, 15, 21, 19, reposCount],
        },
        {
            label: "Developer Skill Score",
            value: String(Math.round(skillScore)),
            subValue: "/100",
            change: `Based on ${onboardingPct}% onboarding`,
            trend: "up",
            icon: Users,
            href: "/evaluation",
            sparklineData: [72, 74, 78, 80, 82, 85, Math.round(skillScore)],
        },
        {
            label: "Technologies Detected",
            value: String(techCount > 5 ? 144 + techCount : 156),
            change: user?.tech_stack?.length
                ? `${techCount} in your stack`
                : "Across all repos",
            trend: "neutral",
            icon: Code,
            href: "/repository",
            sparklineData: [140, 142, 145, 150, 152, 155, 156],
        },
        {
            label: "Weekly Commits",
            value: String(weeklyCommits),
            change: "-8 from last week",
            trend: "down",
            icon: Activity,
            href: "/reports",
            sparklineData: [100, 95, 88, 92, 98, 85, weeklyCommits],
        },
    ];
    return (<div className="grid grid-cols-12 gap-4">
      {stats.map(stat => (<Link key={stat.label} href={stat.href} className="col-span-12 sm:col-span-6 xl:col-span-3 group">
          <Card className="relative overflow-hidden border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-xl hover:shadow-primary/10 h-full">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground truncate">{stat.label}</p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <p className="text-3xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    {"subValue" in stat && stat.subValue && (<span className="text-lg text-muted-foreground">{stat.subValue}</span>)}
                  </div>
                  <div className={`flex items-center gap-1.5 mt-2 text-xs font-medium ${getTrendColor(stat.trend)}`}>
                    {getTrendIcon(stat.trend)}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <stat.icon className="h-5 w-5 text-primary"/>
                  </div>
                  <Sparkline data={stat.sparklineData} trend={stat.trend}/>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <ArrowRight className="h-4 w-4 text-primary"/>
              </div>
            </CardContent>
          </Card>
        </Link>))}
    </div>);
}
