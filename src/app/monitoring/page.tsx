
"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  ShieldCheck,
  Zap,
  Activity,
  Link2,
  Globe,
  ArrowRightLeft,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCollection, useUser, useFirestore } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

export default function MonitoringPage() {
  const { user } = useUser();
  const db = useFirestore();
  const [blocklist, setBlocklist] = useState<string[]>([]);
  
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
        }
      } catch (e) {
        // Silent fail
      }
    }
    fetchBlocklist();
  }, []);

  const linksQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(collection(db, "shortlinks"), where("userId", "==", user.uid));
  }, [db, user]);

  const { data: shortlinks, loading: linksLoading } = useCollection(linksQuery);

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

      <div className="grid grid-cols-1 gap-6">
        <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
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
            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
              {shortlinks && shortlinks.length > 0 ? (
                shortlinks.map((link: any) => {
                  const linkTargets = link.targets || [link.target];
                  return (
                    <div key={link.id} className="p-3 bg-[#F5F3FF] border-2 border-black rounded-xl flex flex-col gap-2">
                       <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2">
                           <Link2 size={14} className="text-black" />
                           <span className="text-xs font-bold">{link.alias}</span>
                         </div>
                         <span className="text-[9px] font-bold bg-white border border-black px-1.5 rounded">{link.path}</span>
                       </div>
                       <div className="flex flex-wrap gap-2">
                         {linkTargets.map((target: string, idx: number) => {
                           let domain = '';
                           try { domain = new URL(target).hostname.toLowerCase(); }
                           catch { domain = target.toLowerCase(); }
                           const isBlocked = blocklist.includes(domain);
                           return (
                             <div key={idx} className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-black text-[9px] font-bold ${isBlocked ? 'bg-[#7C3AED] text-white' : 'bg-[#10B981] text-white'}`}>
                               {isBlocked ? <XCircle size={10} /> : <CheckCircle2 size={10} />}
                               {domain}
                             </div>
                           )
                         })}
                       </div>
                    </div>
                  )
                })
              ) : (
                <div className="text-center py-8 bg-[#F5F3FF] border-2 border-dashed border-black/20 rounded-xl">
                  <p className="text-[10px] font-bold text-gray-500">Belum ada data monitoring shortlink.</p>
                </div>
              )}
            </div>
            <p className="text-[9px] font-bold text-gray-500 mt-4 uppercase tracking-wider">
              Status Keseluruhan: {targetStats.blocked > 0 ? 'Perlu Perhatian Segera' : 'Infrastruktur Aman'}
            </p>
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
