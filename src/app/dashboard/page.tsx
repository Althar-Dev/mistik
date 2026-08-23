"use client";

import { useState, useEffect } from "react";
import { 
  Link2, 
  Globe, 
  BarChart3, 
  ArrowRightLeft,
  Terminal,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { SidebarContent } from "@/components/dash-sidebar";
import { DashHeader } from "@/components/dash-header";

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
        <DashHeader />

        {/* Dashboard Area */}
        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#fafafa]">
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
                      <TableHead className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider py-2">Health</TableHead>
                      <TableHead className="w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <DomainRow name="link-x.studio" status="Active" health="99.2%" />
                    <DomainRow name="fast-rotator.io" status="Active" health="98.5%" />
                    <DomainRow name="proxy-node.net" status="Error" health="0%" error />
                    <DomainRow name="secure-path.org" status="Active" health="99.9%" />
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

function DomainRow({ name, status, health, error = false }: { name: string, status: string, health: string, error?: boolean }) {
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
        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-md hover:bg-muted">
          <Activity size={12} className="opacity-50" />
        </Button>
      </TableCell>
    </TableRow>
  );
}
