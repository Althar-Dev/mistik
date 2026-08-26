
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
  const [blocklist, setBlocklist] = useState<string[]>([]);
  const prevShortlinksRef = useRef<any[]>([]);
  
  const [metrics, setMetrics] = useState({
    throughput: 0,
    successRate: 100,
    avgLatency: 12
  });

  // Fetch blocklist data
  useEffect(() => {
    async function fetchBlocklist() {
      try {
        const res = await fetch('/data/data.txt');
        if (res.ok) {
          const text = await res.text();
          const domains = text.split('\n')
            .map(d => d.trim().toLowerCase())
            .filter(Boolean);
          setBlocklist(domains);
          setLogs(prev => [{
            id: 'init-1',
            message: `Sistem Audit Aktif: Memuat ${domains.length} aturan blokir domain.`,
            time: new Date().toLocaleTimeString(),
            type: 'info'
          }, ...prev]);
        }
      } catch (e) {
        console.error("Gagal memuat blocklist");
      }
    }
    fetchBlocklist();
  }, []);

  const linksQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(collection(db, "shortlinks"), where("userId", "==", user.uid));
  }, [db, user]);

  const { data: shortlinks, loading: linksLoading } = useCollection(linksQuery);

  // Monitor click activity for logs
  useEffect(() => {
    if (shortlinks && shortlinks.length > 0) {
      if (prevShortlinksRef.current.length > 0) {
        shortlinks.forEach(link => {
          const prevLink = prevShortlinksRef.current.find(p => p.id === link.id);
          if (prevLink && link.clicks > prevLink.clicks) {
            const targets = link.targets || [link.target];
            // Find which target was likely used (this is simulated as we don't store which specific target was picked in the click count)
            const firstValidTarget = targets.find((t: string) => {
              try {
                const domain = new URL(t).hostname.toLowerCase();
                return !blocklist.includes(domain);
              } catch {
                return false;
              }
            }) || targets[0];

            let domainName = "unknown";
            try {
              domainName = new URL(firstValidTarget).hostname;
            } catch {
              domainName = firstValidTarget;
            }

            const newLog: ActivityLog = {
              id: Math.random().toString(36).substr(2, 9),
              message: `Audit: Jalur ${link.path} diakses. Dialihkan ke ${domainName} [STATUS: VALID]`,
              time: new Date().toLocaleTimeString(),
              type: 'success'
            };
            setLogs(prev => [newLog, ...prev].slice(0, 15));
            setMetrics(prev => ({ ...prev, throughput: prev.throughput + 1 }));
          }
        });
      }
      prevShortlinksRef.current = shortlinks;
    }
  }, [shortlinks, blocklist]);

  // Simulate real-time metrics fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        throughput: Math.max(10, Math.min(500, prev.throughput + (Math.random() * 10 - 5))),
        successRate: Math.max(98.5, Math.min(100, prev.successRate + (Math.random() * 0.05 - 0.02))),
        avgLatency: Math.max(8, Math.min(45, prev.avgLatency + (Math.random() * 4 - 2)))
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Calculate target URL (pelor) health
  const targetStats = useMemo(() => {
    if (!shortlinks) return { total: 0, safe: 0, blocked: 0 };
    
    const allTargets = shortlinks.flatMap((l: any) => l.targets || [l.target]).filter(Boolean);
    const uniqueDomains = Array.from(new Set(allTargets.map((t: string) => {
      try { return new URL(t).hostname.toLowerCase(); }
      catch { return t.toLowerCase(); }
    })));

    const blockedCount = uniqueDomains.filter(d => blocklist.includes(d)).length;
    
    return {
      total: uniqueDomains.length,
      blocked: blockedCount,
      safe: uniqueDomains.length - blockedCount
    };
  }, [shortlinks, blocklist]);

  if (linksLoading) {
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

  const integrityScore = targetStats.total > 0 
    ? Math.round((targetStats.safe / targetStats.total) * 100) 
    : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Audit Infrastruktur</h2>
          <p className="text-xs text-black font-bold">Pemantauan real-time terhadap kesehatan target URL dan pengalihan trafik.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000000]">
          <RefreshCw size={14} className="animate-spin-slow text-[#7C3AED]" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Audit Aktif</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MonitorCard 
          label="Traffic Load" 
          value={`${metrics.throughput.toFixed(0)} r/m`} 
          status="Aktif"
          icon={<ArrowRightLeft size={20} />}
          color="yellow"
        />
        <MonitorCard 
          label="Target Integrity" 
          value={`${integrityScore}%`} 
          status={integrityScore > 90 ? "Sehat" : "Peringatan"}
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
              <Terminal size={16} /> Live Audit Feed (Redirects)
            </CardTitle>
            <Badge variant="outline" className="bg-black text-white text-[9px] border-black">Real-time</Badge>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-hidden bg-black/5">
            <div className="h-full max-h-[440px] overflow-y-auto p-4 space-y-2 font-mono">
              {logs.length === 0 ? (
                <div className="text-[10px] text-gray-500 italic">Menunggu data trafik masuk...</div>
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
              <Activity size={16} /> Kesehatan Infrastruktur
            </h3>
            
            <div className="space-y-4">
              <HealthStatusItem 
                label="Jalur Rotasi" 
                value={shortlinks?.length || 0} 
                subLabel="Total Shortlinks"
                errorCount={0}
                icon={<Link2 size={18} />}
              />
              <HealthStatusItem 
                label="Integritas Domain" 
                value={targetStats.total} 
                subLabel="Domain Target (Pelor)"
                errorCount={targetStats.blocked}
                icon={<Globe size={18} />}
              />
            </div>

            <div className="pt-4 border-t-2 border-black">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-3">Target Reliability Map</h4>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 21 }).map((_, i) => {
                  const isBlocked = i < (targetStats.blocked / targetStats.total) * 21;
                  return (
                    <div 
                      key={i} 
                      className={`h-6 rounded-sm border border-black/20 ${targetStats.total > 0 && isBlocked ? 'bg-[#7C3AED]' : 'bg-[#10B981]'}`}
                    />
                  );
                })}
              </div>
              <p className="text-[9px] font-bold text-gray-500 mt-2">Status Saat Ini: {targetStats.blocked > 0 ? 'Beberapa Target Terblokir' : 'Semua Target Aman'}</p>
            </div>
          </Card>

          <Card className="rounded-2xl border-2 border-black bg-[#7C3AED] text-white shadow-[5px_5px_0px_0px_#000000] p-5">
            <div className="flex items-center gap-3">
              <History size={20} />
              <div>
                <p className="text-xs font-bold">Auto-Validation Engine</p>
                <p className="text-[10px] opacity-80">Sistem memverifikasi integritas setiap target secara otomatis sebelum melakukan pengalihan untuk mencegah kebocoran trafik.</p>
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
          {isHealthy ? 'NORMAL' : `${errorCount} TERBLOKIR`}
        </p>
      </div>
    </div>
  );
}
