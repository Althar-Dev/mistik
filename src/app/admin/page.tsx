"use client";

import React, { useState, useEffect } from "react";
import { 
  Users, 
  ArrowRightLeft, 
  ShieldCheck, 
  AlertCircle,
  Database,
  Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboard() {
  const [totalTraffic, setTotalTraffic] = useState(15420);
  const [activeUsers, setActiveUsers] = useState(842);

  useEffect(() => {
    const interval = setInterval(() => {
      setTotalTraffic(prev => prev + Math.floor(Math.random() * 5));
      setActiveUsers(prev => prev + Math.floor(Math.random() * 3 - 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ResourceCard 
          label="Total Global Traffic" 
          value={totalTraffic.toLocaleString()} 
          progress={75}
          icon={<ArrowRightLeft size={20} className="text-black" />}
          accentColor="yellow"
        />
        <ResourceCard 
          label="Active Workspace Users" 
          value={activeUsers.toLocaleString()} 
          progress={62}
          icon={<Users size={20} className="text-black" />}
          accentColor="purple"
        />
        <ResourceCard 
          label="System Success Rate" 
          value="99.98%" 
          progress={99}
          icon={<ShieldCheck size={20} className="text-black" />}
          accentColor="mint"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white border-2 border-black rounded-2xl shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
            <CardTitle className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <Activity size={16} /> Service Integrity
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <HealthItem label="Redirection Engine" status="operational" latency="8ms" />
            <HealthItem label="Blocklist API" status="operational" latency="12ms" />
            <HealthItem label="Analytics Workers" status="operational" latency="45ms" />
            <HealthItem label="Auth Cluster" status="operational" latency="15ms" />
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-black rounded-2xl shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
            <CardTitle className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <AlertCircle size={16} /> Keamanan & Audit
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-3">
            <AlertItem 
              type="info"
              title="Sync Blocklist"
              desc="4,200 domain baru ditambahkan ke database filter."
            />
            <AlertItem 
              type="warning"
              title="Database I/O"
              desc="Operasi tulis meningkat 15% pada jam sibuk."
            />
            <AlertItem 
              type="error"
              title="SSL Certificate"
              desc="Domain gateway-02 memerlukan pembaruan SSL."
            />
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
  accentColor = "yellow"
}: { 
  label: string, 
  value: string, 
  progress: number, 
  icon: React.ReactNode,
  accentColor?: "yellow" | "purple" | "mint"
}) {
  const bgClasses = {
    yellow: "bg-[#06B6D4] text-black",
    purple: "bg-[#8B5CF6] text-white",
    mint: "bg-[#10B981] text-white"
  }[accentColor];

  return (
    <div className={`${bgClasses} border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-0.5 transition-all`}>
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_#000000]">
          {icon}
        </div>
        <span className="text-3xl font-headline font-bold leading-none">{value}</span>
      </div>
      <p className="text-xs font-bold tracking-tight mb-2.5">{label}</p>
      <div className="w-full bg-white border-2 border-black rounded-full h-3.5 p-0.5 shadow-[2px_2px_0px_0px_#000000] overflow-hidden">
        <div className="bg-black h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

function HealthItem({ label, status, latency }: { label: string, status: string, latency: string }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl border-2 border-black bg-[#F5F3FF] shadow-[2px_2px_0px_0px_#000000]">
      <div className="flex items-center gap-2.5">
        <div className="w-3 h-3 rounded-full bg-[#10B981] border border-black shadow-sm" />
        <span className="text-xs font-bold text-black">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-700 font-bold">{latency}</span>
        <span className="text-xs font-bold bg-[#10B981] border border-black px-2 py-0.5 rounded-md text-white">{status}</span>
      </div>
    </div>
  );
}

function AlertItem({ title, desc, type }: { title: string, desc: string, type: 'error' | 'warning' | 'info' }) {
  const colors = {
    error: 'bg-[#7C3AED] text-white',
    warning: 'bg-[#06B6D4] text-black',
    info: 'bg-[#8B5CF6] text-white',
  };
  
  return (
    <div className={`p-3.5 rounded-xl border-2 border-black ${colors[type]} flex gap-3 shadow-[3px_3px_0px_0px_#000000]`}>
      <AlertCircle size={18} className="shrink-0 mt-0.5 stroke-[2.5]" />
      <div>
        <h5 className="text-xs font-bold leading-none mb-1">{title}</h5>
        <p className="text-xs font-semibold opacity-90">{desc}</p>
      </div>
    </div>
  );
}
