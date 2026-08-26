"use client";

import { useMemo } from "react";
import {
  Link2,
  Globe,
  BarChart3,
  ArrowRightLeft,
  Activity
} from "lucide-react";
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
import { useCollection, useUser, useFirestore } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

export default function MistikDashboard() {
  const { user } = useUser();
  const db = useFirestore();

  // Simplified queries (removed orderBy to avoid needing composite indexes immediately)
  const domainsQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "domains"),
      where("userId", "==", user.uid)
    );
  }, [db, user]);

  const shortlinksQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "shortlinks"),
      where("userId", "==", user.uid)
    );
  }, [db, user]);

  const { data: domains, loading: domainsLoading } = useCollection(domainsQuery);
  const { data: shortlinks, loading: linksLoading } = useCollection(shortlinksQuery);

  if (domainsLoading || linksLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 rounded-2xl border-2 border-black/10" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-2xl border-2 border-black/10" />
      </div>
    );
  }

  const totalClicks = shortlinks?.reduce((acc, curr: any) => acc + (curr.clicks || 0), 0) || 0;

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        <StatCard 
          label="Shortlinks" 
          value={shortlinks?.length.toString() || "0"} 
          sub="Total" 
          icon={<Link2 size={18} />} 
          accentColor="yellow" 
        />
        <StatCard 
          label="Domains" 
          value={domains?.length.toString() || "0"} 
          sub={domains ? `${domains.filter((d: any) => d.status === "Offline").length} offline` : "0 offline"} 
          icon={<Globe size={18} />} 
          accentColor="coral" 
        />
        <StatCard 
          label="Traffic" 
          value={totalClicks > 1000 ? `${(totalClicks / 1000).toFixed(1)}k` : totalClicks.toString()} 
          sub="All time" 
          icon={<BarChart3 size={18} />} 
          accentColor="mint" 
        />
        <StatCard 
          label="Rotations" 
          value="Active" 
          sub="System status" 
          icon={<ArrowRightLeft size={18} />} 
          accentColor="purple" 
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:gap-6">
        <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-5 border-b-2 border-black bg-[#F5F3FF] space-y-0">
            <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Domain cluster pool</CardTitle>
            <Button variant="outline" size="sm" className="rounded-xl px-3 text-xs font-bold h-7 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]">Manage</Button>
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
                {domains && domains.length > 0 ? (
                  domains.map((domain: any) => (
                    <DomainRow 
                      key={domain.id}
                      name={domain.name} 
                      status={domain.status} 
                      health={`${domain.health || 0}%`} 
                      error={domain.status === "Offline"} 
                    />
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-10 text-xs font-bold text-gray-500">
                      No domains found in your cluster.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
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
