
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  ShieldAlert, 
  Server, 
  Users, 
  Terminal, 
  Settings,
  Activity,
  ChevronRight,
  Database
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-zinc-400 border-r border-white/5">
      <div className="p-6 flex items-center gap-3 border-b border-white/5 bg-black/20">
        <Image 
          src={logo?.imageUrl || "/img/icon.png"} 
          alt="Mistik Admin" 
          width={24} 
          height={24} 
          className="w-6 h-6 object-contain brightness-200"
        />
        <div className="flex flex-col">
          <span className="text-sm font-headline font-bold tracking-tight text-white">Mistik Admin</span>
          <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Root access</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4 px-2">Core Infrastructure</div>
        <AdminNavItem 
          icon={<Activity size={16} />} 
          label="System Health" 
          href="/admin" 
          active={pathname === "/admin"} 
        />
        <AdminNavItem 
          icon={<Server size={16} />} 
          label="Node Clusters" 
          href="/admin/clusters" 
          active={pathname === "/admin/clusters"} 
        />
        <AdminNavItem 
          icon={<Database size={16} />} 
          label="Database" 
          href="/admin/database" 
          active={pathname === "/admin/database"} 
        />
        
        <div className="pt-6 text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4 px-2">Management</div>
        <AdminNavItem 
          icon={<Users size={16} />} 
          label="User Access" 
          href="/admin/users" 
          active={pathname === "/admin/users"} 
        />
        <AdminNavItem 
          icon={<ShieldAlert size={16} />} 
          label="Security Audits" 
          href="/admin/security" 
          active={pathname === "/admin/security"} 
        />
        <AdminNavItem 
          icon={<Terminal size={16} />} 
          label="Console Logs" 
          href="/admin/logs" 
          active={pathname === "/admin/logs"} 
        />
      </nav>

      <div className="p-4 bg-black/40 border-t border-white/5">
        <Link href="/admin/settings" className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group">
          <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-white group-hover:bg-zinc-700 transition-colors">
            <Settings size={14} />
          </div>
          <div className="flex-1">
            <p className="text-[11px] font-bold text-zinc-300">Global Config</p>
            <p className="text-[9px] text-zinc-500 font-medium">v2.4.0-root</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

function AdminNavItem({ icon, label, href, active = false }: { icon: React.ReactNode, label: string, href: string, active?: boolean }) {
  return (
    <Link href={href}>
      <div className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[12px] font-bold transition-all group cursor-pointer",
        active 
          ? "bg-white/10 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]" 
          : "hover:bg-white/5 hover:text-zinc-200"
      )}>
        <span className={cn(
          "transition-colors",
          active ? "text-emerald-400" : "text-zinc-500 group-hover:text-zinc-400"
        )}>{icon}</span>
        <span className="flex-1">{label}</span>
        {active && <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />}
      </div>
    </Link>
  );
}
