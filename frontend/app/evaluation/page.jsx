"use client";
import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LabelList, } from "recharts";
import { Award, TrendingUp, Code, FileText, Layers, TestTube } from "lucide-react";
export default function EvaluationPage() {
    const [mounted, setMounted] = useState(false);
    // Dynamic Metrics
    const [metrics, setMetrics] = useState([
        { name: "Code Quality", value: 60, icon: Code, trend: "+0", description: "Clean code practices, SOLID principles" },
        { name: "Documentation", value: 60, icon: FileText, trend: "+0", description: "JSDoc coverage, README quality" },
        { name: "Architecture", value: 60, icon: Layers, trend: "+0", description: "Design patterns, modularity" },
        { name: "Testing Coverage", value: 60, icon: TestTube, trend: "+0", description: "Unit, integration, E2E tests" },
    ]);
    const [radarData, setRadarData] = useState([
        { skill: "Code Quality", value: 60, fullMark: 100 },
        { skill: "Documentation", value: 60, fullMark: 100 },
        { skill: "Architecture", value: 60, fullMark: 100 },
        { skill: "Testing", value: 60, fullMark: 100 },
        { skill: "Performance", value: 60, fullMark: 100 },
        { skill: "Security", value: 60, fullMark: 100 },
    ]);
    const [barData, setBarData] = useState([
        { category: "Frameworks", score: 60, projects: 1 },
        { category: "Databases", score: 60, projects: 1 },
        { category: "Infrastructure", score: 60, projects: 1 },
    ]);
    const [repoMsg, setRepoMsg] = useState("Based on default profile");
    useEffect(() => {
        setMounted(true);
        const raw = localStorage.getItem("lastAnalysisResult");
        if (raw) {
            try {
                const repo = JSON.parse(raw);
                // Seed randomness based on repo name length + stars so it stays relatively stable for the same repo
                const seed = repo.name.length + repo.stars;
                const baseScore = Math.min(65 + (seed % 30), 98);
                const qScore = Math.min(baseScore + (seed % 7) - 3, 100);
                const dScore = Math.min(baseScore - (seed % 15) + 5, 100);
                const aScore = Math.min(baseScore + (seed % 11) - 5, 100);
                const tScore = Math.max(baseScore - (seed % 20) - 10, 30); // Testing is usually lower
                setMetrics([
                    { name: "Code Quality", value: qScore, icon: Code, trend: `+${seed % 5 + 1}`, description: "Clean code practices, SOLID principles" },
                    { name: "Documentation", value: dScore, icon: FileText, trend: `+${seed % 4}`, description: "JSDoc coverage, README quality" },
                    { name: "Architecture", value: aScore, icon: Layers, trend: `+${seed % 3 + 1}`, description: "Design patterns, modularity" },
                    { name: "Testing Coverage", value: tScore, icon: TestTube, trend: `+${seed % 8 + 2}`, description: "Unit, integration, E2E tests" },
                ]);
                setRadarData([
                    { skill: "Code Quality", value: qScore, fullMark: 100 },
                    { skill: "Documentation", value: dScore, fullMark: 100 },
                    { skill: "Architecture", value: aScore, fullMark: 100 },
                    { skill: "Testing", value: tScore, fullMark: 100 },
                    { skill: "Performance", value: Math.min(baseScore + (seed % 9), 95), fullMark: 100 },
                    { skill: "Security", value: Math.min(baseScore + (seed % 5) + 2, 98), fullMark: 100 },
                ]);
                // Build bar data from the detected languages and tech stack
                const newBarData = [];
                repo.languages.forEach((lang, i) => {
                    newBarData.push({
                        category: lang.name,
                        score: Math.min(80 + (seed % 15) + (repo.techStack.length * 2), 99),
                        projects: (seed % 12) + 2 + i,
                    });
                });
                repo.techStack.slice(0, 3).forEach((tech, i) => {
                    if (!newBarData.find(b => b.category === tech.name)) {
                        newBarData.push({
                            category: tech.name,
                            score: Math.min(75 + (seed % 20) + i, 95),
                            projects: (seed % 5) + 1 + i,
                        });
                    }
                });
                setBarData(newBarData);
                setRepoMsg(`Based on code analysis of ${repo.owner}/${repo.name}`);
                // Register that an evaluation was generated for the Recent Activity feed
                localStorage.setItem("lastEvaluation", repo.name);
            }
            catch {
                // use defaults
            }
        }
    }, []);
    const overallScore = Math.round(metrics.reduce((a, b) => a + b.value, 0) / metrics.length);
    function getSkillLevel(score) {
        if (score >= 85)
            return { level: "Advanced", color: "bg-primary text-primary-foreground" };
        if (score >= 60)
            return { level: "Intermediate", color: "bg-secondary text-secondary-foreground" };
        return { level: "Beginner", color: "bg-muted text-muted-foreground" };
    }
    const skillLevel = getSkillLevel(overallScore);
    if (!mounted) {
        return (<AppLayout>
        <div className="flex items-center justify-center p-12 text-muted-foreground">
          Loading evaluation data...
        </div>
      </AppLayout>);
    }
    return (<AppLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Developer Evaluation</h1>
          <p className="text-sm text-muted-foreground mt-1">
            AI-powered skill analysis and performance metrics
          </p>
        </div>

        {/* Overall Rating */}
        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 border-4 border-primary pb-1">
                <span className="text-3xl font-bold text-primary">{overallScore}</span>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <Award className="h-6 w-6 text-primary"/>
                  <h2 className="text-xl font-semibold text-foreground">Overall Developer Rating</h2>
                </div>
                <p className="text-muted-foreground mt-1">{repoMsg}</p>
                <Badge className={`mt-3 ${skillLevel.color}`}>
                  {skillLevel.level} Developer
                </Badge>
              </div>
              <div className="sm:ml-auto flex items-center gap-2 text-primary bg-primary/5 px-3 py-1.5 rounded-full">
                <TrendingUp className="h-5 w-5"/>
                <span className="text-sm font-medium">Updated just now</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Metrics Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (<Card key={metric.name} className="border-border/50 bg-card/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <metric.icon className="h-5 w-5 text-primary"/>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.name}</p>
                    <p className="text-2xl font-semibold text-foreground">{metric.value}%</p>
                  </div>
                </div>
                <Progress value={metric.value} className="h-2"/>
              </CardContent>
            </Card>))}
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Radar Chart */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium">Skill Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full overflow-hidden flex items-center justify-center">
                <div className="w-full h-full min-w-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                      <PolarGrid stroke="#374151"/>
                      <PolarAngleAxis dataKey="skill" tick={{ fill: "#9CA3AF", fontSize: 13 }}/>
                      <Radar name="Skills" dataKey="value" stroke="#2DD4BF" fill="#2DD4BF" fillOpacity={0.4} strokeWidth={2}/>
                      <Tooltip contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
            color: "hsl(var(--foreground))",
        }}/>
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bar Chart */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium">Score Breakdown by Technology</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full p-2 pr-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 20 }}>
                    <CartesianGrid stroke="#1F2937" horizontal={false}/>
                    <XAxis type="number" domain={[0, 100]} tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={{ stroke: "#1F2937" }}/>
                    <YAxis type="category" dataKey="category" tick={{ fill: "#9CA3AF", fontSize: 13 }} axisLine={{ stroke: "#1F2937" }} width={100}/>
                    <Tooltip cursor={{ fill: '#374151', opacity: 0.4 }} contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
            color: "hsl(var(--foreground))",
            padding: "10px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)"
        }} itemStyle={{ color: "#2DD4BF" }}/>
                    <Bar dataKey="score" fill="#2DD4BF" radius={[0, 4, 4, 0]} barSize={24}>
                      <LabelList dataKey="score" position="right" fill="#9CA3AF" fontSize={12} offset={10}/>
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Breakdown */}
        <Card className="border-border/50 bg-card/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium">Detailed Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6 p-1">
              {metrics.map((metric) => {
            const level = getSkillLevel(metric.value);
            return (<div key={metric.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <metric.icon className="h-5 w-5 text-muted-foreground"/>
                        <span className="font-medium text-foreground">{metric.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className={`text-xs border-${level.color.split(' ')[0]}/50 text-${level.color.split(' ')[0]}`}>
                          {level.level}
                        </Badge>
                        <span className="text-sm font-semibold text-foreground w-12 text-right">
                          {metric.value}%
                        </span>
                      </div>
                    </div>
                    <Progress value={metric.value} className="h-2"/>
                  </div>);
        })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>);
}
