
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
  ChevronRight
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

export default function STStudioDashboard() {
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
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col border-r bg-white z-20">
        <div className="p-8 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-9 h-9 bg-black flex items-center justify-center rounded-xl shadow-lg shadow-black/10">
              <Zap className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-headline font-bold tracking-tighter">STStudio</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
          <NavItem icon={<Link2 size={20} />} label="Shortlinks" />
          <NavItem icon={<Globe size={20} />} label="Domain Pool" />
          <NavItem icon={<BarChart3 size={20} />} label="Analytics" />
          <NavItem icon={<ArrowRightLeft size={20} />} label="Rotator Config" />
          <NavItem icon={<ShieldCheck size={20} />} label="Failover Logs" />
        </nav>
        <div className="p-6">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 border border-black/5 hover:bg-muted transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold font-headline">ST</div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate">Admin Node</p>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">API: Connected</p>
            </div>
            <Link href="/">
              <LogOut size={16} className="text-muted-foreground hover:text-black transition-colors" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b flex items-center justify-between px-10 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-11 h-11 bg-muted/50 border-none rounded-xl focus-visible:ring-1 transition-all focus:bg-white focus:soft-shadow" placeholder="Search link ID or domain..." />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Badge variant="outline" className="hidden sm:flex border-black/10 text-black font-bold text-[10px] px-3 py-1 tracking-wider uppercase rounded-full">
              System Stable
            </Badge>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-full"><Bell size={20} /></Button>
              <Button variant="ghost" size="icon" className="lg:hidden rounded-full"><LayoutDashboard size={20} /></Button>
            </div>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="flex-1 p-10 space-y-10 overflow-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-headline font-bold text-black">Logic Rotator</h1>
              <p className="text-muted-foreground text-md font-medium">Manage automated failover and shortlink distribution.</p>
            </div>
            <Button className="bg-black text-white hover:bg-black/90 font-bold px-8 h-12 rounded-2xl shadow-xl shadow-black/10 transition-transform active:scale-95">
              <Plus className="w-5 h-5 mr-2" /> New Shortlink
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard label="Total Shortlinks" value="1,284" sub="+12 today" icon={<Link2 size={22} />} />
            <StatCard label="Active Domains" value="42" sub="3 Offline" icon={<Globe size={22} />} />
            <StatCard label="Total Hits" value="892.4k" sub="+4.2% week" icon={<BarChart3 size={22} />} />
            <StatCard label="Rotations" value="12,042" sub="Failover active" icon={<ArrowRightLeft size={22} />} />
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Domain Pool Table */}
            <Card className="lg:col-span-2 rounded-[2rem] soft-shadow border-none">
              <CardHeader className="flex flex-row items-center justify-between pb-6 border-b border-black/5">
                <CardTitle className="text-lg font-headline font-bold uppercase tracking-[0.1em]">Domain Pool Monitoring</CardTitle>
                <Button variant="secondary" size="sm" className="rounded-full px-4 text-[10px] font-bold uppercase tracking-wider">Refresh Status</Button>
              </CardHeader>
              <CardContent className="pt-8">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] pb-4">Domain</TableHead>
                      <TableHead className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] pb-4">Status</TableHead>
                      <TableHead className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] pb-4">Latency</TableHead>
                      <TableHead className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] pb-4">Health</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <DomainRow name="link-x.studio" status="Active" latency="42ms" health="99.2%" />
                    <DomainRow name="fast-rotator.io" status="Active" latency="120ms" health="98.5%" />
                    <DomainRow name="proxy-node.net" status="Error" latency="--" health="0%" error />
                    <DomainRow name="secure-path.org" status="Active" latency="65ms" health="99.9%" />
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* System Console */}
            <Card className="bg-black text-white rounded-[2rem] shadow-2xl border-none flex flex-col">
              <CardHeader className="pb-4 border-b border-white/10">
                <CardTitle className="text-[10px] font-headline flex items-center gap-3 uppercase tracking-[0.2em] opacity-80 font-bold">
                  <Terminal size={16} className="text-white" /> System Live Log
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-8 flex-1">
                <div className="font-code text-[12px] space-y-4 opacity-90 leading-relaxed overflow-auto max-h-[400px]">
                  <p className="text-green-400 font-medium">[OK] Failover engine initialized</p>
                  <p className="text-white/60">[INFO] Request from 192.168.1.1 redirected</p>
                  <p className="text-red-400 font-bold">[ERR] Domain proxy-node.net unreachable</p>
                  <p className="text-yellow-400">[WARN] Switching to secure-path.org</p>
                  <p className="text-white/60">[INFO] Analytics heartbeat sent</p>
                  <p className="text-blue-400 font-bold">[STStudio] /promo-2024 created</p>
                  <p className="text-white/40 italic mt-4 animate-pulse underline decoration-dotted">Waiting for events...</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="h-12 border-t bg-white px-10 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground bg-white/50 backdrop-blur-sm">
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Uptime: 99.99%</span>
            <span>API v2.4</span>
          </div>
          <div>
            {mounted ? `UTC: ${time}` : "--:--:--"}
          </div>
        </footer>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-[14px] font-bold transition-all cursor-pointer group ${
      active ? "bg-black text-white soft-shadow translate-x-1" : "text-muted-foreground hover:bg-muted hover:text-black hover:translate-x-1"
    }`}>
      <span className={active ? "text-white" : "text-muted-foreground group-hover:text-black transition-colors"}>{icon}</span>
      <span className="flex-1">{label}</span>
      {active && <ChevronRight size={14} className="opacity-50" />}
    </div>
  );
}

function StatCard({ label, value, sub, icon }: { label: string, value: string, sub: string, icon: React.ReactNode }) {
  return (
    <Card className="rounded-[2rem] border-none soft-shadow hover:scale-[1.03] transition-transform duration-300">
      <CardContent className="pt-8">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-muted rounded-2xl text-black soft-shadow border border-black/5">{icon}</div>
          <Badge variant="secondary" className="text-[9px] font-bold px-2 rounded-full opacity-70">{sub}</Badge>
        </div>
        <h3 className="text-4xl font-headline font-bold tracking-tight text-black">{value}</h3>
        <p className="text-[11px] text-muted-foreground uppercase font-bold mt-2 tracking-widest">{label}</p>
      </CardContent>
    </Card>
  );
}

function DomainRow({ name, status, latency, health, error = false }: { name: string, status: string, latency: string, health: string, error?: boolean }) {
  return (
    <TableRow className="hover:bg-muted/30 border-b border-black/5 group">
      <TableCell className="font-bold text-[15px] py-6 text-black group-hover:pl-6 transition-all">{name}</TableCell>
      <TableCell>
        <Badge variant={error ? "destructive" : "secondary"} className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${!error ? "bg-green-50 text-green-700 border-green-100" : ""}`}>
          {status}
        </Badge>
      </TableCell>
      <TableCell className="font-code text-xs opacity-70 text-muted-foreground">{latency}</TableCell>
      <TableCell className="font-bold text-sm text-black">{health}</TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-black/5"><MoreVertical size={16} /></Button>
      </TableCell>
    </TableRow>
  );
}
