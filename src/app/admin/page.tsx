
"use client";

import React, { useMemo, useState, useEffect } from "react";
import { 
  Users, 
  ArrowRightLeft, 
  ShieldCheck, 
  Activity,
  Server,
  BarChart3
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { useCollection, useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

const activityChartConfig = {
  clicks: {
    label: "Total Klik",
    color: "#7C3AED",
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

  // Memoize queries
  const usersQuery = useMemo(() => (db ? collection(db, "users") : null), [db]);
  const linksQuery = useMemo(() => (db ? collection(db, "shortlinks") : null), [db]);

  const { data: allUsers, loading: usersLoading } = useCollection(usersQuery);
  const { data: allLinks, loading: linksLoading } = useCollection(linksQuery);

  // Stats calculation
  const stats = useMemo(() => {
    const totalClicks = allLinks?.reduce((acc, curr: any) => acc + (curr.clicks || 0), 0) || 0;
    const userCount = allUsers?.length || 0;
    
    const allTargets = allLinks?.flatMap((l: any) => l.targets || [l.target]).filter(Boolean) || [];
    const uniqueTargetDomains = Array.from(new Set(allTargets.map((t: string) => {
      try { return new URL(t).hostname.toLowerCase(); }
      catch { return t.toLowerCase(); }
    })));

    const activeTargetCount = uniqueTargetDomains.filter(d => !blocklist.includes(d)).length;
    const blockedCountInFile = blocklist.length; // Sesuai permintaan: Total baris di data.txt
    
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

  // Chart data: Menampilkan top performing aliases
  const chartData = useMemo(() => {
    if (!allLinks) return [];
    return allLinks
      .map((link: any) => ({
        name: link.alias.length > 8 ? link.alias.substring(0, 6) + '..' : link.alias,
        clicks: link.clicks || 0
      }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 6);
  }, [allLinks]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ResourceCard 
          label="Total Trafik Global" 
          value={stats.totalTraffic.toLocaleString()} 
          progress={75}
          icon={<ArrowRightLeft size={20} className="text-black" />}
          accentColor="cyan"
          loading={linksLoading}
        />
        <ResourceCard 
          label="Pengguna Terdaftar" 
          value={stats.platformUsers.toLocaleString()} 
          progress={62}
          icon={<Users size={20} className="text-black" />}
          accentColor="purple"
          loading={usersLoading}
        />
        <ResourceCard 
          label="Integritas Infrastruktur" 
          value={`${stats.systemHealth}%`} 
          progress={stats.systemHealth}
          icon={<ShieldCheck size={20} className="text-black" />}
          accentColor="mint"
          loading={linksLoading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Target Health Status */}
        <Card className="bg-white border-2 border-black rounded-2xl shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
            <CardTitle className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <Server size={16} /> Status Kesehatan Target (Pelor)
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
                  label="Active Domains" 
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
          </CardContent>
        </Card>

        {/* System Activity Chart */}
        <Card className="bg-white border-2 border-black rounded-2xl shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
            <CardTitle className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <BarChart3 size={16} /> Chart Aktivitas Trafik
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {linksLoading ? (
              <Skeleton className="h-[250px] w-full rounded-xl" />
            ) : chartData.length > 0 ? (
              <ChartContainer config={activityChartConfig} className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.2} stroke="#000" />
                    <XAxis
                      dataKey="name"
                      axisLine={{ stroke: '#000', strokeWidth: 2 }}
                      tickLine={false}
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#000' }}
                    />
                    <YAxis
                      axisLine={{ stroke: '#000', strokeWidth: 2 }}
                      tickLine={false}
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#000' }}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar
                      dataKey="clicks"
                      fill="#7C3AED"
                      stroke="#000"
                      strokeWidth={2}
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-xs font-bold text-gray-500 uppercase">
                Data aktivitas tidak tersedia.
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
          <span className="text-2xl font-headline font-bold leading-none">{value}</span>
        )}
      </div>
      <p className="text-xs font-bold tracking-tight mb-2.5 uppercase">{label}</p>
      <div className="w-full bg-white border-2 border-black rounded-full h-3 p-0.5 shadow-[2px_2px_0px_0px_#000000] overflow-hidden">
        <div className="bg-black h-full rounded-full transition-all duration-500" style={{ width: `${loading ? 0 : progress}%` }} />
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
    <div className="flex items-center justify-between p-3 rounded-xl border-2 border-black bg-[#F5F3FF] shadow-[2px_2px_0px_0px_#000000]">
      <div className="flex items-center gap-2.5">
        <div className={`w-2.5 h-2.5 rounded-full ${colorMap[type]} border border-black`} />
        <span className="text-xs font-bold text-black uppercase tracking-tight">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold bg-white border-2 border-black px-3 py-0.5 rounded shadow-[1px_1px_0px_0px_#000000] text-black">
          {status}
        </span>
      </div>
    </div>
  );
}
