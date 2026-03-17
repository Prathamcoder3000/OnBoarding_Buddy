"use client";
import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Users, UserPlus, Shield, Mail, Trash2, Edit2, Check, X, History, Info } from "lucide-react";
import { toast } from "sonner";
// --- Initial Data ---
const INITIAL_MEMBERS = [
    { id: "1", name: "John Doe", email: "john@company.com", role: "Admin", status: "Active", avatar: "JD" },
    { id: "2", name: "Sarah Wilson", email: "sarah@company.com", role: "Developer", status: "Active", avatar: "SW" },
    { id: "3", name: "Mike Johnson", email: "mike@company.com", role: "Developer", status: "Active", avatar: "MJ" },
    { id: "4", name: "Emily Chen", email: "emily@company.com", role: "Developer", status: "Active", avatar: "EC" },
    { id: "5", name: "David Brown", email: "david@company.com", role: "Developer", status: "Active", avatar: "DB" },
    { id: "6", name: "Lisa Garcia", email: "lisa@company.com", role: "Admin", status: "Active", avatar: "LG" },
    { id: "7", name: "Tom Anderson", email: "tom@company.com", role: "Developer", status: "Active", avatar: "TA" },
    { id: "8", name: "Anna Lee", email: "anna@company.com", role: "Viewer", status: "Active", avatar: "AL" },
];
const INITIAL_TEAM = {
    name: "Engineering Core",
    description: "Primary engineering team responsible for Onboarding Buddy platform development and maintenance.",
    organization: "Onboarding Buddy",
    owner: "John Doe",
};
const INITIAL_ACTIVITIES = [
    { id: "1", action: "Member Invited", user: "John Doe", details: "Invited Anna Lee to the team", timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: "2", action: "Role Changed", user: "Lisa Garcia", details: "Changed David Brown's role to Developer", timestamp: new Date(Date.now() - 86400000).toISOString() },
];
// --- Component ---
export default function TeamSettingsPage() {
    const [mounted, setMounted] = useState(false);
    const [teamInfo, setTeamInfo] = useState(INITIAL_TEAM);
    const [members, setMembers] = useState(INITIAL_MEMBERS);
    const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
    const [isEditingTeam, setIsEditingTeam] = useState(false);
    const [tempTeamInfo, setTempTeamInfo] = useState(INITIAL_TEAM);
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState("Developer");
    // --- Persistence ---
    useEffect(() => {
        setMounted(true);
        const savedTeam = localStorage.getItem("teamInfo");
        const savedMembers = localStorage.getItem("teamMembers");
        const savedActivities = localStorage.getItem("teamActivities");
        if (savedTeam)
            setTeamInfo(JSON.parse(savedTeam));
        if (savedMembers)
            setMembers(JSON.parse(savedMembers));
        if (savedActivities)
            setActivities(JSON.parse(savedActivities));
    }, []);
    useEffect(() => {
        if (!mounted)
            return;
        localStorage.setItem("teamInfo", JSON.stringify(teamInfo));
        localStorage.setItem("teamMembers", JSON.stringify(members));
        localStorage.setItem("teamActivities", JSON.stringify(activities));
    }, [teamInfo, members, activities, mounted]);
    // --- Actions ---
    const addActivity = (action, details) => {
        const newActivity = {
            id: Date.now().toString(),
            action,
            user: "You", // Mocking current user
            details,
            timestamp: new Date().toISOString(),
        };
        setActivities(prev => [newActivity, ...prev].slice(0, 10));
    };
    const handleSaveTeamInfo = () => {
        setTeamInfo(tempTeamInfo);
        setIsEditingTeam(false);
        addActivity("Team Info Updated", `Updated team details for ${tempTeamInfo.name}`);
        toast.success("Team information updated successfully");
    };
    const handleInviteMember = (e) => {
        e.preventDefault();
        if (!inviteEmail)
            return;
        const newMember = {
            id: Date.now().toString(),
            name: inviteEmail.split("@")[0],
            email: inviteEmail,
            role: inviteRole,
            status: "Pending",
            avatar: inviteEmail.substring(0, 2).toUpperCase(),
        };
        setMembers(prev => [...prev, newMember]);
        addActivity("Member Invited", `Invited ${inviteEmail} as ${inviteRole}`);
        setInviteEmail("");
        toast.success(`Invitation sent to ${inviteEmail}`);
    };
    const handleRemoveMember = (id, name) => {
        setMembers(prev => prev.filter(m => m.id !== id));
        addActivity("Member Removed", `Removed ${name} from the team`);
        toast.info(`${name} has been removed from the team`);
    };
    const handleUpdateRole = (id, newRole) => {
        setMembers(prev => prev.map(m => m.id === id ? { ...m, role: newRole } : m));
        const member = members.find(m => m.id === id);
        if (member) {
            addActivity("Role Changed", `Changed ${member.name}'s role to ${newRole}`);
            toast.success(`${member.name}'s role updated to ${newRole}`);
        }
    };
    if (!mounted)
        return null;
    return (<AppLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Team Settings</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your team members, roles, and enterprise configurations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
              <History className="mr-2 h-4 w-4"/>
              Refresh State
            </Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          {/* Left Column: Team Overview & Activities */}
          <div className="space-y-6 xl:col-span-1">
            {/* Team Information */}
            <Card className="border-border/50 bg-card/50 overflow-hidden">
              <CardHeader className="pb-3 border-b border-border/10 bg-muted/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary"/>
                    <CardTitle className="text-lg font-medium">Team Profile</CardTitle>
                  </div>
                  {!isEditingTeam ? (<Button variant="ghost" size="sm" onClick={() => {
                setTempTeamInfo(teamInfo);
                setIsEditingTeam(true);
            }}>
                      <Edit2 className="h-4 w-4"/>
                    </Button>) : (<div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setIsEditingTeam(false)}>
                        <X className="h-4 w-4"/>
                      </Button>
                      <Button variant="ghost" size="sm" className="text-primary" onClick={handleSaveTeamInfo}>
                        <Check className="h-4 w-4"/>
                      </Button>
                    </div>)}
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {isEditingTeam ? (<div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="teamName">Team Name</Label>
                      <Input id="teamName" value={tempTeamInfo.name} onChange={e => setTempTeamInfo({ ...tempTeamInfo, name: e.target.value })}/>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="teamOrg">Organization</Label>
                      <Input id="teamOrg" value={tempTeamInfo.organization} onChange={e => setTempTeamInfo({ ...tempTeamInfo, organization: e.target.value })}/>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="teamDesc">Description</Label>
                      <Textarea id="teamDesc" className="min-h-[100px] resize-none" value={tempTeamInfo.description} onChange={e => setTempTeamInfo({ ...tempTeamInfo, description: e.target.value })}/>
                    </div>
                    <Button className="w-full" onClick={handleSaveTeamInfo}>
                      Save Changes
                    </Button>
                  </div>) : (<div className="space-y-4">
                    <div>
                      <Label className="text-xs text-muted-foreground uppercase tracking-wider">Team Name</Label>
                      <p className="font-semibold text-lg">{teamInfo.name}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground uppercase tracking-wider">Organization</Label>
                      <p className="font-medium text-foreground/80">{teamInfo.organization}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground uppercase tracking-wider">Description</Label>
                      <p className="text-sm text-muted-foreground leading-relaxed">{teamInfo.description}</p>
                    </div>
                    <div className="pt-2">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/10">
                        <div className="flex items-center gap-2">
                           <Shield className="h-4 w-4 text-primary"/>
                           <span className="text-sm font-medium">Team Owner</span>
                        </div>
                        <span className="text-sm text-primary font-bold">{teamInfo.owner}</span>
                      </div>
                    </div>
                  </div>)}
              </CardContent>
            </Card>

            {/* Team Activity Feed */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3 border-b border-border/10">
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5 text-primary"/>
                  <CardTitle className="text-lg font-medium">Recent Activity</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4 p-0">
                {activities.length === 0 ? (<div className="p-8 text-center">
                    <p className="text-sm text-muted-foreground">No recent activity</p>
                  </div>) : (<div className="divide-y divide-border/10">
                    {activities.map(activity => (<div key={activity.id} className="px-4 py-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-foreground">{activity.action}</p>
                          <span className="text-[10px] text-muted-foreground">
                            {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">{activity.details}</p>
                        <p className="text-[10px] text-primary/60">by {activity.user}</p>
                      </div>))}
                  </div>)}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Members & Invite */}
          <div className="xl:col-span-2 space-y-6">
            {/* Members List */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3 border-b border-border/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary"/>
                    <CardTitle className="text-lg font-medium">Team Members</CardTitle>
                  </div>
                  <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                    {members.length} Members
                  </Badge>
                </div>
                <CardDescription>
                  Manage roles and access permissions for your team.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 p-0">
                <div className="max-h-[600px] overflow-y-auto">
                   <div className="divide-y divide-border/10">
                      {members.map((member) => (<div key={member.id} className="flex items-center justify-between p-4 bg-transparent hover:bg-muted/30 transition-colors">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 border border-border/50 ring-2 ring-background">
                              <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                {member.avatar || member.name.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="font-semibold text-sm text-foreground truncate">{member.name}</p>
                                {member.status === "Pending" && (<Badge variant="outline" className="text-[10px] leading-none px-1 py-0 h-4 bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                                    INVITED
                                  </Badge>)}
                              </div>
                              <p className="text-xs text-muted-foreground truncate">{member.email}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4">
                            <Select value={member.role} onValueChange={(val) => handleUpdateRole(member.id, val)}>
                              <SelectTrigger className="w-[120px] h-8 text-xs border-border/40 bg-background/50">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Admin">Admin</SelectItem>
                                <SelectItem value="Developer">Developer</SelectItem>
                                <SelectItem value="Viewer">Viewer</SelectItem>
                              </SelectContent>
                            </Select>

                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => handleRemoveMember(member.id, member.name)}>
                              <Trash2 className="h-4 w-4"/>
                            </Button>
                          </div>
                        </div>))}
                   </div>
                </div>
              </CardContent>
            </Card>

            {/* Invite Form */}
            <Card className="border-border/50 bg-card/60 shadow-lg relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"/>
               <CardHeader className="pb-3 border-b border-border/10">
                 <div className="flex items-center gap-2">
                   <UserPlus className="h-5 w-5 text-primary"/>
                   <CardTitle className="text-lg font-medium">Invite New Member</CardTitle>
                 </div>
               </CardHeader>
               <CardContent className="pt-6">
                 <form onSubmit={handleInviteMember} className="grid sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-6 space-y-2">
                      <Label htmlFor="email" className="text-xs">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        <Input id="email" type="email" placeholder="colleague@base.com" className="pl-10" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)}/>
                      </div>
                    </div>
                    <div className="sm:col-span-4 space-y-2">
                      <Label htmlFor="role" className="text-xs">Project Role</Label>
                      <Select value={inviteRole} onValueChange={(val) => setInviteRole(val)}>
                        <SelectTrigger id="role">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Admin">Administrator</SelectItem>
                          <SelectItem value="Developer">Developer</SelectItem>
                          <SelectItem value="Viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="sm:col-span-2 flex items-end">
                      <Button type="submit" className="w-full">
                        Invite
                      </Button>
                    </div>
                 </form>
               </CardContent>
            </Card>

            {/* Permission Matrix Preview */}
            <Card className="border-border/50 bg-card/50 border-dashed">
               <CardContent className="p-4">
                 <div className="flex items-start gap-3">
                   <Shield className="h-5 w-5 text-muted-foreground mt-0.5"/>
                   <div className="space-y-1">
                     <p className="text-xs font-semibold text-foreground uppercase tracking-wider">Role Permissions Guide</p>
                     <div className="grid sm:grid-cols-3 gap-4 pt-2">
                       <div className="space-y-1">
                         <Badge variant="default" className="text-[10px] scale-90 -ml-1">Admin</Badge>
                         <p className="text-[10px] text-muted-foreground italic">Full team & repository control</p>
                       </div>
                       <div className="space-y-1">
                         <Badge variant="secondary" className="text-[10px] scale-90 -ml-1">Developer</Badge>
                         <p className="text-[10px] text-muted-foreground italic">Code analysis & reporting access</p>
                       </div>
                       <div className="space-y-1">
                         <Badge variant="outline" className="text-[10px] scale-90 -ml-1">Viewer</Badge>
                         <p className="text-[10px] text-muted-foreground italic">Read-only dashboard visibility</p>
                       </div>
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
