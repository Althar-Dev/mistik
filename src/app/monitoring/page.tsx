
"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Server,
  Cpu,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Activity,
  RefreshCw
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCollection, useUser, useFirestore } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

export default function MonitoringPage() {
  const { user } = useUser();
  const db = useFirestore();
  
  // Simulated metrics state
  const [metrics, setMetrics] = useState({
    cpu: 24,
    ram: 4.2,
    latency: 12
  });

  // Fetch real domains from Firestore
  const domainsQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "domains"),
      where("userId", "==", user.uid)
    );
  }, [db, user]);

  const { data: domains, loading } = useCollection(domainsQuery);

  // Simulation effect for "realtime" feel
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpu: Math.max(10, Math.min(95, prev.cpu + (Math.random() * 4 - 2))),
        ram: Math.max(2, Math.min(7.8, prev.ram + (Math.random() * 0.2 - 0.1))),
        latency: Math.max(5, Math.min(150, prev.latency + (Math.random() * 6 - 3)))
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  const offlineCount = domains?.filter((d: any) => d.status === "Offline").length || 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">System Monitoring</h2>
          <p className="text-xs text-black font-bold">Real-time infrastructure health and node performance metrics.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000000]">
          <RefreshCw size={14} className="animate-spin-slow text-[#7C3AED]" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Live stream active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MonitorCard 
          label="Global CPU Load" 
          value={`${metrics.cpu.toFixed(0)}%`} 
          status={metrics.cpu > 80 ? "Critical" : "Normal"}
          icon={<Cpu size={20} />}
          color="yellow"
        />
        <MonitorCard 
          label="Memory Usage" 
          value={`${metrics.ram.toFixed(1)}GB / 8GB`} 
          status="Optimized"
          icon={<Server size={20} />}
          color="mint"
        />
        <MonitorCard 
          label="Network Latency" 
          value={`${metrics.latency.toFixed(0)}ms`} 
          status={metrics.latency > 100 ? "Delayed" : "Fast"}
          icon={<Zap size={20} />}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF] flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <Activity size={16} /> Node Status Logs
            </CardTitle>
            {offlineCount > 0 && (
              <Badge variant="destructive" className="animate-pulse">
                {offlineCount} Nodes Down
              </Badge>
            )}
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            {domains && domains.length > 0 ? (
              domains.map((domain: any) => (
                <StatusLog 
                  key={domain.id}
                  node={domain.name} 
                  status={domain.status} 
                  time="Updated now" 
                  warning={domain.status === "Offline" || domain.status === "Maintenance"} 
                />
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-xs font-bold text-gray-500">No active nodes detected in cluster.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6 space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-tight">Cluster Health</h3>
            <div className="w-full h-4 bg-[#F5F3FF] border-2 border-black rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#10B981] transition-all duration-1000" 
                style={{ width: `${domains && domains.length > 0 ? ((domains.length - offlineCount) / domains.length) * 100 : 0}%` }}
              />
            </div>
            <p className="text-[10px] font-bold text-gray-600">
              {domains?.length || 0} Total Nodes | {domains?.length ? domains.length - offlineCount : 0} Healthy
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t-2 border-black">
            <h3 className="text-sm font-bold uppercase tracking-tight">Security Status</h3>
            <div className="flex items-center gap-3 p-3 bg-[#F5F3FF] border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000000]">
              <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center text-white border border-black">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <p className="text-xs font-bold">Firewall Active</p>
                <p className="text-[9px] font-bold text-gray-500 uppercase">Protecting 102 entry points</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-[#F5F3FF] border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000000]">
              <div className="w-8 h-8 rounded-lg bg-[#06B6D4] flex items-center justify-center text-black border border-black">
                <Zap size={16} />
              </div>
              <div>
                <p className="text-xs font-bold">SSL Guard</p>
                <p className="text-[9px] font-bold text-gray-500 uppercase">Auto-renewal enabled</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function MonitorCard({ label, value, status, icon, color }: { label: string, value: string, status: string, icon: React.ReactNode, color: 'yellow' | 'mint' | 'purple' }) {
  const bgClasses = {
    yellow: "bg-[#06B6D4]",
    mint: "bg-[#10B981]",
    purple: "bg-[#8B5CF6]"
  }[color];

  return (
    <div className={`${bgClasses} p-5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_#000000] space-y-3 hover:-translate-y-1 transition-all`}>
      <div className="flex justify-between items-start text-white">
        <div className="p-2 bg-white border-2 border-black rounded-xl text-black shadow-[2px_2px_0px_0px_#000000]">{icon}</div>
        <Badge variant="outline" className="bg-white text-black font-bold border-black">{status}</Badge>
      </div>
      <div>
        <h4 className="text-3xl font-headline font-bold text-white leading-none">{value}</h4>
        <p className="text-[10px] font-bold text-white/90 uppercase tracking-widest mt-1">{label}</p>
      </div>
    </div>
  );
}

function StatusLog({ node, status, time, warning = false }: { node: string, status: string, time: string, warning?: boolean }) {
  return (
    <div className={`flex items-center justify-between p-3.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000000] transition-all hover:bg-white ${warning ? 'bg-[#7C3AED]/5' : 'bg-[#F5F3FF]'}`}>
      <div className="flex items-center gap-3">
        {warning ? (
          <div className="p-1 bg-[#7C3AED] rounded-md border border-black shadow-[1px_1px_0px_0px_#000000]">
            <AlertTriangle size={14} className="text-white" />
          </div>
        ) : (
          <div className="p-1 bg-[#10B981] rounded-md border border-black shadow-[1px_1px_0px_0px_#000000]">
            <CheckCircle2 size={14} className="text-white" />
          </div>
        )}
        <div className="flex flex-col">
          <span className="text-xs font-bold text-black">{node}</span>
          <span className="text-[9px] font-bold text-gray-500 uppercase">{time}</span>
        </div>
      </div>
      <Badge variant={warning ? "destructive" : "mint"} className="text-[9px] px-2 py-0 h-5 border-black">
        {status}
      </Badge>
    </div>
  );
}
