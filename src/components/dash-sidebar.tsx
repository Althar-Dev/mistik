
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Link2, 
  BarChart3, 
  LayoutDashboard, 
  LogOut, 
  ChevronRight,
  Settings 
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function SidebarContent() {
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');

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
          <span className="text-lg font-headline font-bold tracking-tighter">Mistik</span>
        </Link>
      </div>
      <nav className="flex-1 px-3 space-y-0.5 mt-2">
        <NavItem icon={<LayoutDashboard size={16} />} label="Overview" active />
        <NavItem icon={<Link2 size={16} />} label="Shortlinks" />
        <NavItem icon={<BarChart3 size={16} />} label="Analytics" />
        
        <div className="pt-4 mt-4 border-t border-black/5">
          <NavItem icon={<Settings size={16} />} label="Settings" />
        </div>
      </nav>
      <div className="p-3 border-t">
        <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer group">
          <div className="w-7 h-7 rounded-md bg-black flex items-center justify-center text-white text-[9px] font-bold">A</div>
          <div className="flex-1 overflow-hidden">
            <p className="text-[11px] font-bold truncate">Admin Node</p>
            <p className="text-[8px] text-muted-foreground font-bold tracking-tighter">Connected</p>
          </div>
          <LogOut size={12} className="text-muted-foreground group-hover:text-black" />
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-bold transition-all cursor-pointer ${
      active ? "bg-black text-white shadow-sm" : "text-muted-foreground hover:bg-muted/80 hover:text-black"
    }`}>
      <span className={active ? "text-white" : "text-muted-foreground/60 transition-colors"}>{icon}</span>
      <span className="flex-1">{label}</span>
      {active && <ChevronRight size={10} className="opacity-40" />}
    </div>
  );
}
