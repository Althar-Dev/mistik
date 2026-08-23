"use client";

import { useState, useEffect } from "react";
import { 
  Link2, 
  Globe, 
  BarChart3, 
  Plus, 
  ShieldCheck, 
  Zap,
  MoreVertical,
  ArrowRightLeft,
  LayoutDashboard,
  Search,
  Bell,
  Terminal,
  LogOut,
  ChevronRight,
  Menu
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function MistikDashboard() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setMounted(true);
    const update = () => setTime(new Date().toLocaleTimeString());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground font-body">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r bg-white z-20">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 md:h-20 border-b flex items-center justify-between px-4 md:px-8 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3 flex-1">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden rounded-lg">
                  <Menu size={20} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            
            <div className="relative w-full max-w-sm hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-9 h-10 bg-muted/50 border-none rounded-xl text-sm transition-all focus:bg-white focus:ring-1 focus:ring-black/5" placeholder="Search link ID..." />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="hidden sm:flex border-black/10 text-black font-bold text-[9px] px-3 py-0.5 tracking-wider uppercase rounded-full">
              Stable
            </Badge>
            <div className="flex items-center gap-1 md:gap-2">
              <Button variant="ghost" size="icon" className="rounded-full w-9 h-9"><Bell size={18} /></Button>
              <div className="w-8 h-8 rounded-full bg-black flex lg:hidden items-center justify-center text-white text-[10px] font-bold">MT</div>
            </div>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="flex-1 p-4 md:p-8 space-y-6 md:space-y-8 overflow-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-headline font-bold text-black">Logic Rotator</h1>
              <p className="text-muted-foreground text-sm md:text-base font-medium">Manage automated failover and distribution.</p>
            </div>
            <Button className="bg-black text-white hover:bg-black/90 font-bold px-5 h-10 rounded-xl shadow-md transition-transform active:scale-95 text-sm">
              <Plus className="w-4 h-4 mr-2" /> New Shortlink
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <StatCard label="Shortlinks" value="1,284" sub="+12" icon={<Link2 size={18} />} />
            <StatCard label="Domains" value="42" sub="3 Offline" icon={<Globe size={18} />} />
            <StatCard label="Hits" value="892k" sub="+4.2%" icon={<BarChart3 size={18} />} />
            <StatCard label="Rotations" value="12k" sub="Active" icon={<ArrowRightLeft size={18} />} />
          </div>

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            {/* Domain Pool Table */}
            <Card className="lg:col-span-2 rounded-[1.5rem] shadow-sm border-black/5">
              <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-black/5 space-y-0">
                <CardTitle className="text-xs md:text-sm font-headline font-bold uppercase tracking-wider">Domain Pool</CardTitle>
                <Button variant="secondary" size="sm" className="rounded-full px-3 text-[9px] font-bold uppercase h-7">Refresh</Button>
              </CardHeader>
              <CardContent className="p-0 sm:p-4">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest py-3">Domain</TableHead>
                      <TableHead className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest py-3 hidden sm:table-cell">Status</TableHead>
                      <TableHead className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest py-3">Health</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <DomainRow name="link-x.studio" status="Active" latency="42ms" health="99.2%" />
                    <DomainRow name="fast-rotator.io" status="Active" latency="120ms" health="98.5%" />
                    <DomainRow name="proxy-node.net" status="Error" latency="--" health="0%" error />
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* System Console */}
            <Card className="bg-black text-white rounded-[1.5rem] shadow-lg border-none flex flex-col min-h-[300px]">
              <CardHeader className="pb-3 border-b border-white/10 space-y-0">
                <CardTitle className="text-[9px] font-headline flex items-center gap-2 uppercase tracking-widest opacity-80 font-bold">
                  <Terminal size={14} className="text-white" /> System Live Log
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 md:p-6 flex-1 overflow-hidden">
                <div className="font-code text-[11px] space-y-3 opacity-90 leading-relaxed overflow-auto max-h-[350px]">
                  <p className="text-green-400 font-medium">[OK] Failover engine initialized</p>
                  <p className="text-white/60 text-[10px]">[INFO] Request from 192.168.1.1 redirected</p>
                  <p className="text-red-400 font-bold">[ERR] Domain proxy-node.net unreachable</p>
                  <p className="text-yellow-400">[WARN] Switching to secure-path.org</p>
                  <p className="text-white/40 italic mt-4 animate-pulse">Waiting for events...</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="h-10 border-t bg-white px-4 md:px-8 flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
          <div className="flex gap-4 md:gap-8">
            <span className="flex items-center gap-1.5"><span className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></span> Uptime: 99.9%</span>
            <span className="hidden sm:inline">API v2.4</span>
          </div>
          <div>
            {mounted ? `UTC: ${time}` : "--:--:--"}
          </div>
        </footer>
      </main>
    </div>
  );
}

function SidebarContent() {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-6 md:p-8 flex items-center gap-2.5">
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-black flex items-center justify-center rounded-lg">
            <Zap className="text-white w-4 h-4" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tighter">Mistik</span>
        </Link>
      </div>
      <nav className="flex-1 px-3 space-y-1 mt-2">
        <NavItem icon={<LayoutDashboard size={18} />} label="Overview" active />
        <NavItem icon={<Link2 size={18} />} label="Shortlinks" />
        <NavItem icon={<Globe size={18} />} label="Domains" />
        <NavItem icon={<BarChart3 size={18} />} label="Analytics" />
        <NavItem icon={<ArrowRightLeft size={18} />} label="Rotator" />
      </nav>
      <div className="p-4 border-t">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer group">
          <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white text-[10px] font-bold">MT</div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold truncate">Admin Node</p>
            <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-tighter">Connected</p>
          </div>
          <LogOut size={14} className="text-muted-foreground group-hover:text-black" />
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
      active ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-black"
    }`}>
      <span className={active ? "text-white" : "text-muted-foreground transition-colors"}>{icon}</span>
      <span className="flex-1">{label}</span>
      {active && <ChevronRight size={12} className="opacity-50" />}
    </div>
  );
}

function StatCard({ label, value, sub, icon }: { label: string, value: string, sub: string, icon: React.ReactNode }) {
  return (
    <Card className="rounded-[1.25rem] border-black/5 shadow-sm hover:translate-y-[-2px] transition-all duration-300">
      <CardContent className="p-4 md:p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-muted rounded-lg text-black">{icon}</div>
          <Badge variant="secondary" className="text-[8px] font-bold px-1.5 rounded-full opacity-70">{sub}</Badge>
        </div>
        <h3 className="text-2xl md:text-3xl font-headline font-bold tracking-tight text-black">{value}</h3>
        <p className="text-[9px] text-muted-foreground uppercase font-bold mt-1 tracking-widest">{label}</p>
      </CardContent>
    </Card>
  );
}

function DomainRow({ name, status, latency, health, error = false }: { name: string, status: string, latency: string, health: string, error?: boolean }) {
  return (
    <TableRow className="hover:bg-muted/30 border-b border-black/5">
      <TableCell className="font-bold text-xs md:text-sm py-4 text-black">{name}</TableCell>
      <TableCell className="hidden sm:table-cell">
        <Badge variant={error ? "destructive" : "secondary"} className={`text-[8px] font-bold uppercase px-2 py-0.5 rounded-full ${!error ? "bg-green-50 text-green-700 border-green-100" : ""}`}>
          {status}
        </Badge>
      </TableCell>
      <TableCell className="font-bold text-xs text-black">{health}</TableCell>
      <TableCell className="text-right p-2">
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full"><MoreVertical size={14} /></Button>
      </TableCell>
    </TableRow>
  );
}
