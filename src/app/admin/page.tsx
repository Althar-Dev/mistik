"use client";

import React, { useState, useEffect } from "react";
import { 
  Cpu, 
  HardDrive, 
  Wifi, 
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function AdminDashboard() {
  const [cpuUsage, setCpuUsage] = useState(32);
  const [ramUsage, setRamUsage] = useState(58);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(Math.random() * 20) + 20);
      setRamUsage(Math.floor(Math.random() * 10) + 55);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-black tracking-tight">System infrastructure</h1>
          <p className="text-sm text-muted-foreground font-medium mt-1">Real-time telemetry from Singapore-01 clusters.</p>
        </div>
        <Button size="sm" className="bg-black text-white hover:bg-black/90 font-bold h-9 px-4 rounded-xl">
          <RefreshCw size={14} className="mr-2" /> Force global sync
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* System Health Status */}
        <Card className="bg-white border-black/5 rounded-2xl shadow-sm">
          <CardHeader className="py-4 px-5 border-b border-black/5">
            <CardTitle className="text-[11px] font-bold text-muted-foreground tracking-tight">Node health status</CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            <HealthItem label="API Gateway" status="operational" latency="12ms" />
            <HealthItem label="Database Cluster" status="operational" latency="45ms" />
            <HealthItem label="Link Rotator Engine" status="operational" latency="8ms" />
            <HealthItem label="Auth Service" status="operational" latency="15ms" />
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card className="bg-white border-black/5 rounded-2xl shadow-sm">
          <CardHeader className="py-4 px-5 border-b border-black/5">
            <CardTitle className="text-[11px] font-bold text-muted-foreground tracking-tight">Active alerts</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            <AlertItem 
              type="error"
              title="SSL expiration"
              desc="Node proxy-03 certificate expires in 48h."
            />
            <AlertItem 
              type="warning"
              title="Database load"
              desc="Read operations peaking at 85% capacity."
            />
            <AlertItem 
              type="info"
              title="New admin session"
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
      <p className="text-[11px] font-bold text-muted-foreground tracking-tight mb-2">{label}</p>
      <Progress value={progress} className="h-1.5 bg-muted" indicatorClassName={color} />
    </Card>
  );
}

function HealthItem({ label, status, latency }: { label: string, status: string, latency: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-[11px] font-bold text-black">{label}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-[10px] text-muted-foreground font-medium">{latency}</span>
        <span className="text-[10px] font-bold text-emerald-600">{status}</span>
      </div>
    </div>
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
