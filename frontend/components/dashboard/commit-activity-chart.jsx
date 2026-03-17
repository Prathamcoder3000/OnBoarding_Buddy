"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, } from "recharts";
import { TrendingUp, GitCommit, Eye } from "lucide-react";
const commitData = [
    { day: "Mar 7", commits: 18, reviews: 7, prs: 4 },
    { day: "Mar 8", commits: 24, reviews: 11, prs: 6 },
    { day: "Mar 9", commits: 15, reviews: 9, prs: 3 },
    { day: "Mar 10", commits: 31, reviews: 14, prs: 8 },
    { day: "Mar 11", commits: 27, reviews: 12, prs: 7 },
    { day: "Mar 12", commits: 8, reviews: 4, prs: 2 },
    { day: "Mar 13", commits: 14, reviews: 6, prs: 3 },
];
const totalCommits = commitData.reduce((sum, d) => sum + d.commits, 0);
const totalReviews = commitData.reduce((sum, d) => sum + d.reviews, 0);
const avgPerDay = Math.round(totalCommits / 7);
export function CommitActivityChart() {
    return (<Card className="border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/30 hover:bg-card/80 hover:shadow-xl hover:shadow-primary/10 h-full">
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <TrendingUp className="h-4 w-4 text-primary"/>
            </div>
            <div>
              <CardTitle className="text-lg font-medium">Weekly Activity</CardTitle>
              <p className="text-xs text-muted-foreground">Last 7 days development metrics</p>
            </div>
          </div>
          
          {/* Quick stats */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <GitCommit className="h-4 w-4 text-primary"/>
              <div>
                <p className="text-lg font-semibold text-foreground">{totalCommits}</p>
                <p className="text-[10px] text-muted-foreground">Total Commits</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-secondary"/>
              <div>
                <p className="text-lg font-semibold text-foreground">{totalReviews}</p>
                <p className="text-[10px] text-muted-foreground">Code Reviews</p>
              </div>
            </div>
            <div className="hidden sm:block">
              <p className="text-lg font-semibold text-foreground">{avgPerDay}</p>
              <p className="text-[10px] text-muted-foreground">Avg/Day</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={commitData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="#1F2937" strokeDasharray="3 3"/>
              <defs>
                <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorReviews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FBBF24" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#FBBF24" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={{ stroke: "#374151" }} tickLine={false} dy={10}/>
              <YAxis tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={{ stroke: "#374151" }} tickLine={false} dx={-10}/>
              <Tooltip contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "12px",
            color: "hsl(var(--foreground))",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }} labelStyle={{ color: "hsl(var(--foreground))", fontWeight: 600, marginBottom: 4 }} cursor={{ stroke: "#374151", strokeDasharray: "4 4" }}/>
              <Area type="monotone" dataKey="commits" stroke="#2DD4BF" fillOpacity={1} fill="url(#colorCommits)" strokeWidth={2.5} name="Commits" dot={false} activeDot={{ r: 6, stroke: "#2DD4BF", strokeWidth: 2, fill: "hsl(var(--background))" }}/>
              <Area type="monotone" dataKey="reviews" stroke="#FBBF24" fillOpacity={1} fill="url(#colorReviews)" strokeWidth={2.5} name="Reviews" dot={false} activeDot={{ r: 6, stroke: "#FBBF24", strokeWidth: 2, fill: "hsl(var(--background))" }}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-8 mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-primary"/>
            <span className="text-sm text-muted-foreground">Commits</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-secondary"/>
            <span className="text-sm text-muted-foreground">Code Reviews</span>
          </div>
        </div>
      </CardContent>
    </Card>);
}
