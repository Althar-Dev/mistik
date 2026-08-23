"use client";

import { useState, useEffect } from "react";
import { 
  Link2, 
  Globe, 
  BarChart3, 
  Plus, 
  Zap,
  MoreVertical,
  ArrowRightLeft,
  LayoutDashboard,
  Search,
  Bell,
  Terminal,
  LogOut,
  ChevronRight,
  Menu,
  Activity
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
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger,
  SheetTitle,
  SheetDescription,
  SheetHeader
} from "@/components/ui/sheet";

export default function MistikDashboard() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setMounted(true);
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground font-body">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 flex-col border-r bg-white z-20">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-14 md:h-16 border-b flex items-center justify-between px-4 md:px-6 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3 flex-1">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden rounded-lg h-9 w-9">
                  <Menu size={18} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-60">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation Menu</SheetTitle>
                  <SheetDescription>Access Mistik dashboard modules and system tools.</SheetDescription>
                </SheetHeader>
                <SidebarContent />
              </SheetContent>
            </Sheet>
            
            <div className="relative w-full max-w-[240px] hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input className="pl-9 h-8 bg-muted/50 border-none rounded-lg text-xs transition-all focus:bg-white focus:ring-1 focus:ring-black/5" placeholder="Find objects..." />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-green-50 border border-green-100 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-green-700 uppercase tracking-tight">System Live</span>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="rounded-full w-8 h-8"><Bell size={16} /></Button>
              <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-white text-[9px] font-bold">A</div>
            </div>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#fafafa]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h1 className="text-xl md:text-2xl font-headline font-bold text-black tracking-tight">Logic Rotator</h1>
              <p className="text-muted-foreground text-[11px] md:text-xs font-medium">Monitoring failover clusters & domain distribution.</p>
            </div>
            <Button className="bg-black text-white hover:bg-black/90 font-bold px-4 h-9 rounded-lg shadow-sm transition-transform active:scale-95 text-xs">
              <Plus className="w-3.5 h-3.5 mr-1.5" /> New Shortlink
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <StatCard label="Shortlinks" value="1,284" sub="+12 today" icon={<Link2 size={16} />} />
            <StatCard label="Domains" value="42" sub="3 Offline" icon={<Globe size={16} />} />
            <StatCard label="Traffic" value="892k" sub="+4.2% week" icon={<BarChart3 size={16} />} />
            <StatCard label="Rotations" value="12,042" sub="Active" icon={<ArrowRightLeft size={16} />} />
          </div>

          <div className="grid lg:grid-cols-12 gap-4 md:gap-6">
            {/* Domain Pool Table */}
            <Card className="lg:col-span-8 rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5 overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between py-3 px-4 border-b border-black/5 space-y-0">
                <CardTitle className="text-[10px] font-headline font-bold uppercase tracking-widest text-muted-foreground">Domain Cluster Pool</CardTitle>
                <Button variant="ghost" size="sm" className="rounded-md px-2 text-[10px] font-bold uppercase h-6 hover:bg-muted">Configure</Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-black/5">
                      <TableHead className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider py-2 pl-4">Node Domain</TableHead>
                      <TableHead className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider py-2 hidden sm:table-cell">Status</TableHead>
                      <TableHead className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider py-2">Uptime</TableHead>
                      <TableHead className="w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <DomainRow name="link-x.studio" status="Active" latency="42ms" health="99.2%" />
                    <DomainRow name="fast-rotator.io" status="Active" latency="120ms" health="98.5%" />
                    <DomainRow name="proxy-node.net" status="Error" latency="--" health="0%" error />
                    <DomainRow name="secure-path.org" status="Active" latency="85ms" health="99.9%" />
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* System Console */}
            <Card className="lg:col-span-4 bg-[#0a0a0a] text-white rounded-xl shadow-lg border-none flex flex-col min-h-[280px]">
              <CardHeader className="py-3 px-4 border-b border-white/5 space-y-0">
                <CardTitle className="text-[9px] font-headline flex items-center gap-2 uppercase tracking-widest opacity-60 font-bold">
                  <Terminal size={14} className="text-white" /> System Live Output
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 flex-1 overflow-hidden">
                <div className="font-code text-[10px] space-y-2 opacity-90 leading-snug overflow-auto h-full max-h-[300px] scrollbar-hide">
                  <p className="text-emerald-400 flex items-center gap-1.5"><Activity size={10} /> [OK] Rotator cluster initialized</p>
                  <p className="text-white/50">[INFO] Traffic redirected to link-x.studio</p>
                  <p className="text-red-400 font-medium">[ERR] Node proxy-node.net is unreachable</p>
                  <p className="text-amber-400">[WARN] Failover triggered: secure-path.org</p>
                  <p className="text-white/50">[INFO] Latency check completed (avg 68ms)</p>
                  <p className="text-white/30 italic animate-pulse mt-2">Listening for socket events...</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="h-8 border-t bg-white px-4 md:px-6 flex items-center justify-between text-[9px] font-bold uppercase tracking-tight text-muted-foreground/60">
          <div className="flex gap-4 md:gap-6">
            <span className="flex items-center gap-1">Node: Singapore-01</span>
            <span className="hidden sm:inline">Build: 2.4.0-stable</span>
          </div>
          <div>
            {mounted ? `SYS CLOCK: ${time}` : "00:00:00"}
          </div>
        </footer>
      </main>
    </div>
  );
}

function SidebarContent() {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-5 md:p-6 flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-7 h-7 bg-black flex items-center justify-center rounded-lg">
            <Zap className="text-white w-3.5 h-3.5" />
          </div>
          <span className="text-lg font-headline font-bold tracking-tighter">Mistik</span>
        </Link>
      </div>
      <nav className="flex-1 px-3 space-y-0.5 mt-2">
        <NavItem icon={<LayoutDashboard size={16} />} label="Overview" active />
        <NavItem icon={<Link2 size={16} />} label="Shortlinks" />
        <NavItem icon={<Globe size={16} />} label="Domains" />
        <NavItem icon={<BarChart3 size={16} />} label="Analytics" />
        <NavItem icon={<ArrowRightLeft size={16} />} label="Rotator" />
      </nav>
      <div className="p-3 border-t">
        <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer group">
          <div className="w-7 h-7 rounded-md bg-black flex items-center justify-center text-white text-[9px] font-bold">A</div>
          <div className="flex-1 overflow-hidden">
            <p className="text-[11px] font-bold truncate">Admin Node</p>
            <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-tighter">Connected</p>
          </div>
          <LogOut size={12} className="text-muted-foreground group-hover:text-black" />
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-bold transition-all cursor-pointer ${
      active ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:bg-muted/80 hover:text-black"
    }`}>
      <span className={active ? "text-white" : "text-muted-foreground/60 transition-colors"}>{icon}</span>
      <span className="flex-1">{label}</span>
      {active && <ChevronRight size={10} className="opacity-40" />}
    </div>
  );
}

function StatCard({ label, value, sub, icon }: { label: string, value: string, sub: string, icon: React.ReactNode }) {
  return (
    <Card className="rounded-xl border-black/5 shadow-sm hover:shadow-md transition-all duration-300">
      <CardContent className="p-3 md:p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="p-1.5 bg-muted rounded-md text-black">{icon}</div>
          <span className="text-[8px] font-bold px-1.5 py-0.5 bg-muted/50 rounded-full text-muted-foreground">{sub}</span>
        </div>
        <h3 className="text-lg md:text-xl font-headline font-bold tracking-tight text-black leading-tight">{value}</h3>
        <p className="text-[8px] text-muted-foreground uppercase font-bold mt-0.5 tracking-wider">{label}</p>
      </CardContent>
    </Card>
  );
}

function DomainRow({ name, status, latency, health, error = false }: { name: string, status: string, latency: string, health: string, error?: boolean }) {
  return (
    <TableRow className="hover:bg-muted/30 border-b border-black/5 last:border-none">
      <TableCell className="font-bold text-[11px] py-3 text-black pl-4">{name}</TableCell>
      <TableCell className="hidden sm:table-cell py-3">
        <Badge variant={error ? "destructive" : "secondary"} className={`text-[7px] font-bold uppercase px-1.5 py-0 rounded-md ${!error ? "bg-emerald-50 text-emerald-700 border-emerald-100" : ""}`}>
          {status}
        </Badge>
      </TableCell>
      <TableCell className="font-bold text-[10px] text-black py-3">{health}</TableCell>
      <TableCell className="text-right py-3 pr-2">
        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-md hover:bg-muted"><MoreVertical size={12} /></Button>
      </TableCell>
    </TableRow>
  );
}
