
"use client";

import React, { useMemo, useState, useEffect } from "react";
import { 
  Users, 
  ArrowRightLeft, 
  ShieldCheck, 
  Server,
  Activity,
  BarChart3
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from "@/components/ui/chart";
import { Area, AreaChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { useCollection, useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { subDays, format, startOfDay, isSameDay } from "date-fns";

const activityChartConfig = {
  shortlinks: {
    label: "Shortlinks",
    color: "#7C3AED",
  },
  domains: {
    label: "Domains",
    color: "#06B6D4",
  },
} satisfies ChartConfig;

export default function AdminDashboard() {
  const db = useFirestore();
  const [blocklist, setBlocklist] = useState<string[]>([]);

  // Fetch blocklist platform dari data.txt
  useEffect(() => {
    fetch('/data/data.txt')
      .then(res => res.ok ? res.text() : "")
      .then(text => {
        const domains = text.split('\n')
          .map(d => d.trim().toLowerCase())
          .filter(Boolean);
        setBlocklist(domains);
      })
      .catch(() => {});
  }, []);

  const usersQuery = useMemo(() => (db ? collection(db, "users") : null), [db]);
  const linksQuery = useMemo(() => (db ? collection(db, "shortlinks") : null), [db]);

  const { data: allUsers, loading: usersLoading } = useCollection(usersQuery);
  const { data: allLinks, loading: linksLoading } = useCollection(linksQuery);

  const stats = useMemo(() => {
    const totalClicks = allLinks?.reduce((acc, curr: any) => acc + (curr.clicks || 0), 0) || 0;
    const userCount = allUsers?.length || 0;
    
    const allTargets = allLinks?.flatMap((l: any) => l.targets || [l.target]).filter(Boolean) || [];
    const uniqueTargetDomains = Array.from(new Set(allTargets.map((t: string) => {
      try { return new URL(t).hostname.toLowerCase(); }
      catch { return t.toLowerCase(); }
    })));

    const activeTargetCount = uniqueTargetDomains.filter(d => !blocklist.includes(d)).length;
    const blockedCountInFile = blocklist.length;
    
    const platformHealth = uniqueTargetDomains.length > 0 
      ? Math.round((activeTargetCount / uniqueTargetDomains.length) * 100) 
      : 100;

    return {
      totalTraffic: totalClicks,
      platformUsers: userCount,
      systemHealth: platformHealth,
      activeTargets: activeTargetCount,
      blockedTargets: blockedCountInFile,
      totalShortlinks: allLinks?.length || 0
    };
  }, [allLinks, allUsers, blocklist]);

  // Chart data: 7-day trend for Domains and Shortlinks
  const chartData = useMemo(() => {
    if (!allLinks) return [];

    const days = Array.from({ length: 7 }, (_, i) => startOfDay(subDays(new Date(), 6 - i)));
    
    return days.map(day => {
      const linksOnDay = allLinks.filter((l: any) => {
        const createDate = l.createdAt?.seconds ? new Date(l.createdAt.seconds * 1000) : new Date(l.createdAt);
        return isSameDay(startOfDay(createDate), day);
      }).length;

      // Domains are counted based on unique domains in targets created on that day
      const targetsOnDay = allLinks
        .filter((l: any) => {
          const createDate = l.createdAt?.seconds ? new Date(l.createdAt.seconds * 1000) : new Date(l.createdAt);
          return isSameDay(startOfDay(createDate), day);
        })
        .flatMap((l: any) => l.targets || [l.target])
        .filter(Boolean);

      const uniqueDomainsOnDay = new Set(targetsOnDay.map((t: string) => {
        try { return new URL(t).hostname.toLowerCase(); }
        catch { return t.toLowerCase(); }
      })).size;

      return {
        date: format(day, "MMM dd"),
        shortlinks: linksOnDay,
        domains: uniqueDomainsOnDay
      };
    });
  }, [allLinks]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ResourceCard 
          label="Global Traffic" 
          value={stats.totalTraffic.toLocaleString()} 
          progress={75}
          icon={<ArrowRightLeft size={20} className="text-black" />}
          accentColor="cyan"
          loading={linksLoading}
        />
        <ResourceCard 
          label="Registered Users" 
          value={stats.platformUsers.toLocaleString()} 
          progress={62}
          icon={<Users size={20} className="text-black" />}
          accentColor="purple"
          loading={usersLoading}
        />
        <ResourceCard 
          label="System Integrity" 
          value={`${stats.systemHealth}%`} 
          progress={stats.systemHealth}
          icon={<ShieldCheck size={20} className="text-black" />}
          accentColor="mint"
          loading={linksLoading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Status Kesehatan Infrastruktur */}
        <Card className="lg:col-span-2 bg-white border-2 border-black rounded-2xl shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
            <CardTitle className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <Server size={16} /> Infrastruktur Status
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            {linksLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>
            ) : (
              <>
                <HealthItem 
                  label="Active Targets" 
                  status={stats.activeTargets} 
                  type="success" 
                />
                <HealthItem 
                  label="Blocked Domains" 
                  status={stats.blockedTargets} 
                  type="warning" 
                />
                <HealthItem 
                  label="Total Shortlink" 
                  status={stats.totalShortlinks} 
                  type="info" 
                />
              </>
            )}
            <div className="pt-4 mt-4 border-t-2 border-black/5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                *Blocked domains dihitung berdasarkan basis data data.txt pusat.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Growth Activity Wave Chart */}
        <Card className="lg:col-span-3 bg-white border-2 border-black rounded-2xl shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
            <CardTitle className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <Activity size={16} /> Tren Aktivitas Aset (7 Hari)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {linksLoading ? (
              <Skeleton className="h-[250px] w-full rounded-xl" />
            ) : (
              <ChartContainer config={activityChartConfig} className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorShortlinks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorDomains" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="date"
                      axisLine={{ stroke: '#000', strokeWidth: 2 }}
                      tickLine={false}
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#000' }}
                    />
                    <YAxis
                      axisLine={{ stroke: '#000', strokeWidth: 2 }}
                      tickLine={false}
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#000' }}
                    />
                    <ChartTooltip 
                      content={<ChartTooltipContent indicator="dot" />} 
                    />
                    <Area
                      type="monotone"
                      dataKey="shortlinks"
                      stroke="#7C3AED"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorShortlinks)"
                    />
                    <Area
                      type="monotone"
                      dataKey="domains"
                      stroke="#06B6D4"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorDomains)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            )}
            {!linksLoading && chartData.every(d => d.shortlinks === 0 && d.domains === 0) && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/50 text-[10px] font-bold text-gray-500 uppercase italic">
                Data pertumbuhan belum tercatat.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ResourceCard({ 
  label, 
  value, 
  progress, 
  icon,
  accentColor = "cyan",
  loading = false
}: { 
  label: string, 
  value: string, 
  progress: number, 
  icon: React.ReactNode,
  accentColor?: "cyan" | "purple" | "mint",
  loading?: boolean
}) {
  const bgClasses = {
    cyan: "bg-[#06B6D4] text-black",
    purple: "bg-[#8B5CF6] text-white",
    mint: "bg-[#10B981] text-white"
  }[accentColor];

  return (
    <div className={`${bgClasses} border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-0.5 transition-all`}>
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_#000000]">
          {icon}
        </div>
        {loading ? (
          <Skeleton className="h-8 w-20 bg-white/20" />
        ) : (
          <span className="text-2xl font-headline font-bold leading-none tracking-tighter">{value}</span>
        )}
      </div>
      <p className="text-[10px] font-bold tracking-widest mb-2.5 uppercase">{label}</p>
      <div className="w-full bg-white border-2 border-black rounded-full h-3 p-0.5 shadow-[2px_2px_0px_0px_#000000] overflow-hidden">
        <div className="bg-black h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${loading ? 0 : progress}%` }} />
      </div>
    </div>
  );
}

function HealthItem({ label, status, type }: { label: string, status: number, type: 'success' | 'warning' | 'info' }) {
  const colorMap = {
    success: 'bg-[#10B981]',
    warning: 'bg-[#7C3AED]',
    info: 'bg-[#06B6D4]'
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-xl border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000]">
      <div className="flex items-center gap-2.5">
        <div className={`w-2 h-2 rounded-full ${colorMap[type]} border border-black`} />
        <span className="text-[11px] font-bold text-black uppercase tracking-tight">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs font-bold bg-[#F5F3FF] border-2 border-black px-3 py-0.5 rounded shadow-[1px_1px_0px_0px_#000000] text-black">
          {status}
        </span>
      </div>
    </div>
  );
}
