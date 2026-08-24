
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Link2, 
  BarChart3, 
  LayoutDashboard, 
  ChevronRight,
  Settings 
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function SidebarContent() {
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-5 md:p-6 flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Image 
            src={logo?.imageUrl || "/img/icon.png"} 
            alt="Mistik Logo" 
            width={28} 
            height={28} 
            className="w-7 h-7 object-contain"
          />
          <span className="text-lg font-headline font-bold tracking-tighter text-black">Mistik</span>
        </Link>
      </div>
      
      <nav className="flex-1 px-3 space-y-0.5 mt-2">
        <NavItem 
          icon={<LayoutDashboard size={16} />} 
          label="Overview" 
          href="/dashboard" 
          active={pathname === "/dashboard"} 
        />
        <NavItem 
          icon={<Link2 size={16} />} 
          label="Shortlinks" 
          href="/shortlinks" 
          active={pathname === "/shortlinks"} 
        />
        <NavItem 
          icon={<BarChart3 size={16} />} 
          label="Analytics" 
          href="/analytics" 
          active={pathname === "/analytics"} 
        />
      </nav>

      <div className="p-3 border-t">
        <Link href="/settings">
          <div className={`flex items-center gap-2.5 p-2.5 rounded-lg transition-colors cursor-pointer group ${
            pathname === "/settings" ? "bg-black text-white" : "bg-muted/50 hover:bg-muted"
          }`}>
            <div className={`w-7 h-7 rounded-md flex items-center justify-center ${
              pathname === "/settings" ? "bg-white text-black" : "bg-black text-white"
            }`}>
              <Settings size={14} />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className={`text-[11px] font-bold ${pathname === "/settings" ? "text-white" : "text-black"}`}>Settings</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

function NavItem({ icon, label, href, active = false }: { icon: React.ReactNode, label: string, href: string, active?: boolean }) {
  return (
    <Link href={href}>
      <div className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-bold transition-all cursor-pointer ${
        active ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:bg-muted/80 hover:text-black"
      }`}>
        <span className={active ? "text-white" : "text-muted-foreground/60 transition-colors"}>{icon}</span>
        <span className="flex-1">{label}</span>
        {active && <ChevronRight size={10} className="opacity-40" />}
      </div>
    </Link>
  );
}
