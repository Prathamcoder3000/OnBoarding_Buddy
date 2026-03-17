"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, GitBranch, Users, CheckSquare, MessageSquare, FileText, Sparkles, User, Settings, HelpCircle, } from "lucide-react";
const primaryNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/repository", label: "Repository Analysis", icon: GitBranch },
    { href: "/evaluation", label: "Developer Evaluation", icon: Users },
    { href: "/checklist", label: "Checklist", icon: CheckSquare },
    { href: "/chatbox", label: "Chatbox", icon: MessageSquare },
    { href: "/reports", label: "Reports", icon: FileText },
];
const secondaryNavItems = [
    { href: "/profile", label: "Profile", icon: User },
    { href: "/team-settings", label: "Team Settings", icon: Settings },
    { href: "/help", label: "Help", icon: HelpCircle },
];
export function Sidebar() {
    const pathname = usePathname();
    const NavLink = ({ href, label, icon: Icon }) => {
        const isActive = pathname === href;
        return (<Link href={href} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors", isActive
                ? "bg-sidebar-accent text-primary"
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground")}>
        <Icon className="h-5 w-5"/>
        {label}
      </Link>);
    };
    return (<aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Sparkles className="h-5 w-5 text-primary-foreground"/>
        </div>
        <span className="text-lg font-semibold text-sidebar-foreground">Onboarding Buddy</span>
      </div>

      {/* Primary Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {primaryNavItems.map((item) => (<NavLink key={item.href} href={item.href} label={item.label} icon={item.icon}/>))}

        {/* Separator */}
        <div className="my-3 border-t border-border/60"/>

        {/* Secondary Navigation */}
        {secondaryNavItems.map((item) => (<NavLink key={item.href} href={item.href} label={item.label} icon={item.icon}/>))}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">
            Enterprise Plan
          </p>
          <p className="mt-1 text-sm font-medium text-sidebar-foreground">
            Unlimited Analysis
          </p>
        </div>
      </div>
    </aside>);
}
