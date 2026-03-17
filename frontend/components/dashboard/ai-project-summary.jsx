import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, AlertCircle, ArrowRight, Zap, Shield, Clock } from "lucide-react";
import Link from "next/link";
const metrics = [
    { label: "Code Quality", value: 94, icon: Zap },
    { label: "Security Score", value: 87, icon: Shield },
    { label: "Performance", value: 92, icon: Clock },
];
export function AiProjectSummary() {
    return (<Card className="border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-xl hover:shadow-primary/10 h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/5">
              <Sparkles className="h-4 w-4 text-primary"/>
            </div>
            <CardTitle className="text-lg font-medium">AI Project Summary</CardTitle>
          </div>
          <Link href="/chatbox" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
            Ask AI
            <ArrowRight className="h-3 w-3"/>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-6">
        {/* Quick Metrics */}
        <div className="grid grid-cols-3 gap-4">
          {metrics.map((metric) => (<div key={metric.label} className="flex flex-col items-center p-3 rounded-xl bg-muted/30">
              <metric.icon className="h-4 w-4 text-primary mb-2"/>
              <span className="text-2xl font-semibold text-foreground">{metric.value}</span>
              <span className="text-[10px] text-muted-foreground text-center">{metric.label}</span>
            </div>))}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">Project Overview</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A full-stack enterprise dashboard application built with modern technologies. 
            The project demonstrates strong architecture patterns with clean separation of concerns, 
            comprehensive API integration, and scalable component design.
          </p>
        </div>

        {/* Technologies */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">Technologies Detected</h4>
          <div className="flex flex-wrap gap-2">
            {["React", "TypeScript", "Next.js", "Tailwind CSS", "PostgreSQL", "Redis", "Docker", "AWS"].map((tech, index) => (<Badge key={tech} variant="secondary" className="bg-primary/10 text-primary border-0 hover:bg-primary/20 transition-colors cursor-default" style={{ animationDelay: `${index * 50}ms` }}>
                {tech}
              </Badge>))}
          </div>
        </div>

        {/* Strengths & Improvements */}
        <div className="grid gap-4 sm:grid-cols-2 flex-1">
          <div className="rounded-xl bg-gradient-to-br from-primary/10 to-transparent p-4 border border-primary/10">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/20">
                <TrendingUp className="h-3.5 w-3.5 text-primary"/>
              </div>
              <h4 className="text-sm font-medium text-foreground">Strengths</h4>
            </div>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-primary"/>
                Clean code architecture
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-primary"/>
                Strong TypeScript usage
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-primary"/>
                Comprehensive testing
              </li>
            </ul>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-secondary/10 to-transparent p-4 border border-secondary/10">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-secondary/20">
                <AlertCircle className="h-3.5 w-3.5 text-secondary"/>
              </div>
              <h4 className="text-sm font-medium text-foreground">Improvements</h4>
            </div>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-secondary"/>
                Add error boundaries
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-secondary"/>
                Improve documentation
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-secondary"/>
                Optimize bundle size
              </li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>);
}
