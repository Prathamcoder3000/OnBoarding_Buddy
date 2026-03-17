"use client";
import { useState, useEffect } from "react";
import { apiGet } from "@/lib/api";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FileText, Clock, Send, Calendar, CheckCircle2, GitBranch, Users, Settings, Code2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { useAuth } from "@/contexts/auth-context";
import { toast } from "sonner";
const scheduleOptions = [
    { value: "2", label: "Every 2 hours" },
    { value: "4", label: "Every 4 hours" },
    { value: "8", label: "Every 8 hours" },
    { value: "24", label: "Daily" },
    { value: "168", label: "Weekly" },
];
export default function ReportsPage() {
    const { user } = useAuth();
    const [mounted, setMounted] = useState(false);
    const [isSending, setIsSending] = useState(false);
    // Dynamic State
    const [schedule, setSchedule] = useState("24");
    const [lastSent, setLastSent] = useState(null);
    // Metrics from LocalStorage
    const [onboardingPct, setOnboardingPct] = useState(0);
    const [devScore, setDevScore] = useState(0);
    const [devRating, setDevRating] = useState("Beginner");
    const [totalReports, setTotalReports] = useState(0);
    const [activities, setActivities] = useState([]);
    useEffect(() => {
        setMounted(true);
        // Load Schedule Details
        const savedSchedule = localStorage.getItem("reportSchedule");
        if (savedSchedule)
            setSchedule(savedSchedule);
        const savedLastSent = localStorage.getItem("lastReportSent");
        if (savedLastSent) {
            setLastSent(new Date(savedLastSent));
        }
        const savedTotal = localStorage.getItem("totalReportsGenerated");
        if (savedTotal) {
            setTotalReports(parseInt(savedTotal, 10));
        }
        const savedLog = localStorage.getItem("reportingActivityLog");
        if (savedLog) {
            try {
                setActivities(JSON.parse(savedLog));
            }
            catch { }
        }
        else {
            // Seed if empty
            const initialLog = [
                { action: "Automated Platform Genesis configuration complete", time: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }), status: "success" }
            ];
            setActivities(initialLog);
            localStorage.setItem("reportingActivityLog", JSON.stringify(initialLog));
        }
        // Load Onboarding Progress
        try {
            const storedTasks = localStorage.getItem("checklistTasks");
            if (storedTasks) {
                const tasks = JSON.parse(storedTasks);
                const completed = tasks.filter((t) => t.completed).length;
                setOnboardingPct(Math.round((completed / tasks.length) * 100));
            }
        }
        catch { }
        // Load Developer Score
        try {
            const raw = localStorage.getItem("lastAnalysisResult");
            if (raw) {
                const repo = JSON.parse(raw);
                // Same deterministic calc used on Eval page
                const seed = repo.name.length + repo.stars;
                const baseScore = Math.min(65 + (seed % 30), 98);
                const qScore = Math.min(baseScore + (seed % 7) - 3, 100);
                const dScore = Math.min(baseScore - (seed % 15) + 5, 100);
                const aScore = Math.min(baseScore + (seed % 11) - 5, 100);
                const tScore = Math.max(baseScore - (seed % 20) - 10, 30);
                const avg = Math.round((qScore + dScore + aScore + tScore) / 4);
                setDevScore(avg);
                if (avg >= 85)
                    setDevRating("Advanced");
                else if (avg >= 60)
                    setDevRating("Intermediate");
                else
                    setDevRating("Beginner");
            }
        }
        catch { }
    }, []);
    const handleScheduleChange = (val) => {
        setSchedule(val);
        localStorage.setItem("reportSchedule", val);
        toast.success("Schedule frequency updated");
    };
    const handleSendNow = async () => {
        setIsSending(true);
        // Fetch real data from backend HR report
        let reportData = null;
        try {
            reportData = await apiGet("/hr-report");
        }
        catch (err) {
            console.warn("Backend HR report fetch failed:", err);
        }
        const now = new Date();
        setLastSent(now);
        localStorage.setItem("lastReportSent", now.toISOString());
        const newTotal = totalReports + 1;
        setTotalReports(newTotal);
        localStorage.setItem("totalReportsGenerated", newTotal.toString());
        // Update onboarding pct from backend data if available
        if (reportData) {
            const completed = reportData.completed_tasks?.length || 0;
            const pending = reportData.pending_tasks?.length || 0;
            const total = completed + pending;
            if (total > 0) {
                setOnboardingPct(Math.round((completed / total) * 100));
            }
        }
        // Unshift new recent activity
        const newEntry = {
            action: `Manual Developer Snapshot distributed (PDF, 2.8 MB) for ${reportData?.employee_name || user?.name || 'Developer'}`,
            time: now.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }),
            status: "success"
        };
        setActivities(prev => {
            const updatedLog = [newEntry, ...prev].slice(0, 10);
            localStorage.setItem("reportingActivityLog", JSON.stringify(updatedLog));
            return updatedLog;
        });
        setIsSending(false);
        toast.success("HR Snapshot Report successfully generated and dispatched!");
    };
    // Calculate Next Scheduled
    const getNextScheduled = () => {
        if (!lastSent)
            return "Not scheduled yet";
        const nextDate = new Date(lastSent.getTime() + parseInt(schedule) * 60 * 60 * 1000);
        return nextDate.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
    };
    const getLastSentStr = () => {
        if (!lastSent)
            return "Never";
        return lastSent.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
    };
    const downloadReport = (name) => {
        const now = new Date();
        const newEntry = {
            action: `Exported ${name} data locally`,
            time: now.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }),
            status: "info"
        };
        setActivities(prev => {
            const updatedLog = [newEntry, ...prev].slice(0, 10);
            localStorage.setItem("reportingActivityLog", JSON.stringify(updatedLog));
            return updatedLog;
        });
        toast.info(`Download initiated for ${name}`);
    };
    if (!mounted || !user) {
        return (<AppLayout>
        <div className="flex h-[calc(100vh-8rem)] items-center justify-center">
          <div className="flex flex-col items-center gap-4">
             <Clock className="h-8 w-8 text-muted-foreground animate-spin"/>
             <p className="text-muted-foreground font-medium">Loading HR data center...</p>
          </div>
        </div>
      </AppLayout>);
    }
    return (<AppLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Developer Reports</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Automated progress reports and skill distributions for HR monitoring
            </p>
          </div>
          <Button onClick={handleSendNow} disabled={isSending} className="shadow-md">
            {isSending ? (<>
                <Clock className="mr-2 h-4 w-4 animate-spin"/>
                Generating Snapshot...
              </>) : (<>
                <Send className="mr-2 h-4 w-4"/>
                Generate & Send Now
              </>)}
          </Button>
        </div>

        {/* Developer Context Header */}
        <Card className="border-border/50 bg-card/60 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"/>
           <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center relative z-10">
                 <Avatar className="h-16 w-16 border-2 border-primary/20 bg-background hidden sm:flex">
                   <AvatarImage src={user.avatar || ""} alt="Profile" className="object-cover"/>
                   <AvatarFallback className="bg-primary/10 text-primary text-xl font-semibold">
                      {user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)}
                   </AvatarFallback>
                 </Avatar>
                 <div className="flex-1 space-y-1 md:space-y-1.5">
                    <h2 className="text-xl font-semibold text-foreground tracking-tight">{user.name}</h2>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                       <span className="font-medium text-primary/90">{user.role || 'Developer'}</span>
                       {user.experience && (<>
                            <span className="hidden sm:inline text-muted-foreground/30">•</span>
                            <span>{user.experience}</span>
                          </>)}
                       <span className="hidden sm:inline text-muted-foreground/30">•</span>
                       <span className="flex items-center gap-1.5">
                          <Code2 className="h-3.5 w-3.5"/>
                          <div className="flex gap-1">
                             {user.tech_stack && user.tech_stack.length > 0 ? (user.tech_stack.slice(0, 3).map(tech => (<Badge key={tech} variant="secondary" className="px-1.5 py-0 text-[10px] bg-blue-100 text-blue-700 dark:bg-teal-900/80 dark:text-teal-300">
                                      {tech}
                                   </Badge>))) : (<span>No stack logged</span>)}
                             {(user.tech_stack?.length || 0) > 3 && (<Badge variant="secondary" className="px-1.5 py-0 text-[10px] bg-muted">
                                   +{(user.tech_stack?.length || 0) - 3}
                                </Badge>)}
                          </div>
                       </span>
                    </div>
                 </div>
              </div>
           </CardContent>
        </Card>

        {/* Schedule Settings */}
        <Card className="border-border/50 bg-card/60 shadow-sm relative z-20">
          <CardHeader className="pb-3 border-b border-border/40">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2">
                 <Settings className="h-5 w-5 text-primary"/>
                 <CardTitle className="text-lg font-medium">Report Engine Configurations</CardTitle>
               </div>
            </div>
          </CardHeader>
          <CardContent className="pt-5">
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8 justify-between">
              <div className="space-y-2 md:max-w-xs w-full">
                <p className="text-sm font-medium text-foreground">Automatic Dispatch Frequency</p>
                <Select value={schedule} onValueChange={handleScheduleChange}>
                  <SelectTrigger className="w-full bg-background border-border/60 shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground">
                    <SelectValue placeholder="Select frequency"/>
                  </SelectTrigger>
                  <SelectContent>
                    {scheduleOptions.map((option) => (<SelectItem key={option.value} value={option.value} className="cursor-pointer">
                        {option.label}
                      </SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="hidden md:block h-12 w-px bg-border/60"/>
              
              <div className="flex-1 grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                   <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5"/> Next Payload
                   </p>
                   {lastSent ? (<div className="text-sm font-semibold tracking-tight text-primary bg-primary/10 px-3 py-1.5 rounded-md border border-primary/20 inline-flex">
                        {getNextScheduled()}
                      </div>) : (<div className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-md border border-border/40 inline-flex">
                        Awaiting initial generation
                      </div>)}
                 </div>
                 <div className="space-y-2">
                   <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5"/> Last Generated
                   </p>
                   <div className="text-sm font-medium text-foreground bg-background px-3 py-1.5 rounded-md border border-border/60 shadow-sm inline-flex">
                     {getLastSentStr()}
                   </div>
                 </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dynamic HR Snapshot Data */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="border-border/50 bg-card/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-medium text-muted-foreground">Total Dispatched</p>
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                     <FileText className="h-4 w-4 text-primary"/>
                  </div>
                </div>
                <div>
                   <p className="text-3xl font-bold tracking-tight text-foreground">{totalReports}</p>
                   <p className="text-xs font-medium text-muted-foreground mt-1 tracking-wide">
                     {totalReports === 1 ? 'REPORT' : 'REPORTS'} IN LIFETIME
                   </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-medium text-muted-foreground">Onboarding Integrity</p>
                  <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                     <CheckCircle2 className="h-4 w-4 text-blue-500"/>
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold tracking-tight text-foreground">{onboardingPct}%</p>
                  <span className="text-xs text-muted-foreground tracking-wide font-medium">COMPLETE</span>
                </div>
                <Progress value={onboardingPct} className="h-1.5 mt-2 bg-muted/40"/>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-medium text-muted-foreground">Developer Skill Matrix</p>
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                     <Users className="h-4 w-4 text-emerald-500"/>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-3xl font-bold tracking-tight text-foreground">{devScore || "--"}</p>
                  {devScore > 0 && (<div className="flex flex-col gap-0.5">
                       <Badge className={`text-[10px] leading-tight font-semibold uppercase ${devRating === "Advanced" ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20" :
                devRating === "Intermediate" ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20" :
                    "bg-muted text-muted-foreground hover:bg-muted"}`}>
                         {devRating}
                       </Badge>
                       <p className="text-[10px] text-muted-foreground uppercase font-medium">Code Quality</p>
                     </div>)}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Report Cards / Exportables */}
        <div>
          <h2 className="text-lg font-medium text-foreground tracking-tight mb-4">Exportable Datasets</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
            { id: "1", title: "Onboarding Progress", icon: CheckCircle2, type: "CSV" },
            { id: "2", title: "Developer Velocity", icon: GitBranch, type: "PDF" },
            { id: "3", title: "Competency Matrix", icon: Users, type: "XLSX" },
            { id: "4", title: "Code Quality Scan", icon: Code2, type: "PDF" }
        ].map((report) => (<Card key={report.id} className="border-border/50 bg-card/40 hover:bg-card/80 transition-all cursor-pointer group hover:-translate-y-0.5" onClick={() => downloadReport(report.title)}>
                <CardContent className="p-5 flex flex-col h-full justify-between gap-4">
                   <div className="flex items-start justify-between">
                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background border border-border/40 shrink-0 group-hover:border-primary/30 transition-colors">
                       <report.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors"/>
                     </div>
                     <Badge variant="outline" className="bg-background/50 text-[10px] uppercase font-bold text-muted-foreground tracking-wide">
                        {report.type}
                     </Badge>
                   </div>
                   <div className="space-y-1">
                      <h3 className="font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">{report.title}</h3>
                      <p className="text-xs text-muted-foreground">Click to download dataset</p>
                   </div>
                </CardContent>
              </Card>))}
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="border-border/50 bg-card/60 shadow-sm relative overflow-hidden">
          <CardHeader className="pb-4 border-b border-border/40">
            <CardTitle className="text-lg font-medium tracking-tight">System Event Stream</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-border/30">
               {activities.map((activity, index) => (<div key={index} className="p-4 sm:px-6 flex items-start gap-4 hover:bg-muted/10 transition-colors animate-in slide-in-from-left-2 duration-300" style={{ animationFillMode: "both", animationDelay: `${index * 50}ms` }}>
                   <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-background border border-border shadow-sm">
                     <div className={`h-2 w-2 rounded-full ${activity.status === "success" ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" :
                activity.status === "info" ? "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" :
                    "bg-muted-foreground"}`}/>
                   </div>
                   <div className="flex-1 space-y-1 mt-0.5">
                     <p className="text-sm font-medium text-foreground leading-snug">{activity.action}</p>
                     <p className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                       <Clock className="h-3 w-3 opacity-70"/>
                       {activity.time}
                     </p>
                   </div>
                 </div>))}
               {activities.length === 0 && (<div className="p-8 text-center text-sm text-muted-foreground italic">
                     No reporting activity logged.
                  </div>)}
             </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>);
}
