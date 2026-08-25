
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Link2,
  Globe,
  BarChart3,
  ArrowRightLeft,
  Activity,
  Loader2
} from "lucide-react";
import { useUser } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { SidebarContent } from "@/components/dash-sidebar";
import { DashHeader } from "@/components/dash-header";

export default function MistikDashboard() {
  const { user, loading } = useUser();
  const router = useRouter();
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F3FF]">
        <Loader2 className="animate-spin text-[#7C3AED]" size={40} />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
      <aside className="hidden lg:flex w-64 flex-col border-r-2 border-black bg-[#F5F3FF] z-20">
        <SidebarContent />
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <DashHeader />

        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#F5F3FF]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            <StatCard label="Shortlinks" value="1,284" sub="+12 today" icon={<Link2 size={18} />} accentColor="yellow" />
            <StatCard label="Domains" value="42" sub="3 offline" icon={<Globe size={18} />} accentColor="coral" />
            <StatCard label="Traffic" value="892k" sub="+4.2% week" icon={<BarChart3 size={18} />} accentColor="mint" />
            <StatCard label="Rotations" value="12,042" sub="Active" icon={<ArrowRightLeft size={18} />} accentColor="purple" />
          </div>

          <div className="grid grid-cols-1 gap-4 md:gap-6">
            <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between py-3 px-5 border-b-2 border-black bg-[#F5F3FF] space-y-0">
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Domain cluster pool</CardTitle>
                <Button variant="outline" size="sm" className="rounded-xl px-3 text-xs font-bold h-7 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]">Configure</Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b-2 border-black bg-gray-50">
                      <TableHead className="text-xs font-bold text-black py-3 pl-5">Node domain</TableHead>
                      <TableHead className="text-xs font-bold text-black py-3 hidden sm:table-cell">Status</TableHead>
                      <TableHead className="text-xs font-bold text-black py-3">Health</TableHead>
                      <TableHead className="w-12 py-3"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <DomainRow name="link-x.studio" status="Active" health="99.2%" />
                    <DomainRow name="fast-rotator.io" status="Active" health="98.5%" />
                    <DomainRow name="proxy-node.net" status="Error" health="0%" error />
                    <DomainRow name="secure-path.org" status="Active" health="99.9%" />
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  icon,
  accentColor = "yellow"
}: {
  label: string,
  value: string,
  sub: string,
  icon: React.ReactNode,
  accentColor?: "yellow" | "coral" | "mint" | "purple"
}) {
  const bgClasses = {
    yellow: "bg-[#06B6D4] text-black",
    coral: "bg-[#7C3AED] text-white",
    mint: "bg-[#10B981] text-white",
    purple: "bg-[#8B5CF6] text-white"
  }[accentColor];

  return (
    <div className={`p-4 md:p-5 rounded-2xl ${bgClasses} border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#000000] transition-all`}>
      <div className="flex justify-between items-start mb-3">
        <div className="p-2 bg-white border-2 border-black rounded-xl text-black shadow-[2px_2px_0px_0px_#000000]">{icon}</div>
        <span className="text-[10px] font-bold px-2.5 py-0.5 bg-white border-2 border-black rounded-full text-black shadow-[2px_2px_0px_0px_#000000]">{sub}</span>
      </div>
      <h3 className="text-2xl md:text-3xl font-headline font-bold leading-none">{value}</h3>
      <p className="text-xs font-bold mt-1.5">{label}</p>
    </div>
  );
}

function DomainRow({ name, status, health, error = false }: { name: string, status: string, health: string, error?: boolean }) {
  return (
    <TableRow className="hover:bg-[#F5F3FF] border-b border-black last:border-none">
      <TableCell className="font-bold text-xs py-3.5 text-black pl-5">{name}</TableCell>
      <TableCell className="hidden sm:table-cell py-3.5">
        <Badge variant={error ? "destructive" : "mint"} className="text-xs font-bold px-3 py-0.5">
          {status}
        </Badge>
      </TableCell>
      <TableCell className="font-bold text-xs text-black py-3.5">{health}</TableCell>
      <TableCell className="text-right py-3.5 pr-4">
        <Button variant="outline" size="icon" className="h-7 w-7 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000000] bg-white">
          <Activity size={13} className="text-black" />
        </Button>
      </TableCell>
    </TableRow>
  );
}
