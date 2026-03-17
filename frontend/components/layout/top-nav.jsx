"use client";
import { Bell, Search, Settings, GitBranch, CheckCircle2, Sparkles, Users, HelpCircle, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { ThemeToggle } from "@/components/theme-toggle";
const notifications = [
    {
        id: 1,
        type: "repository",
        title: "PR #847 merged to main",
        description: "devsight-frontend: Add chart animations",
        time: "32 min ago",
        icon: GitBranch,
        color: "text-blue-400",
        unread: true,
    },
    {
        id: 2,
        type: "checklist",
        title: "Task completed",
        description: "Enable GitHub MFA & SSH keys",
        time: "2 hours ago",
        icon: CheckCircle2,
        color: "text-primary",
        unread: true,
    },
    {
        id: 3,
        type: "ai",
        title: "AI analysis complete",
        description: "inference-engine scored 92/100",
        time: "4 hours ago",
        icon: Sparkles,
        color: "text-purple-400",
        unread: false,
    },
    {
        id: 4,
        type: "evaluation",
        title: "Skill level upgraded",
        description: "React: Intermediate to Advanced",
        time: "Yesterday",
        icon: Users,
        color: "text-secondary",
        unread: false,
    },
];
const unreadCount = notifications.filter(n => n.unread).length;
export function TopNav() {
    const { user, logout, isLoading } = useAuth();
    // Don't render user-specific content during SSR
    if (isLoading) {
        return (<header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {/* Search */}
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/>
          <Input placeholder="Search repositories, developers, tasks..." className="h-9 pl-9 bg-muted/50 border-0 focus-visible:ring-1 focus-visible:ring-primary"/>
        </div>

        {/* Right Section - Loading state */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Bell className="h-5 w-5"/>
          </Button>
          <Button variant="ghost" className="relative h-9 w-9 rounded-full">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary text-primary-foreground">U</AvatarFallback>
            </Avatar>
          </Button>
        </div>
      </header>);
    }
    return (<header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Search */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/>
        <Input placeholder="Search repositories, developers, tasks..." className="h-9 pl-9 bg-muted/50 border-0 focus-visible:ring-1 focus-visible:ring-primary"/>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="h-5 w-5"/>
              {unreadCount > 0 && (<Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs bg-primary text-primary-foreground">
                  {unreadCount}
                </Badge>)}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Notifications</p>
                {unreadCount > 0 && (<Badge variant="secondary" className="text-xs">
                    {unreadCount} new
                  </Badge>)}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((notification) => (<DropdownMenuItem key={notification.id} className="flex items-start gap-3 p-3 cursor-pointer">
                  <div className={`mt-0.5 ${notification.color}`}>
                    <notification.icon className="h-4 w-4"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{notification.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{notification.description}</p>
                    <p className="text-xs text-muted-foreground/70 mt-1">{notification.time}</p>
                  </div>
                  {notification.unread && (<div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2"/>)}
                </DropdownMenuItem>))}
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-primary hover:text-primary">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Settings */}
        <Link href="/settings">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Settings className="h-5 w-5"/>
          </Button>
        </Link>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full hover:bg-muted">
              <Avatar className="h-9 w-9">
                <AvatarImage src="/avatar.png" alt={user?.name || "User"}/>
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : "U"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {user?.name || "Loading..."}
                </p>
                <p className="text-xs leading-none text-muted-foreground mt-0.5">
                  {user?.email || ""}
                </p>
                {user?.role && (<span className="mt-1 inline-flex w-fit rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                    {user.role}
                  </span>)}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <Link href="/profile">
              <DropdownMenuItem>
                <Users className="mr-2 h-4 w-4"/>
                Profile
              </DropdownMenuItem>
            </Link>
            <Link href="/team-settings">
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4"/>
                Team Settings
              </DropdownMenuItem>
            </Link>
            <Link href="/help">
              <DropdownMenuItem>
                <HelpCircle className="mr-2 h-4 w-4"/>
                Help
              </DropdownMenuItem>
            </Link>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive" onClick={logout}>
              <LogOut className="mr-2 h-4 w-4"/>
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>);
}
