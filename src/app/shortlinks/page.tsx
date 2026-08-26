
"use client";

import { useMemo } from "react";
import {
  Search,
  MoreVertical,
  ExternalLink,
  Copy,
  Trash2,
  Filter
} from "lucide-react";
import { useUser, useCollection, useFirestore, errorEmitter, FirestorePermissionError } from "@/firebase";
import { collection, query, where, orderBy, deleteDoc, doc } from "firebase/firestore";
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
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

export default function ShortlinksPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  const linksQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "shortlinks"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
  }, [db, user]);

  const { data: links, loading } = useCollection(linksQuery);

  const handleDelete = (linkId: string) => {
    if (!db) return;
    const docRef = doc(db, "shortlinks", linkId);
    deleteDoc(docRef)
      .then(() => {
        toast({ title: "Link Deleted", description: "Shortlink has been removed successfully." });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Link copied to clipboard." });
  };

  if (!user) return null;

  const totalClicks = links?.reduce((acc, curr: any) => acc + (curr.clicks || 0), 0) || 0;

  return (
    <div className="space-y-4 md:space-y-6">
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

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <QuickStat label="Total Links" value={links?.length.toString() || "0"} accentColor="yellow" />
        <QuickStat 
          label="Active Clicks" 
          value={totalClicks > 1000 ? `${(totalClicks / 1000).toFixed(1)}k` : totalClicks.toString()} 
          accentColor="mint" 
        />
        <QuickStat label="Broken Paths" value={links?.filter((l: any) => l.status === "Error").length.toString() || "0"} accentColor="coral" />
        <QuickStat label="Active Status" value="Online" accentColor="purple" />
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
              {loading ? (
                [1, 2, 3].map((i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={5} className="p-4"><Skeleton className="h-10 w-full" /></TableCell>
                  </TableRow>
                ))
              ) : links && links.length > 0 ? (
                links.map((link: any) => (
                  <LinkRow
                    key={link.id}
                    id={link.id}
                    alias={link.alias}
                    path={link.path}
                    target={link.target}
                    clicks={link.clicks?.toString() || "0"}
                    status={link.status || "Active"}
                    error={link.status === "Error"}
                    onDelete={() => handleDelete(link.id)}
                    onCopy={() => copyToClipboard(`${window.location.origin}${link.path}`)}
                  />
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-10 text-xs font-bold text-gray-500">
                    No shortlinks created yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function QuickStat({
  label,
  value,
  accentColor = "yellow"
}: {
  label: string,
  value: string,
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

function LinkRow({ id, alias, path, target, clicks, status, error = false, onDelete, onCopy }: {
  id: string,
  alias: string,
  path: string,
  target: string,
  clicks: string,
  status: string,
  error?: boolean,
  onDelete: () => void,
  onCopy: () => void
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
            <DropdownMenuItem onClick={onCopy} className="text-xs font-bold gap-2">
              <Copy size={13} /> Copy Link
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => window.open(target, '_blank')} className="text-xs font-bold gap-2">
              <ExternalLink size={13} /> Open Target
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onDelete} className="text-xs font-bold gap-2 text-destructive">
              <Trash2 size={13} /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
