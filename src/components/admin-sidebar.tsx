"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Users, 
  Settings,
  Link2,
  Layout,
  Bot,
  CreditCard,
  LogOut
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

interface AdminSidebarProps {
  onNavItemClick?: () => void;
}

export function AdminSidebar({ onNavItemClick }: AdminSidebarProps) {
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');
  const pathname = usePathname();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push("/login");
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F3FF] text-black">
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
          <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">System Admin</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-bold text-gray-500 tracking-widest uppercase mb-2 px-2">Management</div>
        <AdminNavItem 
          icon={<Layout size={16} />} 
          label="Dashboard" 
          href="/admin" 
          active={pathname === "/admin"} 
          onClick={onNavItemClick}
        />
        <AdminNavItem 
          icon={<Link2 size={16} />} 
          label="Shortlinks" 
          href="/admin/shortlinks" 
          active={pathname === "/admin/shortlinks"} 
          onClick={onNavItemClick}
        />
        <AdminNavItem 
          icon={<Users size={16} />} 
          label="Users" 
          href="/admin/users" 
          active={pathname === "/admin/users"} 
          onClick={onNavItemClick}
        />
        
        <div className="pt-4 text-[10px] font-bold text-gray-500 tracking-widest uppercase mb-2 px-2">System</div>
        <AdminNavItem 
          icon={<Bot size={16} />} 
          label="Bot" 
          href="/admin/bot" 
          active={pathname === "/admin/bot"} 
          onClick={onNavItemClick}
        />
        <AdminNavItem 
          icon={<CreditCard size={16} />} 
          label="Subscription" 
          href="/admin/subscription" 
          active={pathname === "/admin/subscription"} 
          onClick={onNavItemClick}
        />
      </nav>

      <div className="p-4 border-t-2 border-black bg-white space-y-2">
        <Link href="/dashboard" onClick={onNavItemClick} className="flex items-center gap-3 p-2.5 rounded-xl border-2 border-black bg-[#F5F3FF] shadow-[2px_2px_0px_0px_#000000] hover:bg-[#10B981] hover:text-white transition-all group">
          <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center border border-black">
            <Layout size={14} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tight">User Dashboard</span>
        </Link>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-2.5 rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] hover:bg-[#7C3AED] hover:text-white transition-all group"
        >
          <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center border border-black">
            <LogOut size={14} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tight">Logout</span>
        </button>
      </div>
    </div>
  );
}

function AdminNavItem({ icon, label, href, active = false, onClick }: { icon: React.ReactNode, label: string, href: string, active?: boolean, onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick}>
      <div className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[11px] font-bold border-2 transition-all cursor-pointer uppercase tracking-tight",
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
