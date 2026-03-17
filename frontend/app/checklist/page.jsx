"use client";
import { useState, useEffect } from "react";
import { apiGet, apiPost } from "@/lib/api";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Laptop, Shield, MessageSquare, FileText, Wifi, BookOpen, Layers, Sparkles } from "lucide-react";
const initialTasks = [
    {
        id: "1",
        title: "Setup company laptop",
        description: "Install Homebrew, Node.js 20, Python 3.12, and Docker Desktop",
        completed: true,
        completedAt: "2026-03-10T09:15:00.000Z",
        icon: Laptop,
        category: "Equipment",
    },
    {
        id: "2",
        title: "Configure Google Workspace",
        description: "Set up company email, calendar, and enable single sign-on",
        completed: true,
        completedAt: "2026-03-10T10:30:00.000Z",
        icon: MessageSquare,
        category: "Access",
    },
    {
        id: "3",
        title: "Join Slack & Notion",
        description: "Join #engineering, #devops, #random and get Notion access",
        completed: true,
        completedAt: "2026-03-10T11:45:00.000Z",
        icon: MessageSquare,
        category: "Communication",
    },
    {
        id: "4",
        title: "Enable GitHub MFA",
        description: "Configure 2FA, add SSH keys, and join devsight-ai organization",
        completed: true,
        completedAt: "2026-03-11T19:41:00.000Z",
        icon: Shield,
        category: "Security",
    },
    {
        id: "5",
        title: "Install VPN",
        description: "Configure Zero Trust network access for production environments",
        completed: false,
        icon: Wifi,
        category: "Security",
    },
    {
        id: "6",
        title: "Read engineering handbook",
        description: "Read code review guidelines, PR templates, and deployment docs",
        completed: false,
        icon: BookOpen,
        category: "Training",
    },
    {
        id: "7",
        title: "Complete security training",
        description: "Finish 45-min mandatory security awareness certification",
        completed: false,
        icon: FileText,
        category: "Training",
    },
];
export default function ChecklistPage() {
    const [tasks, setTasks] = useState(initialTasks);
    const [mounted, setMounted] = useState(false);
    const [activeCategory, setActiveCategory] = useState("All");
    // Load from backend, fallback to localStorage
    useEffect(() => {
        setMounted(true);
        const loadTasks = async () => {
            try {
                const data = await apiGet("/checklist");
                if (data.tasks && data.tasks.length > 0) {
                    const mapped = data.tasks.map((t, idx) => ({
                        id: String(t.id),
                        title: t.task,
                        description: t.task,
                        completed: t.done,
                        category: "Onboarding",
                        icon: initialTasks[idx % initialTasks.length]?.icon ?? initialTasks[0].icon,
                    }));
                    setTasks(mapped);
                    // Also sync to localStorage for dashboard widgets
                    const serialisable = mapped.map(({ icon: _icon, ...rest }) => rest);
                    localStorage.setItem('checklistTasks', JSON.stringify(serialisable));
                    return;
                }
            }
            catch (err) {
                console.warn("Backend checklist fetch failed, using local:", err);
            }
            // Fallback to localStorage
            const saved = localStorage.getItem('checklistTasks');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    setTasks(parsed.map(t => ({
                        ...t,
                        icon: initialTasks.find(it => it.id === t.id)?.icon ?? initialTasks[0].icon,
                    })));
                }
                catch { }
            }
        };
        loadTasks();
    }, []);
    // Save to localStorage whenever tasks change
    useEffect(() => {
        if (!mounted)
            return;
        const serialisable = tasks.map(({ icon: _icon, ...rest }) => rest);
        localStorage.setItem('checklistTasks', JSON.stringify(serialisable));
        window.dispatchEvent(new Event("storage"));
    }, [tasks, mounted]);
    if (!mounted) {
        return (<AppLayout>
        <div className="flex h-[calc(100vh-8rem)] items-center justify-center">
          <p className="text-muted-foreground">Loading checklist...</p>
        </div>
      </AppLayout>);
    }
    const completedCount = tasks.filter(t => t.completed).length;
    const progressPercent = Math.round((completedCount / tasks.length) * 100);
    const toggleTask = (taskId) => {
        setTasks(prev => prev.map(task => {
            if (task.id === taskId) {
                const newCompleted = !task.completed;
                // Sync completion to backend (fire-and-forget)
                if (newCompleted) {
                    apiPost("/checklist/complete", { task_id: parseInt(taskId) }).catch(err => console.warn("Backend task complete failed:", err));
                }
                return {
                    ...task,
                    completed: newCompleted,
                    completedAt: newCompleted ? new Date().toISOString() : undefined
                };
            }
            return task;
        }));
    };
    const formatTime = (isoString) => {
        if (!isoString)
            return "";
        const d = new Date(isoString);
        if (isNaN(d.getTime()))
            return isoString; // fallback
        return d.toLocaleString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        });
    };
    const categories = ["All", ...Array.from(new Set(tasks.map(t => t.category)))];
    const pendingTasks = tasks.filter(t => !t.completed);
    const completedTasks = tasks.filter(t => t.completed);
    const filteredPending = pendingTasks.filter(t => activeCategory === "All" || t.category === activeCategory);
    const filteredCompleted = completedTasks.filter(t => activeCategory === "All" || t.category === activeCategory);
    const nextRecommendation = pendingTasks[0];
    return (<AppLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Developer Onboarding Checklist</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track and complete mandatory setup events and organizational training
          </p>
        </div>

        {/* Header KPI Card */}
        <Card className="border-border/50 bg-card/60 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"/>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-background border-4 border-primary shadow-[0_0_15px_rgba(45,212,191,0.2)]">
                <span className="text-xl font-bold text-foreground">{progressPercent}%</span>
              </div>
              <div className="flex-1 text-center sm:text-left w-full">
                <h2 className="text-lg font-semibold text-foreground">Onboarding Progress</h2>
                <div className="flex items-center justify-between sm:justify-start gap-4 mt-2">
                  <p className="text-sm text-muted-foreground font-medium">
                    {completedCount} of {tasks.length} tasks completed
                  </p>
                  {progressPercent === 100 ? (<Badge className="bg-emerald-500 text-white border-0 shadow-sm hidden sm:flex">
                      <CheckCircle2 className="h-3.5 w-3.5 mr-1"/>
                      Complete
                    </Badge>) : (<Badge variant="secondary" className="hidden sm:flex bg-primary/10 text-primary border-0">
                      <Clock className="h-3.5 w-3.5 mr-1"/>
                      In Progress
                    </Badge>)}
                </div>
                <Progress value={progressPercent} className="h-3 mt-4 bg-muted/60"/>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
           <Layers className="h-4 w-4 text-muted-foreground shrink-0 mr-1"/>
           {categories.map(cat => (<Button key={cat} variant={activeCategory === cat ? "default" : "outline"} className={`rounded-full h-8 px-4 text-xs shrink-0 transition-colors ${activeCategory === cat ? "shadow-md" : "bg-card/50 text-muted-foreground hover:bg-muted/80 border-border/60"}`} onClick={() => setActiveCategory(cat)}>
               {cat}
             </Button>))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Column: Pending & Recommendation */}
          <div className="flex flex-col gap-6">
            
            {/* Next Recommendation Highlight */}
            {nextRecommendation && activeCategory === "All" && (<Card className="border-primary/40 bg-gradient-to-br from-primary/10 to-primary/5 shadow-sm overflow-hidden relative group">
                 <div className="absolute top-0 left-0 w-1.5 h-full bg-primary"/>
                 <CardContent className="p-6">
                   <div className="flex items-start gap-4">
                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-background border border-primary/20 text-primary mt-1 shadow-sm">
                       <nextRecommendation.icon className="h-5 w-5"/>
                     </div>
                     <div className="flex-1 min-w-0 pr-4">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                           <Sparkles className="h-3 w-3"/> Recommended Priority Action
                        </p>
                        <h3 className="text-lg font-semibold text-foreground leading-tight">
                           {nextRecommendation.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1.5 leading-snug">
                           {nextRecommendation.description}
                        </p>
                     </div>
                     <div className="shrink-0 flex items-center">
                        <Checkbox id={`rec-${nextRecommendation.id}`} checked={nextRecommendation.completed} onCheckedChange={() => toggleTask(nextRecommendation.id)} className="h-6 w-6 rounded-md border-primary/40 data-[state=checked]:bg-primary mt-1"/>
                     </div>
                   </div>
                 </CardContent>
               </Card>)}

            {/* Pending Tasks Map */}
            <Card className="border-border/50 bg-card/40 shadow-sm flex-1">
              <CardHeader className="pb-3 border-b border-border/40">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium">Pending Tasks</CardTitle>
                  <Badge variant="secondary" className="bg-muted text-muted-foreground border-border/40">
                     {filteredPending.length} remaining
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4 p-0">
                {filteredPending.length === 0 ? (<div className="flex flex-col items-center justify-center py-10 text-center px-4">
                    <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-3">
                       <CheckCircle2 className="h-6 w-6 text-emerald-500"/>
                    </div>
                    <p className="text-foreground font-medium">All tasks cleared!</p>
                    <p className="text-sm text-muted-foreground max-w-[250px] mt-1">
                      {activeCategory === "All" ? "Incredible work completing your entire onboarding payload." : `You've finished all tasks inside the ${activeCategory} category.`}
                    </p>
                  </div>) : (<div className="divide-y divide-border/30">
                    {filteredPending.map((task) => {
                if (task.id === nextRecommendation?.id && activeCategory === "All")
                    return null; // Skips recommendation duplicate mapping if showing All
                return (<div key={task.id} className="flex items-start gap-4 p-4 sm:px-6 transition-colors hover:bg-muted/30 group/task">
                         <Checkbox id={`pending-${task.id}`} checked={task.completed} onCheckedChange={() => toggleTask(task.id)} className="mt-1 flex-shrink-0"/>
                         <div className="flex-1 min-w-0">
                           <label htmlFor={`pending-${task.id}`} className="text-sm font-semibold text-foreground cursor-pointer group-hover/task:text-primary transition-colors block">
                             {task.title}
                           </label>
                           <p className="text-xs text-muted-foreground mt-1 leading-snug pr-4">{task.description}</p>
                           <Badge variant="outline" className="mt-2.5 text-[10px] uppercase font-semibold text-muted-foreground border-border/60 bg-background/50">
                             {task.category}
                           </Badge>
                         </div>
                         <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background border border-border/40 shrink-0 shadow-sm">
                           {task.icon && <task.icon className="h-4 w-4 text-muted-foreground"/>}
                         </div>
                       </div>);
            })}
                  </div>)}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Completed Tasks */}
          <div className="flex flex-col h-full">
            <Card className="border-border/50 bg-card/40 shadow-sm flex-1">
              <CardHeader className="pb-3 border-b border-border/40">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium">Completed Log</CardTitle>
                  <Badge variant="outline" className="border-border/60 bg-background/50 text-muted-foreground">
                     {filteredCompleted.length} done
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0 p-0">
                {filteredCompleted.length === 0 ? (<div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="h-12 w-12 rounded-full bg-muted/50 flex items-center justify-center mb-3">
                       <Clock className="h-6 w-6 text-muted-foreground/50"/>
                    </div>
                    <p className="text-foreground font-medium">History empty</p>
                    <p className="text-sm text-muted-foreground mt-1">Start resolving tasks to see them tracked here.</p>
                  </div>) : (<div className="divide-y divide-border/30">
                    {filteredCompleted.map((task) => (<div key={task.id} className="flex items-start gap-4 p-4 sm:px-6 bg-card/20">
                        <Checkbox id={`completed-${task.id}`} checked={task.completed} onCheckedChange={() => toggleTask(task.id)} className="mt-1 transition-all data-[state=checked]:bg-muted-foreground data-[state=checked]:border-muted-foreground"/>
                        <div className="flex-1 min-w-0 opacity-70 transition-opacity hover:opacity-100 group">
                          <label htmlFor={`completed-${task.id}`} className="text-sm font-medium text-foreground line-through cursor-pointer decoration-muted-foreground/50 block">
                            {task.title}
                          </label>
                          {task.completedAt && (<p className="text-[11px] text-muted-foreground font-medium mt-1.5 flex items-center gap-1.5 transition-colors group-hover:text-primary">
                              <CheckCircle2 className="h-3 w-3"/>
                              {formatTime(task.completedAt)}
                            </p>)}
                        </div>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-background border border-border/40 shrink-0 opacity-50">
                          {task.icon && <task.icon className="h-3.5 w-3.5 text-muted-foreground"/>}
                        </div>
                      </div>))}
                  </div>)}
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </AppLayout>);
}
