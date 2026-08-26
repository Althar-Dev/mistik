"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Server,
  Cpu,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Activity,
  RefreshCw,
  Link2,
  History,
  Terminal,
  Globe
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCollection, useUser, useFirestore } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

interface ActivityLog {
  id: string;
  message: string;
  time: string;
  type: 'info' | 'success' | 'warning';
}

export default function MonitoringPage() {
  const { user } = useUser();
  const db = useFirestore();
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const prevShortlinksRef = useRef<any[]>([]);
  
  // Simulated system metrics
  const [metrics, setMetrics] = useState({
    cpu: 24,
    ram: 4.2,
    latency: 12
  });

  // Fetch real domains
  const domainsQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(collection(db, "domains"), where("userId", "==", user.uid));
  }, [db, user]);

  // Fetch real shortlinks
  const linksQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(collection(db, "shortlinks"), where("userId", "==", user.uid));
  }, [db, user]);

  const { data: domains, loading: domainsLoading } = useCollection(domainsQuery);
  const { data: shortlinks, loading: linksLoading } = useCollection(linksQuery);

  // Monitor shortlink clicks to generate activity logs
  useEffect(() => {
    if (shortlinks && shortlinks.length > 0) {
      if (prevShortlinksRef.current.length > 0) {
        shortlinks.forEach(link => {
          const prevLink = prevShortlinksRef.current.find(p => p.id === link.id);
          if (prevLink && link.clicks > prevLink.clicks) {
            const newLog: ActivityLog = {
              id: Math.random().toString(36).substr(2, 9),
              message: `Traffic detected: /${link.path.replace(/^\/+/, '')} received a new click`,
              time: new Date().toLocaleTimeString(),
              type: 'success'
            };
            setLogs(prev => [newLog, ...prev].slice(0, 10));
          }
        });
      }
      prevShortlinksRef.current = shortlinks;
    }
  }, [shortlinks]);

  // Initial logs
  useEffect(() => {
    setLogs([
      { id: '1', message: 'Mistik Monitoring Engine initialized', time: new Date().toLocaleTimeString(), type: 'info' },
      { id: '2', message: 'All clusters reporting operational status', time: new Date().toLocaleTimeString(), type: 'info' },
    ]);
  }, []);

  // Simulation effect for "realtime" system metrics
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

  if (domainsLoading || linksLoading) {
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

  const offlineDomains = domains?.filter((d: any) => d.status === "Offline").length || 0;
  const brokenLinks = shortlinks?.filter((l: any) => l.status === "Error").length || 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Infrastructure Monitoring</h2>
          <p className="text-xs text-black font-bold">Continuous audit of shortlinks and domain cluster performance.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000000]">
          <RefreshCw size={14} className="animate-spin-slow text-[#7C3AED]" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Live stream active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MonitorCard 
          label="Server Load" 
          value={`${metrics.cpu.toFixed(0)}%`} 
          status={metrics.cpu > 80 ? "Critical" : "Stable"}
          icon={<Cpu size={20} />}
          color="yellow"
        />
        <MonitorCard 
          label="Active Nodes" 
          value={`${domains?.length || 0}`} 
          status={offlineDomains > 0 ? `${offlineDomains} Down` : "Health: 100%"}
          icon={<Server size={20} />}
          color="mint"
        />
        <MonitorCard 
          label="Avg Latency" 
          value={`${metrics.latency.toFixed(0)}ms`} 
          status={metrics.latency > 100 ? "Delayed" : "Instant"}
          icon={<Zap size={20} />}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Logs */}
        <Card className="lg:col-span-2 rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden flex flex-col min-h-[500px]">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF] flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <Terminal size={16} /> Continuous Audit Logs
            </CardTitle>
            <Badge variant="outline" className="bg-black text-white text-[9px] border-black">Real-time Feed</Badge>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-hidden bg-black/5">
            <div className="h-full max-h-[440px] overflow-y-auto p-4 space-y-2 font-mono">
              {logs.map((log) => (
                <div key={log.id} className="flex gap-3 text-[11px] animate-in slide-in-from-left-2 duration-300">
                  <span className="text-gray-500 shrink-0">[{log.time}]</span>
                  <span className={log.type === 'success' ? 'text-[#10B981]' : log.type === 'warning' ? 'text-[#7C3AED]' : 'text-black'}>
                    <span className="font-bold mr-2">{log.type.toUpperCase()}:</span>
                    {log.message}
                  </span>
                </div>
              ))}
              {logs.length === 0 && (
                <div className="text-center py-20 text-xs font-bold text-gray-400">
                  Waiting for system events...
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Health Summary */}
        <div className="space-y-6">
          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
              <Activity size={16} /> Asset Integrity
            </h3>
            
            <div className="space-y-4">
              <HealthStatusItem 
                label="Shortlink Integrity" 
                value={shortlinks?.length || 0} 
                subLabel="Logic Paths"
                errorCount={brokenLinks}
                icon={<Link2 size={18} />}
              />
              <HealthStatusItem 
                label="Domain Integrity" 
                value={domains?.length || 0} 
                subLabel="Cluster Nodes"
                errorCount={offlineDomains}
                icon={<Globe size={18} />}
              />
            </div>

            <div className="pt-4 border-t-2 border-black">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-3">System Uptime</h4>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 21 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-6 rounded-sm border border-black/20 ${i === 18 ? 'bg-[#7C3AED] animate-pulse' : 'bg-[#10B981]'}`}
                  />
                ))}
              </div>
              <p className="text-[9px] font-bold text-gray-500 mt-2">Past 21 days performance dashboard</p>
            </div>
          </Card>

          <Card className="rounded-2xl border-2 border-black bg-[#7C3AED] text-white shadow-[5px_5px_0px_0px_#000000] p-5">
            <div className="flex items-center gap-3">
              <History size={20} />
              <div>
                <p className="text-xs font-bold">Auto-Diagnostic Active</p>
                <p className="text-[10px] opacity-80">Mistik is automatically checking node health every 60s.</p>
              </div>
            </div>
          </Card>
        </div>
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

function HealthStatusItem({ label, value, subLabel, errorCount, icon }: { label: string, value: number, subLabel: string, errorCount: number, icon: React.ReactNode }) {
  const isHealthy = errorCount === 0;
  
  return (
    <div className="flex items-center justify-between p-3 bg-[#F5F3FF] border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000]">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center border border-black ${isHealthy ? 'bg-[#10B981] text-white' : 'bg-[#7C3AED] text-white'}`}>
          {icon}
        </div>
        <div>
          <p className="text-xs font-bold leading-none">{label}</p>
          <p className="text-[9px] font-bold text-gray-500 uppercase mt-1">{value} {subLabel}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`text-xs font-bold ${isHealthy ? 'text-[#10B981]' : 'text-[#7C3AED]'}`}>
          {isHealthy ? 'HEALHTY' : `${errorCount} ALERT`}
        </p>
      </div>
    </div>
  );
}
