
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
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r-2 border-black bg-[#F5F3FF] z-20">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <DashHeader />

        {/* Dashboard Area */}
        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#F5F3FF]">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-headline font-bold text-black tracking-tight">Shortlinks</h2>
              <p className="text-xs text-black font-bold">Manage and monitor your logic rotation paths.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black" size={14} />
                <Input
                  placeholder="Search alias or target..."
                  className="pl-9 h-9 text-xs bg-white border-2 border-black focus:shadow-[4px_4px_0px_0px_#000000]"
                />
              </div>
              <Button variant="outline" size="sm" className="h-9 px-3 text-xs font-bold border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]">
                <Filter size={14} className="mr-1.5" /> Filter
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <QuickStat label="Total Links" value="1,284" accentColor="yellow" />
            <QuickStat label="Active Clicks" value="892.4k" accentColor="mint" />
            <QuickStat label="Broken Paths" value="2" alert accentColor="coral" />
            <QuickStat label="Today's Growth" value="+12" accentColor="purple" />
          </div>

          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-b-2 border-black bg-[#F5F3FF]">
                    <TableHead className="text-xs font-bold text-black py-3 pl-5">Alias / Path</TableHead>
                    <TableHead className="text-xs font-bold text-black py-3">Target URL</TableHead>
                    <TableHead className="text-xs font-bold text-black py-3 hidden sm:table-cell">Status</TableHead>
                    <TableHead className="text-xs font-bold text-black py-3">Clicks</TableHead>
                    <TableHead className="w-12 pr-4"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <LinkRow
                    alias="promo-summer"
                    path="/s/summer24"
                    target="https://campaign.brand.com/v2/landing"
                    clicks="142.8k"
                    status="Active"
                  />
                  <LinkRow
                    alias="app-download"
                    path="/s/get-app"
                    target="https://store.apple.com/app/id984920"
                    clicks="88.2k"
                    status="Active"
                  />
                  <LinkRow
                    alias="partner-ref"
                    path="/s/ref-hub"
                    target="https://partner-portal.io/register"
                    clicks="0"
                    status="Error"
                    error
                  />
                  <LinkRow
                    alias="doc-latest"
                    path="/s/docs"
                    target="https://docs.mistic.dev/v2/api"
                    clicks="12.4k"
                    status="Active"
                  />
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function QuickStat({
  label,
  value,
  alert = false,
  accentColor = "yellow"
}: {
  label: string,
  value: string,
  alert?: boolean,
  accentColor?: "yellow" | "mint" | "coral" | "purple"
}) {
  const bgClasses = {
    yellow: "bg-[#06B6D4] text-black",
    mint: "bg-[#10B981] text-white",
    coral: "bg-[#7C3AED] text-white",
    purple: "bg-[#8B5CF6] text-white"
  }[accentColor];

  return (
    <div className={`${bgClasses} border-2 border-black p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_#000000] hover:-translate-y-0.5 transition-all`}>
      <p className="text-xs font-bold">{label}</p>
      <h4 className="text-xl font-bold font-headline mt-0.5">{value}</h4>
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
    <TableRow className="hover:bg-[#F5F3FF] border-b border-black last:border-none bg-white">
      <TableCell className="py-3.5 pl-5">
        <div className="flex flex-col">
          <span className="font-bold text-xs text-black">{alias}</span>
          <span className="text-[10px] text-gray-700 font-bold">{path}</span>
        </div>
      </TableCell>
      <TableCell className="py-3.5">
        <span className="text-xs font-semibold text-gray-700 truncate block max-w-[150px] sm:max-w-[250px]">
          {target}
        </span>
      </TableCell>
      <TableCell className="hidden sm:table-cell py-3.5">
        <Badge variant={error ? "destructive" : "mint"} className="text-xs font-bold px-3 py-0.5">
          {status}
        </Badge>
      </TableCell>
      <TableCell className="font-bold text-xs text-black py-3.5">{clicks}</TableCell>
      <TableCell className="text-right py-3.5 pr-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="h-7 w-7 rounded-lg border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]">
              <MoreVertical size={14} className="text-black" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
            <DropdownMenuItem className="text-xs font-bold gap-2">
              <Copy size={13} /> Copy Link
            </DropdownMenuItem>
            <DropdownMenuItem className="text-xs font-bold gap-2">
              <ExternalLink size={13} /> Open Target
            </DropdownMenuItem>
            <DropdownMenuItem className="text-xs font-bold gap-2 text-destructive focus:bg-[#7C3AED] focus:text-white">
              <Trash2 size={13} /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
