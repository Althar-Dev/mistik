
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  Server,
  Cpu,
  Zap,
  Loader2,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { useUser } from "@/firebase";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SidebarContent } from "@/components/dash-sidebar";
import { DashHeader } from "@/components/dash-header";
import { Badge } from "@/components/ui/badge";

export default function MonitoringPage() {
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

        <div className="flex-1 p-4 md:p-6 space-y-6 overflow-auto bg-[#F5F3FF]">
          <div>
            <h2 className="text-2xl font-headline font-bold text-black tracking-tight">System Monitoring</h2>
            <p className="text-xs text-black font-bold">Real-time infrastructure health and performance metrics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MonitorCard 
              label="CPU Load" 
              value="24%" 
              status="Normal"
              icon={<Cpu size={20} />}
              color="yellow"
            />
            <MonitorCard 
              label="Memory" 
              value="4.2GB / 8GB" 
              status="Optimized"
              icon={<Server size={20} />}
              color="mint"
            />
            <MonitorCard 
              label="Latency" 
              value="12ms" 
              status="Fast"
              icon={<Zap size={20} />}
              color="purple"
            />
          </div>

          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
            <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
              <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Node Status Logs</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <StatusLog node="Node-Asia-01" status="Operational" time="Just now" />
              <StatusLog node="Node-US-East" status="Operational" time="2 mins ago" />
              <StatusLog node="Node-EU-West" status="Maintenance" time="15 mins ago" warning />
              <StatusLog node="Node-Global-Edge" status="Operational" time="45 mins ago" />
            </CardContent>
          </Card>
        </div>
      </main>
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
    <div className={`${bgClasses} p-5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_#000000] space-y-3`}>
      <div className="flex justify-between items-start text-white">
        <div className="p-2 bg-white border-2 border-black rounded-xl text-black shadow-[2px_2px_0px_0px_#000000]">{icon}</div>
        <Badge variant="outline" className="bg-white text-black font-bold">{status}</Badge>
      </div>
      <div>
        <h4 className="text-3xl font-headline font-bold text-white">{value}</h4>
        <p className="text-xs font-bold text-white/90 uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}

function StatusLog({ node, status, time, warning = false }: { node: string, status: string, time: string, warning?: boolean }) {
  return (
    <div className="flex items-center justify-between p-3.5 rounded-xl border-2 border-black bg-[#F5F3FF] shadow-[2px_2px_0px_0px_#000000]">
      <div className="flex items-center gap-3">
        {warning ? <AlertTriangle size={18} className="text-[#7C3AED]" /> : <CheckCircle2 size={18} className="text-[#10B981]" />}
        <span className="text-xs font-bold">{node}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-[10px] font-bold text-gray-500">{time}</span>
        <Badge variant={warning ? "destructive" : "mint"} className="text-[10px] px-2 py-0">{status}</Badge>
      </div>
    </div>
  );
}
