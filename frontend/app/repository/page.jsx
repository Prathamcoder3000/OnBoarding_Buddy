"use client";
import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GitBranch, Search, Star, GitFork, FileCode, Calendar, Loader2, CheckCircle2 } from "lucide-react";
const ALL_TECHS = [
    { name: "Next.js", color: "bg-slate-500/20 text-slate-300" },
    { name: "React", color: "bg-blue-500/20 text-blue-400" },
    { name: "TypeScript", color: "bg-blue-600/20 text-blue-300" },
    { name: "Tailwind CSS", color: "bg-cyan-500/20 text-cyan-400" },
    { name: "PostgreSQL", color: "bg-indigo-500/20 text-indigo-400" },
    { name: "Redis", color: "bg-red-500/20 text-red-400" },
    { name: "Docker", color: "bg-blue-400/20 text-blue-300" },
    { name: "Python", color: "bg-yellow-500/20 text-yellow-400" },
    { name: "Go", color: "bg-cyan-500/20 text-cyan-400" },
    { name: "MongoDB", color: "bg-green-500/20 text-green-400" },
];
export default function RepositoryPage() {
    const [repoUrl, setRepoUrl] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const handleAnalyze = async () => {
        if (!repoUrl)
            return;
        setIsAnalyzing(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        // Extract owner/repo from URL or use placeholders
        let owner = "unknown";
        let name = "repository";
        try {
            if (repoUrl.includes("github.com/")) {
                const parts = repoUrl.split("github.com/")[1].split("/");
                if (parts[0])
                    owner = parts[0];
                if (parts[1])
                    name = parts[1].replace(".git", "");
            }
            else {
                const parts = repoUrl.split("/").filter(Boolean);
                if (parts.length >= 2) {
                    owner = parts[parts.length - 2];
                    name = parts[parts.length - 1];
                }
                else if (parts.length === 1) {
                    name = parts[0];
                }
            }
        }
        catch {
            // ignore
        }
        // Generate random mock data
        const randomTechs = [...ALL_TECHS].sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 4) + 4);
        const analysis = {
            name,
            owner,
            description: `Simulated analysis for ${owner}/${name}. This repository shows strong architectural patterns and consistent commit history.`,
            languages: [
                { name: "TypeScript", percentage: 65, color: "bg-blue-500" },
                { name: "Python", percentage: 25, color: "bg-yellow-500" },
                { name: "Other", percentage: 10, color: "bg-purple-500" }
            ],
            stars: Math.floor(Math.random() * 5000) + 10,
            forks: Math.floor(Math.random() * 500) + 5,
            totalFiles: Math.floor(Math.random() * 2000) + 50,
            lastCommit: "Today",
            techStack: randomTechs,
        };
        // Store in localStorage for Dashboard, Evaluation, Reports
        localStorage.setItem("lastAnalysisResult", JSON.stringify(analysis));
        localStorage.setItem("lastAnalyzedRepo", `${owner}/${name}`);
        setResult(analysis);
        setIsAnalyzing(false);
    };
    return (<AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Repository Analysis</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Analyze GitHub repositories and detect technologies
          </p>
        </div>

        {/* URL Input Card */}
        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <GitBranch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/>
                <Input placeholder="Enter GitHub repository URL (e.g., https://github.com/owner/repo)" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} className="pl-10 bg-muted/50 border-0"/>
              </div>
              <Button onClick={handleAnalyze} disabled={isAnalyzing || !repoUrl}>
                {isAnalyzing ? (<>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                    Analyzing...
                  </>) : (<>
                    <Search className="mr-2 h-4 w-4"/>
                    Analyze Repository
                  </>)}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Results */}
        {result && (<div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Repository Info */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary"/>
                  <CardTitle className="text-lg font-medium">Repository Insights</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Repository Name</p>
                    <p className="text-lg font-semibold text-foreground">{result.owner}/{result.name}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="text-sm text-foreground">{result.description}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Last Commit</p>
                    <p className="flex items-center gap-2 text-foreground">
                      <Calendar className="h-4 w-4 text-muted-foreground"/>
                      {result.lastCommit}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-border/50 bg-card/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Star className="h-5 w-5 text-primary"/>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-foreground">{result.stars.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Stars</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-card/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <GitFork className="h-5 w-5 text-primary"/>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-foreground">{result.forks.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Forks</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-card/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FileCode className="h-5 w-5 text-primary"/>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-foreground">{result.totalFiles.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Total Files</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-card/50">
                <CardContent className="p-6">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Languages Used</p>
                    <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted">
                      {result.languages.map(lang => (<div key={lang.name} className={lang.color} style={{ width: `${lang.percentage}%` }}/>))}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {result.languages.map(lang => (<span key={lang.name} className="flex items-center gap-1">
                          <span className={`h-2 w-2 rounded-full ${lang.color}`}/>
                          {lang.name} {lang.percentage}%
                        </span>))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Technology Stack */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">Detected Technology Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {result.techStack.map((tech) => (<Badge key={tech.name} variant="secondary" className={`px-4 py-2 text-sm font-medium ${tech.color} border-0`}>
                      {tech.name}
                    </Badge>))}
                </div>
              </CardContent>
            </Card>
          </div>)}
      </div>
    </AppLayout>);
}
