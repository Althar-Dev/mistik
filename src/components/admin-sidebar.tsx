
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
  Database
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-white text-zinc-500">
      <div className="p-6 flex items-center gap-3 border-b border-black/5">
        <Image 
          src={logo?.imageUrl || "/img/icon.png"} 
          alt="Mistik Admin" 
          width={24} 
          height={24} 
          className="w-6 h-6 object-contain"
        />
        <div className="flex flex-col">
          <span className="text-sm font-headline font-bold tracking-tight text-black">Mistik Admin</span>
          <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest">Root access</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4 px-2">Core Infrastructure</div>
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
        
        <div className="pt-6 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4 px-2">Management</div>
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

      <div className="p-4 border-t border-black/5 bg-muted/30">
        <Link href="/admin/settings" className="flex items-center gap-3 p-3 rounded-xl hover:bg-black/5 transition-colors group">
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
            pathname === "/admin/settings" ? "bg-black text-white" : "bg-zinc-200 text-black group-hover:bg-zinc-300"
          )}>
            <Settings size={14} />
          </div>
          <div className="flex-1">
            <p className="text-[11px] font-bold text-black">Global Config</p>
            <p className="text-[9px] text-muted-foreground font-medium">v2.4.0-root</p>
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
          ? "bg-black text-white shadow-sm" 
          : "hover:bg-muted/80 text-muted-foreground hover:text-black"
      )}>
        <span className={cn(
          "transition-colors",
          active ? "text-white" : "text-zinc-400 group-hover:text-zinc-600"
        )}>{icon}</span>
        <span className="flex-1">{label}</span>
      </div>
    </Link>
  );
}
