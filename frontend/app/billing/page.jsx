"use client";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CreditCard, Download, Calendar, Zap, Check } from "lucide-react";
export default function BillingPage() {
    return (<AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Billing</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your subscription, billing information, and usage
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Current Plan */}
          <div className="lg:col-span-1">
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary"/>
                  <CardTitle className="text-lg font-medium">Current Plan</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">Professional</h3>
                  <p className="text-sm text-muted-foreground">$29/month</p>
                </div>
                <Badge className="bg-primary/10 text-primary">Active</Badge>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Next billing</span>
                    <span>Dec 15, 2024</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Payment method</span>
                    <span>•••• 4242</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Upgrade Plan
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Usage Stats */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">Usage This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Repositories</span>
                      <span className="text-sm text-muted-foreground">24 / 50</span>
                    </div>
                    <Progress value={48} className="h-2"/>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Team Members</span>
                      <span className="text-sm text-muted-foreground">8 / 10</span>
                    </div>
                    <Progress value={80} className="h-2"/>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">AI Evaluations</span>
                      <span className="text-sm text-muted-foreground">156 / 200</span>
                    </div>
                    <Progress value={78} className="h-2"/>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Reports Generated</span>
                      <span className="text-sm text-muted-foreground">23 / 50</span>
                    </div>
                    <Progress value={46} className="h-2"/>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Billing History */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary"/>
                    <CardTitle className="text-lg font-medium">Billing History</CardTitle>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4"/>
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
            { date: "Nov 15, 2024", amount: "$29.00", status: "Paid", description: "Professional Plan" },
            { date: "Oct 15, 2024", amount: "$29.00", status: "Paid", description: "Professional Plan" },
            { date: "Sep 15, 2024", amount: "$29.00", status: "Paid", description: "Professional Plan" },
            { date: "Aug 15, 2024", amount: "$29.00", status: "Paid", description: "Professional Plan" },
        ].map((invoice, index) => (<div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-background/50">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-primary/10">
                          <Calendar className="h-4 w-4 text-primary"/>
                        </div>
                        <div>
                          <p className="font-medium">{invoice.description}</p>
                          <p className="text-sm text-muted-foreground">{invoice.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{invoice.amount}</span>
                        <Badge variant={invoice.status === "Paid" ? "default" : "secondary"}>
                          {invoice.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4"/>
                        </Button>
                      </div>
                    </div>))}
                </div>
              </CardContent>
            </Card>

            {/* Plan Features */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">Plan Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5"/>
                    <div>
                      <p className="font-medium">Unlimited Repositories</p>
                      <p className="text-sm text-muted-foreground">Connect and analyze all your projects</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5"/>
                    <div>
                      <p className="font-medium">Team Collaboration</p>
                      <p className="text-sm text-muted-foreground">Up to 10 team members</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5"/>
                    <div>
                      <p className="font-medium">AI-Powered Insights</p>
                      <p className="text-sm text-muted-foreground">Advanced code analysis and recommendations</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5"/>
                    <div>
                      <p className="font-medium">Priority Support</p>
                      <p className="text-sm text-muted-foreground">24/7 email and chat support</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>);
}
