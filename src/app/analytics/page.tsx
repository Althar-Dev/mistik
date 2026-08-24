
"use client";

import { useState, useEffect } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  MousePointer2, 
  Globe2,
  Calendar
} from "lucide-react";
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
    color: "hsl(var(--primary))",
  },
  conversions: {
    label: "Conversions",
    color: "hsl(var(--muted-foreground))",
  },
} satisfies ChartConfig;

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setMounted(true);
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex min-h-screen bg-background text-foreground font-body">
      <aside className="hidden lg:flex w-60 flex-col border-r bg-white z-20">
        <SidebarContent />
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <DashHeader />

        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#fafafa]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-headline font-bold text-black tracking-tight">Analytics</h2>
              <p className="text-[11px] text-muted-foreground font-bold">Comprehensive performance insights across all logic nodes.</p>
            </div>
            <Button variant="outline" size="sm" className="h-8 px-3 text-[10px] font-bold border-black/5 bg-white">
              <Calendar size={12} className="mr-2" /> Last 7 Days
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricCard 
              label="Total Engagement" 
              value="892.4k" 
              change="+12.5%" 
              icon={<MousePointer2 size={14} />} 
            />
            <MetricCard 
              label="Conversion Rate" 
              value="42.8%" 
              change="+2.1%" 
              icon={<TrendingUp size={14} />} 
            />
            <MetricCard 
              label="Unique Users" 
              value="124.9k" 
              change="+5.4%" 
              icon={<Users size={14} />} 
            />
            <MetricCard 
              label="Active Regions" 
              value="18" 
              change="Stable" 
              icon={<Globe2 size={14} />} 
            />
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
            <Card className="xl:col-span-2 rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5">
              <CardHeader className="py-4 px-6 border-b border-black/5">
                <CardTitle className="text-[12px] font-headline font-bold text-muted-foreground">Traffic overview</CardTitle>
                <CardDescription className="text-[10px]">Daily click vs conversion performance</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trafficData}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" strokeOpacity={0.1} />
                      <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 10, fontWeight: 600 }}
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 10, fontWeight: 600 }}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line 
                        type="monotone" 
                        dataKey="clicks" 
                        stroke="var(--color-clicks)" 
                        strokeWidth={2} 
                        dot={false}
                        activeDot={{ r: 4, strokeWidth: 0 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="conversions" 
                        stroke="var(--color-conversions)" 
                        strokeWidth={2} 
                        strokeDasharray="4 4"
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5">
              <CardHeader className="py-4 px-6 border-b border-black/5">
                <CardTitle className="text-[12px] font-headline font-bold text-muted-foreground">Platform distribution</CardTitle>
                <CardDescription className="text-[10px]">Traffic source by device category</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={platformData} layout="vertical">
                      <CartesianGrid horizontal={false} strokeOpacity={0.1} />
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fontSize: 10, fontWeight: 600 }}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar 
                        dataKey="value" 
                        fill="var(--color-clicks)" 
                        radius={[0, 4, 4, 0]} 
                        barSize={32}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <div className="mt-4 space-y-2">
                  {platformData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-muted-foreground">{item.name}</span>
                      <span className="text-[10px] font-bold text-black">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <footer className="h-8 border-t bg-white px-4 md:px-6 flex items-center justify-between text-[9px] font-bold tracking-tight text-muted-foreground/60">
          <div className="flex gap-4 md:gap-6">
            <span className="flex items-center gap-1">Node: Singapore-01</span>
            <span className="hidden sm:inline">Analytics Engine: 2.1.0-alpha</span>
          </div>
          <div>
            {mounted ? `Sys clock: ${time}` : "00:00:00"}
          </div>
        </footer>
      </main>
    </div>
  );
}

function MetricCard({ label, value, change, icon }: { label: string, value: string, change: string, icon: React.ReactNode }) {
  const isPositive = change.startsWith("+");
  return (
    <div className="bg-white border border-black/5 p-3 rounded-xl shadow-sm space-y-1">
      <div className="flex items-center justify-between">
        <div className="p-1 bg-muted rounded text-black">{icon}</div>
        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
          change === "Stable" ? "bg-muted text-muted-foreground" : 
          isPositive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
        }`}>
          {change}
        </span>
      </div>
      <div>
        <h4 className="text-lg font-headline font-bold text-black leading-none">{value}</h4>
        <p className="text-[9px] font-bold text-muted-foreground mt-1">{label}</p>
      </div>
    </div>
  );
}
