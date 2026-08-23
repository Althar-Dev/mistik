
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
  LogOut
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
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r bg-white z-20">
        <div className="p-6 border-b flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black flex items-center justify-center rounded">
              <Zap className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-headline tracking-tighter font-bold">STStudio</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="Overview" active />
          <NavItem icon={<Link2 size={18} />} label="Shortlinks" />
          <NavItem icon={<Globe size={18} />} label="Domain Pool" />
          <NavItem icon={<BarChart3 size={18} />} label="Analytics" />
          <NavItem icon={<ArrowRightLeft size={18} />} label="Rotator Config" />
          <NavItem icon={<ShieldCheck size={18} />} label="Failover Logs" />
        </nav>
        <div className="p-4 border-t">
          <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted cursor-pointer transition-colors group">
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold font-headline">ST</div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate">Admin Node</p>
              <p className="text-[10px] text-muted-foreground uppercase font-medium">API: Connected</p>
            </div>
            <Link href="/">
              <LogOut size={16} className="text-muted-foreground hover:text-black" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-10 h-9 bg-muted/50 border-none focus-visible:ring-1" placeholder="Search link ID or domain..." />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="hidden sm:flex border-black text-black font-bold text-[10px] tracking-wider uppercase">
              System Stable
            </Badge>
            <Button variant="ghost" size="icon"><Bell size={18} /></Button>
            <Button variant="ghost" size="icon" className="lg:hidden"><LayoutDashboard size={18} /></Button>
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="p-6 md:p-8 space-y-8 overflow-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-headline font-bold">Logic Rotator</h1>
              <p className="text-muted-foreground mt-1 text-sm font-medium">Manage automated failover and shortlink distribution.</p>
            </div>
            <Button className="bg-black text-white hover:bg-black/90 font-bold px-6 h-10 shadow-lg">
              <Plus className="w-4 h-4 mr-2" /> New Shortlink
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="Total Shortlinks" value="1,284" sub="+12 today" icon={<Link2 size={20} />} />
            <StatCard label="Active Domains" value="42" sub="3 Offline" icon={<Globe size={20} />} />
            <StatCard label="Total Hits" value="892.4k" sub="+4.2% week" icon={<BarChart3 size={20} />} />
            <StatCard label="Rotations" value="12,042" sub="Failover active" icon={<ArrowRightLeft size={20} />} />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Domain Pool Table */}
            <Card className="lg:col-span-2 shadow-sm border-2">
              <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
                <CardTitle className="text-sm font-headline font-bold uppercase tracking-[0.1em]">Domain Pool Monitoring</CardTitle>
                <Button variant="outline" size="sm" className="h-8 text-[10px] font-bold uppercase tracking-wider">Refresh Status</Button>
              </CardHeader>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-none">
                      <TableHead className="text-[10px] font-bold text-black uppercase tracking-widest">Domain</TableHead>
                      <TableHead className="text-[10px] font-bold text-black uppercase tracking-widest">Status</TableHead>
                      <TableHead className="text-[10px] font-bold text-black uppercase tracking-widest">Latency</TableHead>
                      <TableHead className="text-[10px] font-bold text-black uppercase tracking-widest">Health</TableHead>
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
            <Card className="bg-black text-white shadow-2xl border-none">
              <CardHeader className="pb-2 border-b border-white/10">
                <CardTitle className="text-[10px] font-headline flex items-center gap-2 uppercase tracking-widest opacity-80 font-bold">
                  <Terminal size={14} /> System Log
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="font-code text-[11px] space-y-3 opacity-90 leading-relaxed">
                  <p className="text-green-400">[OK] Failover engine initialized</p>
                  <p className="text-white/60">[INFO] Request from 192.168.1.1 redirected</p>
                  <p className="text-red-400">[ERR] Domain proxy-node.net unreachable</p>
                  <p className="text-yellow-400">[WARN] Switching to secure-path.org</p>
                  <p className="text-white/60">[INFO] Analytics heartbeat sent</p>
                  <p className="text-blue-400 font-bold tracking-tight">[STStudio] New shortlink created: /promo-2024</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="h-10 border-t bg-white px-6 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mt-auto">
          <div className="flex gap-6">
            <span>Uptime: 99.99%</span>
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
    <div className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-bold transition-colors cursor-pointer ${
      active ? "bg-black text-white shadow-md" : "text-muted-foreground hover:bg-muted hover:text-black"
    }`}>
      {icon}
      <span>{label}</span>
    </div>
  );
}

function StatCard({ label, value, sub, icon }: { label: string, value: string, sub: string, icon: React.ReactNode }) {
  return (
    <Card className="shadow-sm border-2">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 bg-muted/50 rounded text-black">{icon}</div>
          <Badge variant="ghost" className="text-[9px] font-bold tracking-tighter uppercase opacity-60">{sub}</Badge>
        </div>
        <h3 className="text-3xl font-headline font-bold tracking-tight">{value}</h3>
        <p className="text-[10px] text-muted-foreground uppercase font-bold mt-1 tracking-widest">{label}</p>
      </CardContent>
    </Card>
  );
}

function DomainRow({ name, status, latency, health, error = false }: { name: string, status: string, latency: string, health: string, error?: boolean }) {
  return (
    <TableRow className="hover:bg-muted/30 border-b border-muted/20">
      <TableCell className="font-bold text-sm tracking-tight">{name}</TableCell>
      <TableCell>
        <Badge variant={error ? "destructive" : "outline"} className={`text-[9px] font-bold uppercase tracking-wider ${!error ? "bg-green-50 text-green-700 border-green-200" : ""}`}>
          {status}
        </Badge>
      </TableCell>
      <TableCell className="font-code text-xs opacity-70">{latency}</TableCell>
      <TableCell className="font-bold text-sm">{health}</TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical size={14} /></Button>
      </TableCell>
    </TableRow>
  );
}
