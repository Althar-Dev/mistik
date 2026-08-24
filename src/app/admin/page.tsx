
"use client";

import React, { useState, useEffect } from "react";
import { 
  Cpu, 
  HardDrive, 
  Wifi, 
  AlertCircle,
  RefreshCw,
  Terminal as TerminalIcon
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function AdminDashboard() {
  const [cpuUsage, setCpuUsage] = useState(32);
  const [ramUsage, setRamUsage] = useState(58);
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(Math.random() * 20) + 20);
      setRamUsage(Math.floor(Math.random() * 10) + 55);
      setTime(new Date().toLocaleTimeString());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-black tracking-tight">System Infrastructure</h1>
          <p className="text-sm text-muted-foreground font-medium mt-1">Real-time telemetry from Singapore-01 clusters.</p>
        </div>
        <Button size="sm" className="bg-black text-white hover:bg-black/90 font-bold h-9 px-4 rounded-xl">
          <RefreshCw size={14} className="mr-2" /> Force Global Sync
        </Button>
      </div>

      {/* Real-time Hardware Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ResourceCard 
          label="CPU load" 
          value={`${cpuUsage}%`} 
          progress={cpuUsage}
          icon={<Cpu size={18} className="text-black" />}
          color="bg-black"
        />
        <ResourceCard 
          label="RAM usage" 
          value={`${ramUsage}%`} 
          progress={ramUsage}
          icon={<HardDrive size={18} className="text-black" />}
          color="bg-black"
        />
        <ResourceCard 
          label="Network throughput" 
          value="892 Mb/s" 
          progress={78}
          icon={<Wifi size={18} className="text-black" />}
          color="bg-black"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Terminal/Log section - Keep it dark for functional feel */}
        <Card className="lg:col-span-2 bg-zinc-950 border-black/5 rounded-2xl overflow-hidden shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 py-3 px-5 bg-black/20">
            <div className="flex items-center gap-2">
              <TerminalIcon size={14} className="text-zinc-500" />
              <CardTitle className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Live kernel logs</CardTitle>
            </div>
            <div className="flex gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
            </div>
          </CardHeader>
          <CardContent className="p-0 font-code text-[11px] leading-relaxed">
            <div className="p-4 space-y-1 text-emerald-500/70 h-[300px] overflow-y-auto custom-scrollbar">
              <p><span className="text-zinc-600">[{time}]</span> INFO: Cluster sync initiated...</p>
              <p><span className="text-zinc-600">[{time}]</span> SUCCESS: Node SG-01-A handshake successful.</p>
              <p><span className="text-zinc-600">[{time}]</span> WARN: Latency spike detected in US-EAST-1 (420ms).</p>
              <p><span className="text-zinc-600">[{time}]</span> INFO: Optimizing database indexing for 'link_rotations'...</p>
              <p><span className="text-zinc-500">[{time}]</span> &gt; root@mistik: systemctl status logic-engine.service</p>
              <p className="text-white font-bold">● logic-engine.service - Mistik Logic Controller</p>
              <p className="pl-4 text-emerald-400">Active: active (running) since Mon 2024-05-20 08:00:12 UTC</p>
              <p className="pl-4">CPU: 4.2s (avg: 2.1%)</p>
              <p><span className="text-zinc-600">[{time}]</span> INFO: Garbage collection completed (released 124MB).</p>
            </div>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card className="bg-white border-black/5 rounded-2xl shadow-sm">
          <CardHeader className="py-4 px-5 border-b border-black/5">
            <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Active alerts</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            <AlertItem 
              type="error"
              title="SSL Expiration"
              desc="Node proxy-03 certificate expires in 48h."
            />
            <AlertItem 
              type="warning"
              title="Database Load"
              desc="Read operations peaking at 85% capacity."
            />
            <AlertItem 
              type="info"
              title="New Admin Session"
              desc="User root logged in from Jakarta, ID."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ResourceCard({ label, value, progress, icon, color }: { label: string, value: string, progress: number, icon: React.ReactNode, color: string }) {
  return (
    <Card className="bg-white border-black/5 rounded-2xl p-5 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center border border-black/5">
          {icon}
        </div>
        <span className="text-2xl font-headline font-bold text-black">{value}</span>
      </div>
      <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">{label}</p>
      <Progress value={progress} className="h-1.5 bg-muted" indicatorClassName={color} />
    </Card>
  );
}

function AlertItem({ title, desc, type }: { title: string, desc: string, type: 'error' | 'warning' | 'info' }) {
  const colors = {
    error: 'bg-red-50 text-red-600 border-red-100',
    warning: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    info: 'bg-blue-50 text-blue-600 border-blue-100',
  };
  
  return (
    <div className={`p-3 rounded-xl border ${colors[type]} flex gap-3`}>
      <AlertCircle size={14} className="shrink-0 mt-0.5" />
      <div>
        <h5 className="text-[11px] font-bold leading-none mb-1">{title}</h5>
        <p className="text-[9px] font-medium opacity-80">{desc}</p>
      </div>
    </div>
  );
}
