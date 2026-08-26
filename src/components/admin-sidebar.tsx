"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  ShieldAlert, 
  Server, 
  Users, 
  Settings,
  Activity,
  Database,
  Globe
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-[#F5F3FF] text-black border-r-2 border-black">
      <div className="h-16 flex items-center gap-3 border-b-2 border-black bg-white px-6">
        <Image 
          src={logo?.imageUrl || "/img/icon.png"} 
          alt="Mistik Admin" 
          width={28} 
          height={28} 
          className="w-7 h-7 object-contain"
        />
        <div className="flex flex-col">
          <span className="text-sm font-headline font-bold tracking-tight text-black">Mistik Admin</span>
          <span className="text-[10px] font-bold text-[#7C3AED] tracking-tight">Root Access Control</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <div className="text-xs font-bold text-black tracking-wider uppercase mb-3 px-2">Core Infrastructure</div>
        <AdminNavItem 
          icon={<Activity size={16} />} 
          label="System Health" 
          href="/admin" 
          active={pathname === "/admin"} 
        />
        <AdminNavItem 
          icon={<Globe size={16} />} 
          label="Domain Clusters" 
          href="/admin/clusters" 
          active={pathname === "/admin/clusters"} 
        />
        <AdminNavItem 
          icon={<Database size={16} />} 
          label="Master Database" 
          href="/admin/database" 
          active={pathname === "/admin/database"} 
        />
        
        <div className="pt-4 text-xs font-bold text-black tracking-wider uppercase mb-3 px-2">Access Management</div>
        <AdminNavItem 
          icon={<Users size={16} />} 
          label="User Accounts" 
          href="/admin/users" 
          active={pathname === "/admin/users"} 
        />
        <AdminNavItem 
          icon={<ShieldAlert size={16} />} 
          label="Security Audits" 
          href="/admin/security" 
          active={pathname === "/admin/security"} 
        />
      </nav>

      <div className="p-4 border-t-2 border-black bg-white">
        <Link href="/admin/settings" className="flex items-center gap-3 p-3 rounded-xl border-2 border-black bg-[#F5F3FF] shadow-[2px_2px_0px_0px_#000000] hover:bg-[#06B6D4] transition-all group">
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center border-2 border-black transition-colors",
            pathname === "/admin/settings" ? "bg-black text-white" : "bg-[#7C3AED] text-white"
          )}>
            <Settings size={14} />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-black">Global Config</p>
            <p className="text-[10px] text-black font-bold">Version 2.4.0-STABLE</p>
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
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer",
        active 
          ? "bg-[#06B6D4] text-black border-black shadow-[3px_3px_0px_0px_#000000] -translate-y-0.5" 
          : "border-transparent text-black hover:border-black hover:bg-white hover:shadow-[2px_2px_0px_0px_#000000]"
      )}>
        <span className="text-black">{icon}</span>
        <span className="flex-1">{label}</span>
      </div>
    </Link>
  );
}
