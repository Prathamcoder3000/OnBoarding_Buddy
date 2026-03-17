"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { apiGet } from "@/lib/api";
const FALLBACK_TASKS = [
    { id: "1", title: "Setup company laptop", completed: true, category: "Equipment" },
    { id: "2", title: "Configure Google Workspace", completed: true, category: "Access" },
    { id: "3", title: "Join Slack & Notion", completed: true, category: "Communication" },
    { id: "4", title: "Enable GitHub MFA", completed: true, category: "Security" },
    { id: "5", title: "Install VPN", completed: false, category: "Security" },
    { id: "6", title: "Read engineering handbook", completed: false, category: "Training" },
    { id: "7", title: "Complete security training", completed: false, category: "Training" },
];
const ESTIMATED_TIMES = {
    "5": "15 min",
    "6": "30 min",
    "7": "45 min",
};
const CHECKLIST_KEY = "checklistTasks";
export function OnboardingProgress() {
    const [tasks, setTasks] = useState(FALLBACK_TASKS);
    // Hydrate from backend first, then localStorage
    useEffect(() => {
        const loadTasks = async () => {
            try {
                const data = await apiGet("/checklist");
                if (data.tasks && data.tasks.length > 0) {
                    setTasks(data.tasks.map((t) => ({
                        id: String(t.id),
                        title: t.task,
                        completed: t.done,
                        category: "Onboarding",
                    })));
                    return;
                }
            }
            catch { }
            // Fallback to localStorage
            const raw = localStorage.getItem(CHECKLIST_KEY);
            if (!raw)
                return;
            try {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0)
                    setTasks(parsed);
            }
            catch { }
        };
        loadTasks();
    }, []);
    const completedCount = tasks.filter(t => t.completed).length;
    const progressPercent = Math.round((completedCount / tasks.length) * 100);
    const nextTask = tasks.find(t => !t.completed);
    return (<Card className="border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-xl hover:shadow-primary/10 h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary"/>
            <CardTitle className="text-lg font-medium">Onboarding Progress</CardTitle>
          </div>
          <Link href="/checklist" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
            View all
            <ArrowRight className="h-3 w-3"/>
          </Link>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-5">
        {/* Progress bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Tasks Completed</span>
            <span className="text-sm font-semibold text-foreground">
              {completedCount} / {tasks.length}
            </span>
          </div>
          <div className="relative">
            <Progress value={progressPercent} className="h-2.5"/>
            <div className="absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-primary border-2 border-background transition-all" style={{ left: `calc(${progressPercent}% - 8px)` }}/>
          </div>
          <p className="text-xs text-muted-foreground">{progressPercent}% complete</p>
        </div>

        {/* Next task highlight */}
        {nextTask ? (<div className="rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs text-primary">
                <Clock className="h-3 w-3"/>
                <span className="font-medium">Up Next</span>
              </div>
              {ESTIMATED_TIMES[nextTask.id] && (<Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                  {ESTIMATED_TIMES[nextTask.id]}
                </Badge>)}
            </div>
            <p className="text-sm font-medium text-foreground">{nextTask.title}</p>
            <span className="text-xs text-muted-foreground">{nextTask.category}</span>
          </div>) : (<div className="rounded-xl bg-gradient-to-r from-green-500/10 to-primary/5 border border-green-500/20 p-4 text-center">
            <CheckCircle2 className="h-6 w-6 text-green-400 mx-auto mb-1"/>
            <p className="text-sm font-medium text-foreground">All tasks complete!</p>
            <p className="text-xs text-muted-foreground">Onboarding finished 🎉</p>
          </div>)}

        {/* Task list */}
        <div className="flex-1 space-y-2">
          {tasks.slice(0, 5).map(task => (<div key={task.id} className="flex items-center gap-3 p-2 rounded-lg transition-colors hover:bg-muted/30 group">
              {task.completed ? (<CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0"/>) : (<Circle className="h-4 w-4 text-muted-foreground flex-shrink-0 group-hover:text-primary/50 transition-colors"/>)}
              <span className={`text-sm flex-1 ${task.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
                {task.title}
              </span>
              <span className="text-[10px] text-muted-foreground/70 uppercase tracking-wide">
                {task.category}
              </span>
            </div>))}
          {tasks.length > 5 && (<Link href="/checklist" className="flex items-center gap-2 text-xs text-primary hover:underline pl-2 pt-1">
              +{tasks.length - 5} more tasks
              <ArrowRight className="h-3 w-3"/>
            </Link>)}
        </div>
      </CardContent>
    </Card>);
}
