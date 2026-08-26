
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
  Settings,
  Activity,
  Globe,
  CreditCard
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function SidebarContent() {
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-[#F5F3FF] border-r-2 border-black">
      <div className="h-16 flex items-center px-4 md:px-6 border-b-2 border-black bg-white">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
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
      
      <nav className="flex-1 px-3 space-y-2 mt-4">
        <NavItem 
          icon={<LayoutDashboard size={16} />} 
          label="Overview" 
          href="/dashboard" 
          active={pathname === "/dashboard"} 
          accentColor="yellow"
        />
        <NavItem 
          icon={<Activity size={16} />} 
          label="Monitoring" 
          href="/monitoring" 
          active={pathname === "/monitoring"} 
          accentColor="purple"
        />
        <NavItem 
          icon={<Globe size={16} />} 
          label="Check Domain" 
          href="/check-domain" 
          active={pathname === "/check-domain"} 
          accentColor="yellow"
        />
        <NavItem 
          icon={<Link2 size={16} />} 
          label="Shortlinks" 
          href="/shortlinks" 
          active={pathname === "/shortlinks"} 
          accentColor="mint"
        />
        <NavItem 
          icon={<BarChart3 size={16} />} 
          label="Analytics" 
          href="/analytics" 
          active={pathname === "/analytics"} 
          accentColor="purple"
        />
        <NavItem 
          icon={<CreditCard size={16} />} 
          label="Subscription" 
          href="/subscription" 
          active={pathname === "/subscription"} 
          accentColor="mint"
        />
      </nav>

      <div className="p-3 border-t-2 border-black bg-white">
        <Link href="/settings">
          <div className={`flex items-center gap-2.5 p-2.5 rounded-xl border-2 border-black transition-all cursor-pointer ${
            pathname === "/settings" 
              ? "bg-[#7C3AED] text-white shadow-[3px_3px_0px_0px_#000000]" 
              : "bg-[#F5F3FF] text-black hover:bg-[#06B6D4] shadow-[2px_2px_0px_0px_#000000]"
          }`}>
            <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center border border-black">
              <Settings size={14} />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold">Settings</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

function NavItem({ 
  icon, 
  label, 
  href, 
  active = false,
  accentColor = "yellow"
}: { 
  icon: React.ReactNode, 
  label: string, 
  href: string, 
  active?: boolean,
  accentColor?: "yellow" | "mint" | "purple"
}) {
  const bgClasses = {
    yellow: "bg-[#06B6D4] text-black",
    mint: "bg-[#10B981] text-white",
    purple: "bg-[#8B5CF6] text-white"
  }[accentColor];

  return (
    <Link href={href}>
      <div className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer ${
        active 
          ? `${bgClasses} text-black border-black shadow-[3px_3px_0px_0px_#000000] -translate-y-0.5` 
          : "border-transparent text-black hover:border-black hover:bg-white hover:shadow-[2px_2px_0px_0px_#000000]"
      }`}>
        <span className="text-black">{icon}</span>
        <span className="flex-1">{label}</span>
        {active && <ChevronRight size={14} className="stroke-[3]" />}
      </div>
    </Link>
  );
}
