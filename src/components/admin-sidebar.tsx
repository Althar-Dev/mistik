
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Users, 
  Settings,
  Activity,
  Database,
  Link2,
  Shield,
  Layout,
  Bot,
  CreditCard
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
          <span className="text-sm font-headline font-bold tracking-tight text-black uppercase">Admin Panel</span>
          <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">System Administration</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-bold text-gray-500 tracking-widest uppercase mb-2 px-2">Management</div>
        <AdminNavItem 
          icon={<Layout size={16} />} 
          label="Dashboard" 
          href="/admin" 
          active={pathname === "/admin"} 
        />
        <AdminNavItem 
          icon={<Link2 size={16} />} 
          label="Shortlinks" 
          href="/admin/shortlinks" 
          active={pathname === "/admin/shortlinks"} 
        />
        <AdminNavItem 
          icon={<Users size={16} />} 
          label="Users" 
          href="/admin/users" 
          active={pathname === "/admin/users"} 
        />
        
        <div className="pt-4 text-[10px] font-bold text-gray-500 tracking-widest uppercase mb-2 px-2">System</div>
        <AdminNavItem 
          icon={<Database size={16} />} 
          label="Database" 
          href="/admin/database" 
          active={pathname === "/admin/database"} 
        />
        <AdminNavItem 
          icon={<Shield size={16} />} 
          label="Security" 
          href="/admin/security" 
          active={pathname === "/admin/security"} 
        />
        <AdminNavItem 
          icon={<Activity size={16} />} 
          label="Health Logs" 
          href="/admin/logs" 
          active={pathname === "/admin/logs"} 
        />
        <AdminNavItem 
          icon={<Bot size={16} />} 
          label="Bot" 
          href="/admin/bot" 
          active={pathname === "/admin/bot"} 
        />
        <AdminNavItem 
          icon={<CreditCard size={16} />} 
          label="Subscription" 
          href="/admin/subscription" 
          active={pathname === "/admin/subscription"} 
        />
      </nav>

      <div className="p-4 border-t-2 border-black bg-white">
        <Link href="/admin/settings" className="flex items-center gap-3 p-3 rounded-xl border-2 border-black bg-[#F5F3FF] shadow-[2px_2px_0px_0px_#000000] hover:bg-[#06B6D4] transition-all group">
          <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center border-2 border-black">
            <Settings size={14} />
          </div>
          <div className="flex-1">
            <p className="text-[11px] font-bold text-black uppercase tracking-tight">System Settings</p>
            <p className="text-[9px] text-gray-500 font-bold">Ver. 2.4.0</p>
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
        "flex items-center gap-3 px-3 py-2 rounded-xl text-[11px] font-bold border-2 transition-all cursor-pointer uppercase tracking-tight",
        active 
          ? "bg-[#06B6D4] text-black border-black shadow-[3px_3px_0px_0px_#000000] -translate-y-0.5" 
          : "border-transparent text-black hover:border-black hover:bg-white hover:shadow-[2px_2px_0px_0px_#000000]"
      )}>
        <span className="text-black opacity-70">{icon}</span>
        <span className="flex-1">{label}</span>
      </div>
    </Link>
  );
}
