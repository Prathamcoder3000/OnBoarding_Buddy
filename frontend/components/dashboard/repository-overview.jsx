import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, GitFork, Calendar, ArrowRight, GitBranch, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
const repositories = [
    {
        name: "devsight-frontend",
        language: "TypeScript",
        stars: 2847,
        forks: 342,
        watchers: 156,
        lastUpdated: "32 min ago",
        health: 96,
        branches: 24,
        openPRs: 8,
        owner: "devsight-ai",
    },
    {
        name: "inference-engine",
        language: "Python",
        stars: 4521,
        forks: 876,
        watchers: 312,
        lastUpdated: "1 hour ago",
        health: 92,
        branches: 18,
        openPRs: 12,
        owner: "devsight-ai",
    },
    {
        name: "api-gateway-v2",
        language: "Go",
        stars: 1893,
        forks: 234,
        watchers: 98,
        lastUpdated: "3 hours ago",
        health: 89,
        branches: 11,
        openPRs: 5,
        owner: "devsight-ai",
    },
    {
        name: "mobile-sdk",
        language: "Kotlin",
        stars: 967,
        forks: 145,
        watchers: 67,
        lastUpdated: "Yesterday",
        health: 84,
        branches: 8,
        openPRs: 3,
        owner: "devsight-ai",
    },
];
const languageColors = {
    TypeScript: "bg-blue-500",
    Go: "bg-cyan-500",
    Python: "bg-yellow-500",
    JavaScript: "bg-yellow-400",
    Rust: "bg-orange-500",
    Kotlin: "bg-purple-500",
};
function HealthIndicator({ health }) {
    const color = health >= 90 ? "bg-primary" : health >= 80 ? "bg-secondary" : "bg-destructive";
    return (<div className="flex items-center gap-2">
      <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${health}%` }}/>
      </div>
      <span className="text-xs text-muted-foreground">{health}%</span>
    </div>);
}
export function RepositoryOverview() {
    return (<Card className="border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-xl hover:shadow-primary/10 h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch className="h-5 w-5 text-primary"/>
            <CardTitle className="text-lg font-medium">Repository Overview</CardTitle>
          </div>
          <Link href="/repository" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
            View all
            <ArrowRight className="h-3 w-3"/>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-3">
        {repositories.map((repo) => (<Link key={repo.name} href="/repository" className="group flex items-center justify-between rounded-xl bg-muted/20 border border-transparent p-4 transition-all duration-200 hover:bg-muted/40 hover:border-primary/20">
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-medium text-foreground group-hover:text-primary transition-colors truncate">{repo.name}</span>
                <Badge variant="secondary" className="text-[10px] flex-shrink-0">
                  <span className={`mr-1.5 h-2 w-2 rounded-full ${languageColors[repo.language]}`}/>
                  {repo.language}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="h-3 w-3 text-secondary"/>
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="h-3 w-3"/>
                  {repo.forks}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3 w-3"/>
                  {repo.watchers}
                </span>
                <span className="flex items-center gap-1">
                  <GitBranch className="h-3 w-3"/>
                  {repo.branches}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 ml-4">
              <HealthIndicator health={repo.health}/>
              <span className="flex items-center gap-1 text-[10px] text-muted-foreground/70">
                <Calendar className="h-2.5 w-2.5"/>
                {repo.lastUpdated}
              </span>
            </div>
          </Link>))}
      </CardContent>
    </Card>);
}
