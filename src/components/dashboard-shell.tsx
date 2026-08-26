'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { SidebarContent } from '@/components/dash-sidebar';
import { DashHeader } from '@/components/dash-header';
import { Skeleton } from '@/components/ui/skeleton';

const DASHBOARD_PATHS = [
  '/dashboard',
  '/monitoring',
  '/analytics',
  '/shortlinks',
  '/settings',
  '/check-domain',
  '/subscription'
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useUser();

  const isDashboardPath = DASHBOARD_PATHS.some(path => pathname === path || pathname.startsWith(path + '/'));

  useEffect(() => {
    if (!loading && !user && isDashboardPath) {
      router.push('/login');
    }
  }, [user, loading, isDashboardPath, router]);

  if (isDashboardPath) {
    if (loading) {
      return (
        <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
          <aside className="hidden lg:flex w-64 flex-col border-r-2 border-black bg-[#F5F3FF] z-20 fixed inset-y-0">
            <SidebarContent />
          </aside>

          <main className="flex-1 flex flex-col min-h-screen lg:pl-64">
            <DashHeader />
            <div className="flex-1 p-4 md:p-6 space-y-6">
              <div className="space-y-2">
                <Skeleton className="h-8 w-[250px] bg-black/10" />
                <Skeleton className="h-4 w-[350px] bg-black/5" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Skeleton className="h-32 rounded-2xl bg-black/5 border-2 border-black/10" />
                <Skeleton className="h-32 rounded-2xl bg-black/5 border-2 border-black/10" />
                <Skeleton className="h-32 rounded-2xl bg-black/5 border-2 border-black/10" />
                <Skeleton className="h-32 rounded-2xl bg-black/5 border-2 border-black/10" />
              </div>
              <Skeleton className="h-[400px] w-full rounded-2xl bg-black/5 border-2 border-black/10" />
            </div>
          </main>
        </div>
      );
    }

    if (!user) return null;

    return (
      <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
        <aside className="hidden lg:flex w-64 flex-col border-r-2 border-black bg-[#F5F3FF] z-20 fixed inset-y-0">
          <SidebarContent />
        </aside>

        <main className="flex-1 flex flex-col min-h-screen lg:pl-64">
          <DashHeader />
          <div className="flex-1 p-4 md:p-6 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    );
  }

  return <>{children}</>;
}
