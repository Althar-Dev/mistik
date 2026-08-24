
import React from "react";
import { AdminSidebar } from "@/components/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#fafafa] text-foreground font-body">
      {/* Admin Sidebar - Now Light themed but distinct */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 z-50 border-r border-black/5">
        <AdminSidebar />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 flex flex-col">
        {/* Admin Header */}
        <header className="h-16 border-b border-black/5 bg-white/80 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Admin control center</h2>
            <div className="h-4 w-px bg-black/10 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-600">Systems online</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end mr-2">
              <span className="text-[11px] font-bold text-black leading-none">Superuser</span>
              <span className="text-[9px] text-muted-foreground font-medium">192.168.1.1</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-black border border-black/10 flex items-center justify-center text-white text-[10px] font-bold">
              SU
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
