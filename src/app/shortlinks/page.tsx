
"use client";

import { useState, useEffect } from "react";
import { 
  Search, 
  MoreVertical, 
  ExternalLink, 
  Copy, 
  Trash2,
  Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarContent } from "@/components/dash-sidebar";
import { DashHeader } from "@/components/dash-header";

export default function ShortlinksPage() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setMounted(true);
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground font-body">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 flex-col border-r bg-white z-20">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <DashHeader />

        {/* Dashboard Area */}
        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#fafafa]">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-headline font-bold text-black tracking-tight">Shortlinks</h2>
              <p className="text-[11px] text-muted-foreground font-bold">Manage and monitor your logic rotation paths.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={12} />
                <Input 
                  placeholder="Search alias or target..." 
                  className="pl-8 h-8 text-[11px] bg-white border-black/5 focus:ring-black" 
                />
              </div>
              <Button variant="outline" size="sm" className="h-8 px-2 text-[10px] font-bold border-black/5 bg-white">
                <Filter size={12} className="mr-1.5" /> Filter
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <QuickStat label="Total Links" value="1,284" />
            <QuickStat label="Active Clicks" value="892.4k" />
            <QuickStat label="Broken Paths" value="2" alert />
            <QuickStat label="Today's Growth" value="+12" />
          </div>

          <Card className="rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5 overflow-hidden">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-b border-black/5 bg-white">
                    <TableHead className="text-[10px] font-bold text-muted-foreground py-2 pl-4">Alias / Path</TableHead>
                    <TableHead className="text-[10px] font-bold text-muted-foreground py-2">Target URL</TableHead>
                    <TableHead className="text-[10px] font-bold text-muted-foreground py-2 hidden sm:table-cell">Status</TableHead>
                    <TableHead className="text-[10px] font-bold text-muted-foreground py-2">Clicks</TableHead>
                    <TableHead className="w-10 pr-4"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <LinkRow 
                    alias="promo-summer-24" 
                    path="mstk.io/s24" 
                    target="https://shop.brand.com/campaign/summer-2024" 
                    clicks="12,402" 
                    status="Active" 
                  />
                  <LinkRow 
                    alias="referral-node-1" 
                    path="mstk.io/ref1" 
                    target="https://app.mistik.io/signup?ref=internal" 
                    clicks="4,291" 
                    status="Active" 
                  />
                  <LinkRow 
                    alias="beta-redirect" 
                    path="mstk.io/beta" 
                    target="https://legacy-site.net/beta-v2" 
                    clicks="892" 
                    status="Offline" 
                    error
                  />
                  <LinkRow 
                    alias="marketing-ad-fb" 
                    path="mstk.io/fb-ads" 
                    target="https://facebook.com/ads/manager/129402" 
                    clicks="45,012" 
                    status="Active" 
                  />
                  <LinkRow 
                    alias="social-bio-link" 
                    path="mstk.io/bio" 
                    target="https://linktree.com/mistik-official" 
                    clicks="8,122" 
                    status="Active" 
                  />
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <footer className="h-8 border-t bg-white px-4 md:px-6 flex items-center justify-between text-[9px] font-bold tracking-tight text-muted-foreground/60">
          <div className="flex gap-4 md:gap-6">
            <span className="flex items-center gap-1">Node: Singapore-01</span>
            <span className="hidden sm:inline">Shortlink Engine: 1.2.0</span>
          </div>
          <div>
            {mounted ? `Sys clock: ${time}` : "00:00:00"}
          </div>
        </footer>
      </main>
    </div>
  );
}

function QuickStat({ label, value, alert = false }: { label: string, value: string, alert?: boolean }) {
  return (
    <div className="bg-white border border-black/5 p-2.5 rounded-lg shadow-sm">
      <p className="text-[9px] font-bold text-muted-foreground">{label}</p>
      <h4 className={`text-md font-bold font-headline ${alert ? "text-destructive" : "text-black"}`}>{value}</h4>
    </div>
  );
}

function LinkRow({ alias, path, target, clicks, status, error = false }: { 
  alias: string, 
  path: string, 
  target: string, 
  clicks: string, 
  status: string,
  error?: boolean 
}) {
  return (
    <TableRow className="hover:bg-muted/30 border-b border-black/5 last:border-none bg-white">
      <TableCell className="py-3 pl-4">
        <div className="flex flex-col">
          <span className="font-bold text-[11px] text-black">{alias}</span>
          <span className="text-[9px] text-muted-foreground font-medium">{path}</span>
        </div>
      </TableCell>
      <TableCell className="py-3">
        <span className="text-[10px] text-muted-foreground truncate block max-w-[150px] sm:max-w-[250px]">
          {target}
        </span>
      </TableCell>
      <TableCell className="hidden sm:table-cell py-3">
        <Badge variant={error ? "destructive" : "secondary"} className={`text-[8px] font-bold px-1.5 py-0 rounded-md ${!error ? "bg-emerald-50 text-emerald-700 border-emerald-100" : ""}`}>
          {status}
        </Badge>
      </TableCell>
      <TableCell className="font-bold text-[10px] text-black py-3">{clicks}</TableCell>
      <TableCell className="text-right py-3 pr-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md hover:bg-muted">
              <MoreVertical size={14} className="opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-32 border-black/5">
            <DropdownMenuItem className="text-[10px] font-bold gap-2">
              <Copy size={12} /> Copy Link
            </DropdownMenuItem>
            <DropdownMenuItem className="text-[10px] font-bold gap-2">
              <ExternalLink size={12} /> Open Target
            </DropdownMenuItem>
            <DropdownMenuItem className="text-[10px] font-bold gap-2 text-destructive">
              <Trash2 size={12} /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
