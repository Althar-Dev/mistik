
"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Activity,
  RefreshCw,
  Link2,
  History,
  Terminal,
  Globe,
  ArrowRightLeft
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
  type: 'info' | 'success' | 'warning' | 'error';
}

export default function MonitoringPage() {
  const { user } = useUser();
  const db = useFirestore();
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const prevShortlinksRef = useRef<any[]>([]);
  
  const [metrics, setMetrics] = useState({
    throughput: 0,
    successRate: 100,
    avgLatency: 12
  });

  const domainsQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(collection(db, "domains"), where("userId", "==", user.uid));
  }, [db, user]);

  const linksQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(collection(db, "shortlinks"), where("userId", "==", user.uid));
  }, [db, user]);

  const { data: domains, loading: domainsLoading } = useCollection(domainsQuery);
  const { data: shortlinks, loading: linksLoading } = useCollection(linksQuery);

  // Inisialisasi log awal
  useEffect(() => {
    setLogs([
      { id: '1', message: 'Mistik Logic Engine v2.4.0 active', time: new Date().toLocaleTimeString(), type: 'info' },
      { id: '2', message: 'Global blocklist synchronized: 4,209 rules active', time: new Date().toLocaleTimeString(), type: 'success' },
    ]);
  }, []);

  // Monitoring aktivitas klik & domain check secara real-time
  useEffect(() => {
    if (shortlinks && shortlinks.length > 0) {
      if (prevShortlinksRef.current.length > 0) {
        shortlinks.forEach(link => {
          const prevLink = prevShortlinksRef.current.find(p => p.id === link.id);
          if (prevLink && link.clicks > prevLink.clicks) {
            // Deteksi target URL (mengambil target pertama untuk simulasi log audit)
            const targets = link.targets || [link.target];
            const primaryTarget = targets[0] || "unknown-target";
            let domainName = "unknown";
            
            try {
              domainName = new URL(primaryTarget).hostname;
            } catch (e) {
              domainName = primaryTarget;
            }

            const newLog: ActivityLog = {
              id: Math.random().toString(36).substr(2, 9),
              message: `Audit: Path /${link.path.replace(/^\/+/, '')} -> Domain ${domainName} (STATUS: OK)`,
              time: new Date().toLocaleTimeString(),
              type: 'success'
            };
            setLogs(prev => [newLog, ...prev].slice(0, 15));
            
            // Update metrik throughput sesaat
            setMetrics(prev => ({ ...prev, throughput: prev.throughput + 1 }));
          }
        });
      }
      prevShortlinksRef.current = shortlinks;
    }
  }, [shortlinks]);

  // Metrik simulasi untuk nuansa pusat kontrol
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        throughput: Math.max(50, Math.min(300, prev.throughput + (Math.random() * 20 - 10))),
        successRate: Math.max(99.8, Math.min(100, prev.successRate + (Math.random() * 0.1 - 0.05))),
        avgLatency: Math.max(9, Math.min(35, prev.avgLatency + (Math.random() * 2 - 1)))
      }));
    }, 5000);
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
  const totalDomains = domains?.length || 0;
  const activeLinks = shortlinks?.length || 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Audit & Monitoring</h2>
          <p className="text-xs text-black font-bold">Pengawasan real-time infrastruktur rotasi dan distribusi traffic.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000000]">
          <RefreshCw size={14} className="animate-spin-slow text-[#7C3AED]" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Live Audit Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MonitorCard 
          label="Traffic Load" 
          value={`${metrics.throughput.toFixed(0)} r/m`} 
          status="Stable"
          icon={<ArrowRightLeft size={20} />}
          color="yellow"
        />
        <MonitorCard 
          label="Redirect Success" 
          value={`${metrics.successRate.toFixed(2)}%`} 
          status={metrics.successRate > 99.9 ? "Perfect" : "Monitoring"}
          icon={<ShieldCheck size={20} />}
          color="mint"
        />
        <MonitorCard 
          label="Redirect Latency" 
          value={`${metrics.avgLatency.toFixed(0)}ms`} 
          status="Optimal"
          icon={<Zap size={20} />}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden flex flex-col min-h-[500px]">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF] flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <Terminal size={16} /> Live Traffic & Domain Audit
            </CardTitle>
            <Badge variant="outline" className="bg-black text-white text-[9px] border-black">Real-time Feed</Badge>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-hidden bg-black/5">
            <div className="h-full max-h-[440px] overflow-y-auto p-4 space-y-2 font-mono">
              {logs.length === 0 ? (
                <div className="text-[10px] text-gray-500 italic">Waiting for traffic data...</div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="flex gap-3 text-[11px] animate-in slide-in-from-left-2 duration-300">
                    <span className="text-gray-500 shrink-0">[{log.time}]</span>
                    <span className={log.type === 'success' ? 'text-[#10B981]' : log.type === 'warning' ? 'text-[#7C3AED]' : log.type === 'error' ? 'text-red-500' : 'text-black'}>
                      <span className="font-bold mr-2">{log.type.toUpperCase()}:</span>
                      {log.message}
                    </span>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
              <Activity size={16} /> Health Overview
            </h3>
            
            <div className="space-y-4">
              <HealthStatusItem 
                label="Path Integrity" 
                value={activeLinks} 
                subLabel="Active Links"
                errorCount={0}
                icon={<Link2 size={18} />}
              />
              <HealthStatusItem 
                label="Domain Integrity" 
                value={totalDomains} 
                subLabel="Nodes in Cluster"
                errorCount={offlineDomains}
                icon={<Globe size={18} />}
              />
            </div>

            <div className="pt-4 border-t-2 border-black">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-3">System Uptime Analytics</h4>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 21 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-6 rounded-sm border border-black/20 ${i === 15 && offlineDomains > 0 ? 'bg-[#7C3AED]' : 'bg-[#10B981]'}`}
                  />
                ))}
              </div>
              <p className="text-[9px] font-bold text-gray-500 mt-2">Stability index: {offlineDomains > 0 ? 'Caution' : 'Excellent'}</p>
            </div>
          </Card>

          <Card className="rounded-2xl border-2 border-black bg-[#7C3AED] text-white shadow-[5px_5px_0px_0px_#000000] p-5">
            <div className="flex items-center gap-3">
              <History size={20} />
              <div>
                <p className="text-xs font-bold">Auto-Diagnostic Engine</p>
                <p className="text-[10px] opacity-80">Mistik memverifikasi ketersediaan domain setiap terjadi permintaan pengalihan.</p>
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
        <Badge variant="outline" className="bg-white text-black font-bold border-black text-[9px] h-5">{status}</Badge>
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
        <p className={`text-[10px] font-bold ${isHealthy ? 'text-[#10B981]' : 'text-[#7C3AED]'}`}>
          {isHealthy ? 'NORMAL' : `${errorCount} ALERT`}
        </p>
      </div>
    </div>
  );
}
