
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  TrendingUp,
  Users,
  Calendar,
  Clock,
  Activity,
  Loader2
} from "lucide-react";
import { useUser } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { SidebarContent } from "@/components/dash-sidebar";
import { DashHeader } from "@/components/dash-header";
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

const trafficData = [
  { day: "Mon", clicks: 4500, conversions: 2100 },
  { day: "Tue", clicks: 5200, conversions: 2400 },
  { day: "Wed", clicks: 4800, conversions: 2200 },
  { day: "Thu", clicks: 6100, conversions: 3100 },
  { day: "Fri", clicks: 5900, conversions: 2800 },
  { day: "Sat", clicks: 7200, conversions: 3800 },
  { day: "Sun", clicks: 6800, conversions: 3400 },
];

const platformData = [
  { name: "Mobile", value: 65 },
  { name: "Desktop", value: 28 },
  { name: "Tablet", value: 7 },
];

const chartConfig = {
  clicks: {
    label: "Clicks",
    color: "#7C3AED",
  },
  conversions: {
    label: "Conversions",
    color: "#06B6D4",
  },
} satisfies ChartConfig;

export default function AnalyticsPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F3FF]">
        <Loader2 className="animate-spin text-[#7C3AED]" size={40} />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
      <aside className="hidden lg:flex w-64 flex-col border-r-2 border-black bg-[#F5F3FF] z-20">
        <SidebarContent />
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <DashHeader />

        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#F5F3FF]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-headline font-bold text-black tracking-tight">Analytics</h2>
              <p className="text-xs text-black font-bold">Comprehensive performance insights across all logic nodes.</p>
            </div>
            <Button variant="outline" size="sm" className="h-9 px-3 text-xs font-bold border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]">
              <Calendar size={14} className="mr-2" /> Last 7 Days
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <MetricCard label="Total Clicks" value="1.2M" change="+14.2%" icon={<TrendingUp size={16} />} accentColor="yellow" />
            <MetricCard label="Avg Latency" value="42ms" change="-8ms" icon={<Clock size={16} />} accentColor="mint" />
            <MetricCard label="Failure Rate" value="0.01%" change="Stable" icon={<Activity size={16} />} accentColor="purple" />
            <MetricCard label="Active Nodes" value="24/24" change="100%" icon={<Users size={16} />} accentColor="coral" />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
            <Card className="xl:col-span-2 rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
              <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Traffic overview</CardTitle>
                <CardDescription className="text-xs font-bold text-gray-700">Daily click vs conversion performance</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trafficData}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.3} stroke="#000" />
                      <XAxis
                        dataKey="day"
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
                      <Line
                        type="monotone"
                        dataKey="clicks"
                        stroke="#7C3AED"
                        strokeWidth={3}
                        dot={{ r: 4, fill: "#7C3AED", stroke: "#000", strokeWidth: 2 }}
                        activeDot={{ r: 6, strokeWidth: 2, stroke: "#000" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="conversions"
                        stroke="#10B981"
                        strokeWidth={3}
                        strokeDasharray="4 4"
                        dot={{ r: 4, fill: "#10B981", stroke: "#000", strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
              <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Platform distribution</CardTitle>
                <CardDescription className="text-xs font-bold text-gray-700">Traffic source by device category</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ChartContainer config={chartConfig} className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={platformData} layout="vertical">
                      <CartesianGrid horizontal={false} strokeOpacity={0.2} stroke="#000" />
                      <XAxis type="number" hide />
                      <YAxis
                        dataKey="name"
                        type="category"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fontWeight: 700, fill: '#000' }}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar
                        dataKey="value"
                        fill="#06B6D4"
                        stroke="#000"
                        strokeWidth={2}
                        radius={[0, 8, 8, 0]}
                        barSize={32}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <div className="mt-4 space-y-2">
                  {platformData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between p-2 rounded-xl border-2 border-black bg-[#F5F3FF] shadow-[2px_2px_0px_0px_#000000]">
                      <span className="text-xs font-bold text-black">{item.name}</span>
                      <span className="text-xs font-bold text-black">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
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
