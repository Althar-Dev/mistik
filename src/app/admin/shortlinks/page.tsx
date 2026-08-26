"use client";

import React, { useMemo, useState } from "react";
import { 
  Link2, 
  Search, 
  Filter, 
  MoreVertical, 
  Trash2, 
  ExternalLink,
  User as UserIcon,
  MousePointer2
} from "lucide-react";
import { useCollection, useFirestore } from "@/firebase";
import { collection, doc, deleteDoc } from "firebase/firestore";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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

export default function AdminShortlinksPage() {
  const db = useFirestore();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const linksQuery = useMemo(() => (db ? collection(db, "shortlinks") : null), [db]);
  const { data: allLinks, loading } = useCollection(linksQuery);

  const filteredLinks = useMemo(() => {
    if (!allLinks) return [];
    return allLinks.filter((link: any) => 
      link.alias?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      link.path?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      link.userId?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allLinks, searchTerm]);

  const handleDelete = async (id: string) => {
    if (!db) return;
    try {
      await deleteDoc(doc(db, "shortlinks", id));
      toast({
        title: "Link Dihapus",
        description: "Shortlink telah berhasil dihapus dari sistem.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal Menghapus",
        description: "Terjadi kesalahan saat menghapus data.",
      });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Manajemen Shortlink Global</h2>
          <p className="text-xs text-gray-500 font-bold uppercase tracking-tighter">Monitoring seluruh aset link yang aktif di platform</p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/50" size={14} />
            <Input 
              placeholder="Cari alias, path, atau UID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-10 text-xs font-bold border-2 border-black shadow-[3px_3px_0px_0px_#000000]"
            />
          </div>
          <Button variant="outline" size="icon" className="h-10 w-10 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000]">
            <Filter size={16} />
          </Button>
        </div>
      </div>

      <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b-2 border-black bg-[#F5F3FF]">
                <TableHead className="text-[10px] font-bold text-black py-4 pl-6 uppercase tracking-wider">Asset Info</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Target Destination</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Owner ID</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Metrics</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={5} className="p-6">
                      <Skeleton className="h-12 w-full rounded-xl" />
                    </TableCell>
                  </TableRow>
                ))
              ) : filteredLinks.length > 0 ? (
                filteredLinks.map((link: any) => (
                  <TableRow key={link.id} className="hover:bg-[#F5F3FF] border-b border-black last:border-none">
                    <TableCell className="py-4 pl-6">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-black">{link.alias || "No Alias"}</span>
                        <code className="text-[10px] font-bold text-[#7C3AED] bg-[#7C3AED]/5 px-1 rounded inline-block w-fit mt-1">
                          {link.path}
                        </code>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex flex-col max-w-[200px]">
                        <span className="text-[10px] font-bold text-gray-600 truncate">
                          {link.targets?.[0] || link.target || "N/A"}
                        </span>
                        {link.targets && link.targets.length > 1 && (
                          <span className="text-[9px] font-bold text-[#10B981] mt-0.5">
                            +{link.targets.length - 1} target lainnya (Rotasi)
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-1.5">
                        <UserIcon size={12} className="text-gray-400" />
                        <span className="text-[10px] font-mono font-bold text-gray-500 truncate max-w-[100px]">
                          {link.userId}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <MousePointer2 size={12} className="text-black" />
                          <span className="text-xs font-bold">{link.clicks || 0}</span>
                        </div>
                        <Badge variant={link.status === "Active" ? "mint" : "destructive"} className="text-[9px] h-5 px-2">
                          {link.status || "Active"}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="py-4 pr-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]">
                            <MoreVertical size={14} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                          <DropdownMenuItem className="text-[10px] font-bold gap-2 cursor-pointer" onClick={() => window.open(link.targets?.[0] || link.target, '_blank')}>
                            <ExternalLink size={12} /> Buka Target
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-[10px] font-bold gap-2 text-destructive cursor-pointer" onClick={() => handleDelete(link.id)}>
                            <Trash2 size={12} /> Hapus Permanen
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-20 text-xs font-bold text-gray-400 uppercase italic">
                    Tidak ada shortlink ditemukan dalam basis data.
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
