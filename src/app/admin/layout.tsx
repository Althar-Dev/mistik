
import React from "react";
import { AdminSidebar } from "@/components/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
      {/* Admin Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 z-50 border-r-2 border-black bg-[#F5F3FF]">
        <AdminSidebar />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Admin Header */}
        <header className="h-16 border-b-2 border-black bg-white flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h2 className="text-xs font-bold text-black uppercase tracking-wider">Admin control center</h2>
            <div className="h-5 w-[2px] bg-black hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2 bg-[#10B981] border-2 border-black px-3 py-0.5 rounded-full shadow-[2px_2px_0px_0px_#000000]">
              <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
              <span className="text-xs font-bold text-white">Systems online</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end mr-1">
              <span className="text-xs font-bold text-black leading-none">Superuser</span>
              <span className="text-[10px] text-gray-700 font-bold mt-0.5">192.168.1.1</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[#7C3AED] border-2 border-black shadow-[2px_2px_0px_0px_#000000] flex items-center justify-center text-white text-xs font-bold">
              SU
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 max-w-7xl w-full mx-auto bg-[#F5F3FF]">
          {children}
        </div>
      </main>
    </div>
  );
}
