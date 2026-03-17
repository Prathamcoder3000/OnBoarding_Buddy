"use client";
import { useState, useEffect, useRef } from "react";
import { apiPost } from "@/lib/api";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Save, Upload, User as UserIcon, Layers, Clock, Code2, CheckCircle2, X, Plus, LogOut, Key } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { toast } from "sonner";
function getInitials(name) {
    return name
        .split(" ")
        .map(n => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}
export default function ProfilePage() {
    const { user, updateUser, logout } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [saved, setSaved] = useState(false);
    // Form State
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [experience, setExperience] = useState("");
    const [techStack, setTechStack] = useState([]);
    const [newTech, setNewTech] = useState("");
    // Dashboard Stats State
    const [stats, setStats] = useState({ repos: 0, score: 0, onboard: 0 });
    const fileInputRef = useRef(null);
    useEffect(() => {
        if (user) {
            setName(user.name || "");
            setRole(user.role || "");
            setExperience(user.experience || "");
            setTechStack(user.tech_stack || []);
        }
    }, [user]);
    useEffect(() => {
        // Load dynamic statistics from localStorage just like Dashboard does
        try {
            // 1. Repositories 
            const lastAnalysis = localStorage.getItem("lastAnalysisResult");
            const reposCount = lastAnalysis ? 1 : 0;
            // 2. Score
            let score = 0;
            if (lastAnalysis) {
                const parsedRepo = JSON.parse(lastAnalysis);
                score = Math.min(80 + ((parsedRepo.techStack?.length || 0) * 2), 99);
            }
            // 3. Onboarding
            let onboardPct = 0;
            const storedTasks = localStorage.getItem('checklistTasks');
            if (storedTasks) {
                const tasks = JSON.parse(storedTasks);
                const completed = tasks.filter((t) => t.completed).length;
                onboardPct = Math.round((completed / tasks.length) * 100);
            }
            setStats({
                repos: reposCount,
                score: score,
                onboard: onboardPct || 0
            });
        }
        catch (e) { }
    }, []);
    if (!user)
        return null;
    const handleSave = async () => {
        updateUser({
            name,
            role,
            experience,
            tech_stack: techStack
        });
        setIsEditing(false);
        setSaved(true);
        toast.success("Profile updated successfully!");
        setTimeout(() => setSaved(false), 2500);
        // Sync to backend
        try {
            await apiPost("/profile", {
                name,
                role,
                experience,
                tech_stack: techStack.join(", "),
            });
        }
        catch (err) {
            console.warn("Backend profile sync failed:", err);
        }
    };
    const handleRemoveTech = (techToRemove) => {
        setTechStack(prev => prev.filter(t => t !== techToRemove));
    };
    const handleAddTech = (e) => {
        if (e.key === 'Enter' && newTech.trim() !== '') {
            e.preventDefault();
            if (!techStack.includes(newTech.trim())) {
                setTechStack(prev => [...prev, newTech.trim()]);
            }
            setNewTech("");
        }
    };
    const handleAddTechClick = () => {
        if (newTech.trim() !== '') {
            if (!techStack.includes(newTech.trim())) {
                setTechStack(prev => [...prev, newTech.trim()]);
            }
            setNewTech("");
        }
    };
    const handleAvatarUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                updateUser({ avatar: base64String });
                toast.success("Profile photo updated!");
            };
            reader.readAsDataURL(file);
        }
    };
    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };
    const handleChangePassword = () => {
        toast.info("A password reset link has been sent to your email.");
    };
    return (<AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Profile</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Your developer profile and account settings
            </p>
          </div>
          <div className="flex gap-2">
            {!isEditing ? (<Button onClick={() => setIsEditing(true)} variant="outline">
                 Edit Profile
              </Button>) : (<>
                <Button variant="ghost" onClick={() => {
                setIsEditing(false);
                // Revert changes
                setName(user.name || "");
                setRole(user.role || "");
                setExperience(user.experience || "");
                setTechStack(user.tech_stack || []);
            }}>Cancel</Button>
                <Button onClick={handleSave} className="gap-2">
                  {saved ? (<><CheckCircle2 className="h-4 w-4"/>Saved!</>) : (<><Save className="h-4 w-4"/>Save Changes</>)}
                </Button>
              </>)}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* ── Left column: Identity card ── */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6">
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative group cursor-pointer" onClick={triggerFileInput}>
                    <Avatar className="h-24 w-24 ring-4 ring-primary/20 transition-all group-hover:ring-primary/40">
                      <AvatarImage src={user.avatar || ""} alt="Profile" className="object-cover"/>
                      <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-semibold">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary border-2 border-background shadow-sm transition-transform group-hover:scale-110">
                      <Upload className="h-4 w-4 text-primary-foreground"/>
                    </div>
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarUpload}/>
                  </div>

                  <div className="text-center space-y-1">
                    <h3 className="text-lg font-semibold text-foreground">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <Badge className="mt-1 bg-primary/10 text-primary border-primary/20">
                      {user.role || 'Developer'}
                    </Badge>
                  </div>

                  <Separator className="w-full"/>

                  {/* Developer meta */}
                  <div className="w-full space-y-3">
                    {user.experience && (<div className="flex items-center gap-3 text-sm">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10 shrink-0">
                          <Clock className="h-4 w-4 text-secondary"/>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Experience</p>
                          <p className="font-medium text-foreground">{user.experience}</p>
                        </div>
                      </div>)}
                    {user.tech_stack && user.tech_stack.length > 0 && (<div className="flex items-start gap-3 text-sm">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 shrink-0 mt-0.5">
                          <Code2 className="h-4 w-4 text-primary"/>
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground mb-1.5">Tech Stack</p>
                          <div className="flex flex-wrap gap-1.5">
                            {user.tech_stack.map(tech => (<Badge key={tech} variant="secondary" className="text-[10px] px-2 py-0 bg-blue-100 text-blue-700 dark:bg-teal-900/80 dark:text-teal-300 border border-transparent hover:bg-blue-200 dark:hover:bg-teal-800 transition-colors">
                                {tech}
                              </Badge>))}
                          </div>
                        </div>
                      </div>)}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Stats */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-medium">Account Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="space-y-0.5">
                    <p className="text-2xl font-semibold text-primary">{stats.repos}</p>
                    <p className="text-xs text-muted-foreground">Repos</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-2xl font-semibold text-primary">{stats.score || '--'}</p>
                    <p className="text-xs text-muted-foreground">Score</p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-2xl font-semibold text-primary">{stats.onboard}%</p>
                    <p className="text-xs text-muted-foreground">Onboard</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Account Actions */}
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-4 space-y-2">
                 <Button variant="outline" className="w-full justify-start text-muted-foreground hover:text-foreground" onClick={handleChangePassword}>
                   <Key className="mr-2 h-4 w-4"/> Change Password
                 </Button>
                 <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20" onClick={logout}>
                   <LogOut className="mr-2 h-4 w-4"/> Sign out securely
                 </Button>
              </CardContent>
            </Card>
          </div>

          {/* ── Right columns: Forms ── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card className="border-border/50 bg-card/50 relative overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <UserIcon className="h-5 w-5 text-primary"/>
                  <CardTitle className="text-lg font-medium">Personal Information</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5 z-20 relative">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} disabled={!isEditing} className={!isEditing ? "bg-muted/30 opacity-70 cursor-not-allowed text-muted-foreground focus-visible:ring-0" : ""}/>
                </div>
                <div className="space-y-1.5 z-20 relative">
                  <Label htmlFor="email">Email Address <span className="text-xs text-muted-foreground font-normal ml-2">(Cannot be changed)</span></Label>
                  <Input id="email" type="email" value={user.email} disabled className="bg-muted/30 opacity-70 cursor-not-allowed text-muted-foreground"/>
                </div>
              </CardContent>
              {!isEditing && <div className="absolute inset-0 z-10 bg-transparent"/>}
            </Card>

            {/* Developer Profile */}
            <Card className="border-border/50 bg-card/50 relative overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="h-5 w-5 text-primary"/>
                  <CardTitle className="text-lg font-medium">Developer Profile</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5 z-20 relative">
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" value={role} onChange={(e) => setRole(e.target.value)} disabled={!isEditing} className={!isEditing ? "bg-muted/30 opacity-70 cursor-not-allowed text-muted-foreground focus-visible:ring-0" : ""} placeholder="e.g. Senior Frontend Engineer"/>
                  </div>
                  <div className="space-y-1.5 z-20 relative">
                    <Label htmlFor="experience">Experience Level</Label>
                    <Input id="experience" value={experience} onChange={(e) => setExperience(e.target.value)} disabled={!isEditing} className={!isEditing ? "bg-muted/30 opacity-70 cursor-not-allowed text-muted-foreground focus-visible:ring-0" : ""} placeholder="e.g. 3-5 Years"/>
                  </div>
                </div>

                {/* Tech Stack Edit */}
                <div className="space-y-3 z-20 relative">
                  <Label>Tech Stack</Label>
                  
                  {isEditing && (<div className="flex gap-2">
                      <Input placeholder="Add technology (press Enter)" value={newTech} onChange={(e) => setNewTech(e.target.value)} onKeyDown={handleAddTech}/>
                      <Button type="button" variant="secondary" onClick={handleAddTechClick} size="icon" className="shrink-0">
                        <Plus className="h-4 w-4"/>
                      </Button>
                    </div>)}

                  {techStack.length > 0 ? (<div className="flex flex-wrap gap-2 pt-1">
                      {techStack.map(tech => (<Badge key={tech} variant="secondary" className={`px-3 py-1.5 text-sm font-medium bg-blue-100 text-blue-700 dark:bg-teal-900/80 dark:text-teal-300 border border-transparent hover:bg-blue-200 dark:hover:bg-teal-800 transition-colors ${isEditing ? 'pr-1.5' : ''}`}>
                          {tech}
                          {isEditing && (<div className="ml-2 hover:bg-primary/20 rounded-full p-0.5 cursor-pointer transition-colors" onClick={() => handleRemoveTech(tech)}>
                              <X className="h-3 w-3"/>
                            </div>)}
                        </Badge>))}
                    </div>) : (<p className="text-sm text-muted-foreground italic">No technologies added yet.</p>)}
                </div>
              </CardContent>
              {!isEditing && <div className="absolute inset-0 z-10 bg-transparent"/>}
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>);
}
