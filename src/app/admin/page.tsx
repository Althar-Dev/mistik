"use client";

import React, { useState, useEffect } from "react";
import { 
  Users, 
  ArrowRightLeft, 
  ShieldCheck, 
  Activity,
  Server,
  AlertTriangle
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
          accentColor="cyan"
        />
        <ResourceCard 
          label="Platform Users" 
          value={activeUsers.toLocaleString()} 
          progress={62}
          icon={<Users size={20} className="text-black" />}
          accentColor="purple"
        />
        <ResourceCard 
          label="System Health" 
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
              <Server size={16} /> Services Status
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <HealthItem label="Redirection API" status="online" latency="8ms" />
            <HealthItem label="Domain Validator" status="online" latency="12ms" />
            <HealthItem label="Analytics Engine" status="online" latency="45ms" />
            <HealthItem label="Authentication Service" status="online" latency="15ms" />
          </CardContent>
        </Card>

        <Card className="bg-white border-2 border-black rounded-2xl shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
            <CardTitle className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-2">
              <Activity size={16} /> Security Logs
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-3">
            <LogItem 
              type="info"
              title="Database Sync"
              desc="4,200 new blacklisted domains synchronized."
            />
            <LogItem 
              type="warning"
              title="Traffic Spike"
              desc="I/O operations increased by 15% in the last hour."
            />
            <LogItem 
              type="error"
              title="SSL Expiry"
              desc="Gateway-02 SSL certificate requires immediate renewal."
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
  accentColor = "cyan"
}: { 
  label: string, 
  value: string, 
  progress: number, 
  icon: React.ReactNode,
  accentColor?: "cyan" | "purple" | "mint"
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
        <span className="text-2xl font-headline font-bold leading-none">{value}</span>
      </div>
      <p className="text-xs font-bold tracking-tight mb-2.5">{label}</p>
      <div className="w-full bg-white border-2 border-black rounded-full h-3 p-0.5 shadow-[2px_2px_0px_0px_#000000] overflow-hidden">
        <div className="bg-black h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

function HealthItem({ label, status, latency }: { label: string, status: string, latency: string }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl border-2 border-black bg-[#F5F3FF] shadow-[2px_2px_0px_0px_#000000]">
      <div className="flex items-center gap-2.5">
        <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] border border-black" />
        <span className="text-xs font-bold text-black">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[10px] text-gray-500 font-bold uppercase">{latency}</span>
        <span className="text-[10px] font-bold bg-[#10B981] border-2 border-black px-2 py-0.5 rounded text-white uppercase tracking-tighter">{status}</span>
      </div>
    </div>
  );
}

function LogItem({ title, desc, type }: { title: string, desc: string, type: 'error' | 'warning' | 'info' }) {
  const colors = {
    error: 'bg-[#7C3AED] text-white',
    warning: 'bg-[#06B6D4] text-black',
    info: 'bg-[#8B5CF6] text-white',
  };
  
  return (
    <div className={`p-3 rounded-xl border-2 border-black ${colors[type]} flex gap-3 shadow-[3px_3px_0px_0px_#000000]`}>
      <AlertTriangle size={16} className="shrink-0 mt-0.5" />
      <div>
        <h5 className="text-[11px] font-bold leading-none mb-1 uppercase tracking-tight">{title}</h5>
        <p className="text-[10px] font-medium opacity-90 leading-tight">{desc}</p>
      </div>
    </div>
  );
}
