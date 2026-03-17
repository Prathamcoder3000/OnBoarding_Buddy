"use client";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, HelpCircle, MessageSquare, Book, ExternalLink, Mail, Phone } from "lucide-react";
export default function HelpPage() {
    return (<AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Help & Support</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Find answers to common questions and get support
          </p>
        </div>

        {/* Search */}
        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                <Input placeholder="Search for help articles, guides, and FAQs..." className="pl-10"/>
              </div>
              <Button>Search</Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary"/>
                  <CardTitle className="text-lg font-medium">Quick Actions</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="mr-2 h-4 w-4"/>
                  Contact Support
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Book className="mr-2 h-4 w-4"/>
                  Documentation
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ExternalLink className="mr-2 h-4 w-4"/>
                  API Reference
                </Button>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">Contact Us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary"/>
                  <div>
                    <p className="font-medium">Email Support</p>
                    <p className="text-sm text-muted-foreground">support@devsight.ai</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary"/>
                  <div>
                    <p className="font-medium">Phone Support</p>
                    <p className="text-sm text-muted-foreground">1-800-DEV-SIGHT</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-primary"/>
                  <div>
                    <p className="font-medium">Live Chat</p>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm">All Systems</span>
                  <Badge className="bg-green-500/10 text-green-500">Operational</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Last updated: 2 minutes ago
                </p>
              </CardContent>
            </Card>
          </div>

          {/* FAQ & Guides */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How do I connect my repository?</AccordionTrigger>
                    <AccordionContent>
                      To connect your repository, go to the Repository page and click "Add Repository".
                      You'll need to provide your Git provider credentials and select the repositories you want to analyze.
                      Onboarding Buddy supports GitHub, GitLab, and Bitbucket.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>What metrics does Onboarding Buddy track?</AccordionTrigger>
                    <AccordionContent>
                      Onboarding Buddy tracks comprehensive developer metrics including code quality, commit frequency,
                      code review participation, bug fix rates, and AI-powered skill assessments.
                      You can view these metrics in your dashboard and evaluation reports.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>How often is data updated?</AccordionTrigger>
                    <AccordionContent>
                      Repository data is updated in real-time for connected Git providers.
                      Analytics and reports are refreshed hourly, with full data synchronization occurring daily.
                      You can also trigger manual updates from the dashboard.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>Can I export my data?</AccordionTrigger>
                    <AccordionContent>
                      Yes, you can export your data in various formats including PDF reports, CSV files,
                      and JSON data exports. Go to the Reports page to generate and download your analytics data.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-5">
                    <AccordionTrigger>How do I invite team members?</AccordionTrigger>
                    <AccordionContent>
                      Team invitations can be sent from the Team Settings page. Simply enter the email addresses
                      of the people you want to invite, select their role (Admin, Developer, or Viewer),
                      and they'll receive an email with instructions to join your team.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Getting Started Guide */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">Getting Started Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      1
                    </div>
                    <div>
                      <h4 className="font-medium">Connect Your Repository</h4>
                      <p className="text-sm text-muted-foreground">
                        Start by connecting your Git repository to begin analyzing your codebase.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      2
                    </div>
                    <div>
                      <h4 className="font-medium">Set Up Your Team</h4>
                      <p className="text-sm text-muted-foreground">
                        Invite your team members and assign appropriate roles and permissions.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      3
                    </div>
                    <div>
                      <h4 className="font-medium">Explore Your Dashboard</h4>
                      <p className="text-sm text-muted-foreground">
                        View comprehensive analytics, developer evaluations, and project insights.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      4
                    </div>
                    <div>
                      <h4 className="font-medium">Generate Reports</h4>
                      <p className="text-sm text-muted-foreground">
                        Create detailed reports and export data for stakeholder presentations.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Popular Articles */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium">Popular Articles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
            "Understanding Your Developer Score",
            "Best Practices for Code Reviews",
            "Setting Up Automated Workflows",
            "Interpreting Commit Activity Charts",
            "Managing Team Permissions",
        ].map((article, index) => (<div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-background/50 hover:bg-background/80 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Book className="h-4 w-4 text-primary"/>
                        <span className="text-sm font-medium">{article}</span>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted-foreground"/>
                    </div>))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>);
}
