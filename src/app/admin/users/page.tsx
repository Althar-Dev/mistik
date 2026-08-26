"use client";

import React, { useMemo, useState } from "react";
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  Trash2, 
  ShieldCheck,
  User as UserIcon,
  Mail,
  Calendar,
  ShieldAlert,
  CreditCard
} from "lucide-react";
import { useCollection, useFirestore } from "@/firebase";
import { collection, doc, deleteDoc } from "firebase/firestore";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { format } from "date-fns";

export default function AdminUsersPage() {
  const db = useFirestore();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const usersQuery = useMemo(() => (db ? collection(db, "users") : null), [db]);
  const { data: allUsers, loading } = useCollection(usersQuery);

  const filteredUsers = useMemo(() => {
    if (!allUsers) return [];
    return allUsers.filter((user: any) => 
      user.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.uid?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allUsers, searchTerm]);

  const handleDelete = async (id: string) => {
    if (!db) return;
    try {
      await deleteDoc(doc(db, "users", id));
      toast({
        title: "User Dihapus",
        description: "Pengguna telah berhasil dihapus dari sistem.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal Menghapus",
        description: "Terjadi kesalahan saat menghapus pengguna.",
      });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-4">
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/50" size={14} />
            <Input 
              placeholder="Cari nama, email, atau UID..." 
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
                <TableHead className="text-[10px] font-bold text-black py-4 pl-6 uppercase tracking-wider">Identitas Pengguna</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Paket Langganan</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Status Akses</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Bergabung Pada</TableHead>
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
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user: any) => (
                  <TableRow key={user.id} className="hover:bg-[#F5F3FF] border-b border-black last:border-none">
                    <TableCell className="py-4 pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9 border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
                          <AvatarImage src={user.photoURL} />
                          <AvatarFallback className="bg-[#7C3AED] text-white font-bold text-xs uppercase">
                            {user.displayName?.charAt(0) || user.email?.charAt(0) || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-black">{user.displayName || "Anonymous"}</span>
                          <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1">
                            <Mail size={10} /> {user.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <Badge 
                        variant={
                          user.plan === "Enterprise" ? "pink" : 
                          user.plan === "Pro" ? "secondary" : "outline"
                        } 
                        className="text-[9px] h-5 px-2"
                      >
                        {user.plan || "Starter"}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4">
                      {user.admin ? (
                        <Badge variant="destructive" className="text-[9px] h-5 px-2 gap-1">
                          <ShieldCheck size={10} /> Administrator
                        </Badge>
                      ) : (
                        <Badge variant="mint" className="text-[9px] h-5 px-2 gap-1">
                          <UserIcon size={10} /> Member
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-1.5 text-gray-500 font-bold">
                        <Calendar size={12} />
                        <span className="text-[10px]">
                          {user.createdAt?.seconds 
                            ? format(new Date(user.createdAt.seconds * 1000), "dd MMM yyyy") 
                            : user.createdAt 
                              ? format(new Date(user.createdAt), "dd MMM yyyy")
                              : "N/A"
                          }
                        </span>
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
                          <DropdownMenuItem className="text-[10px] font-bold gap-2 cursor-pointer">
                            <ShieldAlert size={12} /> Ubah Role
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-[10px] font-bold gap-2 cursor-pointer">
                            <CreditCard size={12} /> Edit Plan
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-[10px] font-bold gap-2 text-destructive cursor-pointer" onClick={() => handleDelete(user.id)}>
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
                    Tidak ada pengguna ditemukan dalam basis data.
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