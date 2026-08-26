
"use client";

import React, { useMemo } from "react";
import {
  TrendingUp,
  Users,
  Calendar,
  Clock,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from "@/components/ui/chart";
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import { useCollection, useUser, useFirestore } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

const chartConfig = {
  clicks: {
    label: "Clicks",
    color: "#7C3AED",
  },
} satisfies ChartConfig;

export default function AnalyticsPage() {
  const { user } = useUser();
  const db = useFirestore();

  const linksQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "shortlinks"),
      where("userId", "==", user.uid)
    );
  }, [db, user]);

  const { data: links, loading } = useCollection(linksQuery);

  const totalClicks = links?.reduce((acc, curr: any) => acc + (curr.clicks || 0), 0) || 0;
  
  // Transform links data for the chart (clicks per alias)
  const chartData = useMemo(() => {
    if (!links) return [];
    return links.map((link: any) => ({
      name: link.alias.length > 10 ? link.alias.substring(0, 8) + '...' : link.alias,
      clicks: link.clicks || 0
    })).sort((a, b) => b.clicks - a.clicks).slice(0, 7);
  }, [links]);

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
        </div>
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight">Analytics</h2>
          <p className="text-xs text-black font-bold">Comprehensive performance insights from your active nodes.</p>
        </div>
        <Button variant="outline" size="sm" className="h-9 px-3 text-xs font-bold border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]">
          <Calendar size={14} className="mr-2" /> All Time Data
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <MetricCard 
          label="Total Clicks" 
          value={totalClicks > 1000 ? `${(totalClicks / 1000).toFixed(1)}k` : totalClicks.toString()} 
          change="Real-time" 
          icon={<TrendingUp size={16} />} 
          accentColor="yellow" 
        />
        <MetricCard label="Avg Latency" value="18ms" change="-2ms" icon={<Clock size={16} />} accentColor="mint" />
        <MetricCard label="Failure Rate" value="0.00%" change="Stable" icon={<Activity size={16} />} accentColor="purple" />
        <MetricCard label="Shortlinks" value={links?.length.toString() || "0"} change="Active" icon={<Users size={16} />} accentColor="coral" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:gap-6">
        <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
            <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Top performing links</CardTitle>
            <CardDescription className="text-xs font-bold text-gray-700">Distribution of traffic across your top 7 aliases</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.3} stroke="#000" />
                  <XAxis
                    dataKey="name"
                    axisLine={{ stroke: '#000', strokeWidth: 2 }}
                    tickLine={false}
                    tick={{ fontSize: 11, fontWeight: 700, fill: '#000' }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={{ stroke: '#000', strokeWidth: 2 }}
                    tickLine={false}
                    tick={{ fontSize: 11, fontWeight: 700, fill: '#000' }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="clicks"
                    fill="#7C3AED"
                    stroke="#000"
                    strokeWidth={2}
                    radius={[8, 8, 0, 0]}
                    barSize={60}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  change,
  icon,
  accentColor = "yellow"
}: {
  label: string,
  value: string,
  change: string,
  icon: React.ReactNode,
  accentColor?: "yellow" | "mint" | "purple" | "coral"
}) {
  const bgClasses = {
    yellow: "bg-[#06B6D4] text-black",
    mint: "bg-[#10B981] text-white",
    purple: "bg-[#8B5CF6] text-white",
    coral: "bg-[#7C3AED] text-white"
  }[accentColor];

  return (
    <div className={`${bgClasses} border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-0.5 transition-all space-y-2`}>
      <div className="flex items-center justify-between">
        <div className="p-1.5 bg-white border-2 border-black rounded-lg text-black shadow-[2px_2px_0px_0px_#000000]">{icon}</div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000000]">
          {change}
        </span>
      </div>
      <div>
        <h4 className="text-2xl font-headline font-bold leading-none">{value}</h4>
        <p className="text-xs font-bold mt-1">{label}</p>
      </div>
    </div>
  );
}
