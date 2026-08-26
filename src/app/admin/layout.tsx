'use client';

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import { AdminSidebar } from "@/components/admin-sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Menu, User, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from "@/components/ui/sheet";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile, loading, profileLoading } = useUser();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !profileLoading) {
      if (!user) {
        router.push('/login');
      } else if (profile?.admin !== true) {
        router.push('/dashboard');
      }
    }
  }, [user, profile, loading, profileLoading, router]);

  if (loading || (user && profileLoading)) {
    return (
      <div className="flex min-h-screen bg-[#F5F3FF]">
        <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 z-50 border-r-2 border-black bg-white">
          <div className="p-6 space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <div className="space-y-2 pt-8">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          </div>
        </aside>
        <main className="flex-1 lg:pl-64 p-6">
          <header className="h-16 border-b-2 border-black bg-white flex items-center justify-between px-6 mb-6">
             <Skeleton className="h-8 w-48" />
             <Skeleton className="h-8 w-32" />
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Skeleton className="h-32 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
          </div>
          <Skeleton className="h-96 w-full rounded-2xl" />
        </main>
      </div>
    );
  }

  if (!user || profile?.admin !== true) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 z-50 border-r-2 border-black bg-[#F5F3FF]">
        <AdminSidebar />
      </aside>

      <main className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Responsive Header */}
        <header className="h-16 border-b-2 border-black bg-white flex items-center justify-between px-4 md:px-6 sticky top-0 z-40">
          <div className="flex items-center gap-3">
            {/* Mobile Menu Trigger */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden h-9 w-9 border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
                  <Menu size={18} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64 border-r-2 border-black">
                <SheetHeader className="sr-only">
                  <SheetTitle>Admin Navigation</SheetTitle>
                  <SheetDescription>Access administrative controls and system settings.</SheetDescription>
                </SheetHeader>
                <AdminSidebar onNavItemClick={() => setIsMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>

            <h2 className="text-sm font-bold text-black uppercase tracking-tight hidden xs:block">Admin</h2>
            <div className="h-5 w-[2px] bg-black hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-gray-500">
              System v2.4.0
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end mr-1 text-right hidden xs:flex">
              <span className="text-xs font-bold text-black leading-none">{profile?.displayName || "Admin"}</span>
              <span className="text-[9px] text-gray-500 font-bold mt-0.5 uppercase">Root Access</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-black border-2 border-black shadow-[2px_2px_0px_0px_#000000] flex items-center justify-center text-white text-xs font-bold shrink-0">
              {profile?.displayName?.charAt(0).toUpperCase() || "A"}
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto bg-[#F5F3FF]">
          {children}
        </div>
      </main>
    </div>
  );
}
