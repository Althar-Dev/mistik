"use client";

import { useState, useEffect } from "react";
import { 
  Code2, 
  Settings, 
  User, 
  Bell, 
  Search, 
  Globe, 
  ChevronRight, 
  Layout, 
  Terminal, 
  Cpu, 
  Zap, 
  History,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export default function StudioDashboard() {
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar - Persistent on Desktop */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-card/30 backdrop-blur-sm">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Cpu className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">STStudio</span>
        </div>

        <ScrollArea className="flex-1 px-4">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-3 px-2">Main Menu</p>
              <nav className="space-y-1">
                <NavItem icon={<Layout className="w-4 h-4" />} label="Dashboard" active />
                <NavItem icon={<Code2 className="w-4 h-4" />} label="Editor" />
                <NavItem icon={<History className="w-4 h-4" />} label="Recent Work" />
              </nav>
            </div>

            <div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-3 px-2">Workspaces</p>
              <nav className="space-y-1">
                <NavItem icon={<div className="w-2 h-2 rounded-full bg-blue-500" />} label="Logic Architect v1" />
                <NavItem icon={<div className="w-2 h-2 rounded-full bg-indigo-500" />} label="GenAI Prototypes" />
                <Button variant="ghost" className="w-full justify-start gap-3 text-sm text-muted-foreground hover:text-foreground h-9">
                  <Plus className="w-4 h-4" /> New Project
                </Button>
              </nav>
            </div>
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-card/50">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs">JD</div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-[10px] text-muted-foreground truncate">Pro Plan</p>
            </div>
            <Settings className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-background/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-10 bg-muted/30 border-none focus-visible:ring-1 h-9 text-sm" placeholder="Search components, logic, or files..." />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] font-medium text-blue-400 uppercase tracking-widest">System Online</span>
            </div>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Layout className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* Workspace Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Hero Section */}
            <div className="space-y-4">
              <Badge variant="outline" className="px-3 py-1 border-primary/30 text-primary bg-primary/5 rounded-full animate-in fade-in slide-in-from-bottom-2 duration-700">
                Next-Gen Logic Prototyping
              </Badge>
              <h1 className="text-4xl md:text-6xl font-headline font-bold text-gradient tracking-tight leading-tight">
                Design, Architect, <br />Deploy with STStudio
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl">
                The ultimate AI-powered studio for rapid logical architecting. Connect your stack and start building.
              </p>
            </div>

            {/* AI Prompt Area */}
            <Card className="p-1 shadow-2xl bg-gradient-to-br from-blue-500/10 to-indigo-600/10 border-white/5">
              <div className="bg-background rounded-[calc(var(--radius)-4px)] p-2 flex flex-col sm:flex-row gap-2">
                <div className="flex-1 flex items-center px-4">
                  <Zap className="w-5 h-5 text-blue-500 mr-3 hidden sm:block" />
                  <input 
                    className="w-full bg-transparent border-none outline-none py-4 text-lg placeholder:text-muted-foreground/50" 
                    placeholder="Describe the logic you want to build..."
                  />
                </div>
                <Button className="h-auto py-4 px-8 rounded-lg font-bold text-base bg-blue-600 hover:bg-blue-700 shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all">
                  Generate Logic
                </Button>
              </div>
            </Card>

            {/* Tech Stack Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <TechStackItem label="NextJS" active />
              <TechStackItem label="React" active />
              <TechStackItem label="Tailwind" active />
              <TechStackItem label="Genkit" active />
            </div>

            {/* Recent Section */}
            <div className="grid md:grid-cols-2 gap-6 pt-4">
              <ProjectCard 
                title="E-commerce Engine" 
                description="Complex state management logic for a multi-vendor cart system."
                time="2 hours ago"
              />
              <ProjectCard 
                title="Authentication Flow" 
                description="NextAuth integration with custom server-side validation logic."
                time="5 hours ago"
              />
            </div>
          </div>
        </div>

        {/* Footer / Console area */}
        <footer className="h-12 border-t bg-card/50 flex items-center justify-between px-6 text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-green-500" />
              API: Stable
            </span>
            <span className="flex items-center gap-2">
              <Terminal className="w-3 h-3" />
              Terminal: Connected
            </span>
          </div>
          <div>
            {mounted ? `L-TIME: ${currentTime}` : "L-TIME: --:--:--"}
          </div>
        </footer>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={cn(
      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer group",
      active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
    )}>
      <span className={cn("transition-transform", active ? "" : "group-hover:scale-110")}>{icon}</span>
      <span>{label}</span>
      {active && <div className="ml-auto w-1 h-4 bg-primary rounded-full" />}
    </div>
  );
}

function TechStackItem({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <div className={cn(
      "flex items-center gap-2 px-3 py-2 rounded-md border text-xs font-bold transition-all",
      active ? "bg-blue-500/5 border-blue-500/20 text-blue-400" : "bg-card border-white/5 text-muted-foreground"
    )}>
      <div className={cn("w-1.5 h-1.5 rounded-full", active ? "bg-blue-500" : "bg-muted")} />
      {label}
    </div>
  );
}

function ProjectCard({ title, description, time }: { title: string, description: string, time: string }) {
  return (
    <Card className="p-5 hover:border-primary/30 transition-all cursor-pointer group bg-card/30 backdrop-blur-sm">
      <div className="flex justify-between items-start mb-3">
        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
          <Code2 className="w-5 h-5 text-indigo-400" />
        </div>
        <Badge variant="ghost" className="text-[10px]">{time}</Badge>
      </div>
      <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
        {description}
      </p>
      <div className="mt-4 flex items-center text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
        OPEN ARCHITECT <ChevronRight className="w-3 h-3 ml-1" />
      </div>
    </Card>
  );
}