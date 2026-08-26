
"use client";

import React, { useMemo, useState, useEffect } from "react";
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  Trash2, 
  ShieldCheck,
  User as UserIcon,
  Mail,
  Calendar as CalendarIcon,
  ShieldAlert,
  CreditCard,
  Loader2,
  Clock,
  ChevronRight
} from "lucide-react";
import { useCollection, useFirestore, errorEmitter, FirestorePermissionError } from "@/firebase";
import { collection, doc, deleteDoc, updateDoc, Timestamp } from "firebase/firestore";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { format, addMonths } from "date-fns";
import { cn } from "@/lib/utils";

export default function AdminUsersPage() {
  const db = useFirestore();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  
  // Dialog States
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false);
  const [isPlanDialogOpen, setIsPlanDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Plan Edit State
  const [newPlan, setNewPlan] = useState<string>("Starter");
  const [expiryDate, setExpiryDate] = useState<Date | undefined>(undefined);

  // Fix for freezing issue when closing dialogs
  useEffect(() => {
    if (!isRoleDialogOpen && !isPlanDialogOpen) {
      const timer = setTimeout(() => {
        document.body.style.pointerEvents = 'auto';
        document.body.style.overflow = 'auto';
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isRoleDialogOpen, isPlanDialogOpen]);

  useEffect(() => {
    if (selectedUser) {
      setNewPlan(selectedUser.plan || "Starter");
      if (selectedUser.planExpiresAt) {
        const date = selectedUser.planExpiresAt.seconds 
          ? new Date(selectedUser.planExpiresAt.seconds * 1000)
          : new Date(selectedUser.planExpiresAt);
        setExpiryDate(date);
      } else {
        setExpiryDate(undefined);
      }
    }
  }, [selectedUser]);

  const usersQuery = useMemo(() => (db ? collection(db, "users") : null), [db]);
  const { data: allUsers, loading: usersLoading } = useCollection(usersQuery);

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

  const handleUpdateRole = async (isAdmin: boolean) => {
    if (!db || !selectedUser) return;
    setLoading(true);
    const userRef = doc(db, "users", selectedUser.id);
    
    updateDoc(userRef, { admin: isAdmin })
      .then(() => {
        toast({
          title: "Role Diperbarui",
          description: `User ${selectedUser.displayName} sekarang adalah ${isAdmin ? 'Admin' : 'Member'}.`,
        });
        setIsRoleDialogOpen(false);
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: 'update',
          requestResourceData: { admin: isAdmin }
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => setLoading(false));
  };

  const handleSavePlan = async () => {
    if (!db || !selectedUser) return;
    setLoading(true);
    const userRef = doc(db, "users", selectedUser.id);
    
    const updateData = {
      plan: newPlan,
      planExpiresAt: expiryDate ? Timestamp.fromDate(expiryDate) : null
    };

    updateDoc(userRef, updateData)
      .then(() => {
        toast({
          title: "Plan Diperbarui",
          description: `Paket berlangganan ${selectedUser.displayName} berhasil diperbarui.`,
        });
        setIsPlanDialogOpen(false);
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: 'update',
          requestResourceData: updateData
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => setLoading(false));
  };

  const quickAddExpiry = (months: number) => {
    setExpiryDate(addMonths(new Date(), months));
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
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Paket & Masa Aktif</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Status Akses</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider">Bergabung Pada</TableHead>
                <TableHead className="text-[10px] font-bold text-black py-4 uppercase tracking-wider text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usersLoading ? (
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
                      <div className="flex flex-col gap-1">
                        <Badge 
                          variant={
                            user.plan === "Enterprise" ? "pink" : 
                            user.plan === "Pro" ? "secondary" : "outline"
                          } 
                          className="text-[9px] h-5 px-2 w-fit"
                        >
                          {user.plan || "Starter"}
                        </Badge>
                        {user.planExpiresAt && (
                          <span className="text-[9px] font-bold text-gray-500 flex items-center gap-1">
                            <Clock size={10} /> {format(user.planExpiresAt.seconds ? new Date(user.planExpiresAt.seconds * 1000) : new Date(user.planExpiresAt), "dd MMM yyyy")}
                          </span>
                        )}
                      </div>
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
                        <CalendarIcon size={12} />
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
                          <DropdownMenuItem 
                            className="text-[10px] font-bold gap-2 cursor-pointer"
                            onClick={() => {
                              setSelectedUser(user);
                              setIsRoleDialogOpen(true);
                            }}
                          >
                            <ShieldAlert size={12} /> Ubah Role
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-[10px] font-bold gap-2 cursor-pointer"
                            onClick={() => {
                              setSelectedUser(user);
                              setIsPlanDialogOpen(true);
                            }}
                          >
                            <CreditCard size={12} /> Edit Plan & Time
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

      {/* Role Dialog */}
      <Dialog open={isRoleDialogOpen} onOpenChange={setIsRoleDialogOpen}>
        <DialogContent className="border-2 border-black shadow-[8px_8px_0px_0px_#000000] rounded-2xl bg-white">
          <DialogHeader>
            <DialogTitle className="text-lg font-headline font-bold">Ubah Role Pengguna</DialogTitle>
            <DialogDescription className="text-xs font-bold text-gray-500">
              Pilih tingkat akses untuk {selectedUser?.displayName}.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-wider">Akses Level</Label>
              <Select 
                defaultValue={selectedUser?.admin ? "admin" : "member"}
                onValueChange={(val) => handleUpdateRole(val === "admin")}
              >
                <SelectTrigger className="border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold">
                  <SelectValue placeholder="Pilih Role" />
                </SelectTrigger>
                <SelectContent className="border-2 border-black">
                  <SelectItem value="member" className="font-bold">Member</SelectItem>
                  <SelectItem value="admin" className="font-bold">Administrator</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsRoleDialogOpen(false)}
              className="border-2 border-black shadow-[2px_2px_0px_0px_#000000] font-bold"
            >
              Batal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Plan Dialog */}
      <Dialog open={isPlanDialogOpen} onOpenChange={setIsPlanDialogOpen}>
        <DialogContent className="border-2 border-black shadow-[8px_8px_0px_0px_#000000] rounded-2xl bg-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-headline font-bold">Manajemen Plan & Durasi</DialogTitle>
            <DialogDescription className="text-xs font-bold text-gray-500">
              Perbarui paket dan masa berlaku untuk {selectedUser?.displayName}.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <CreditCard size={12} className="text-[#7C3AED]" /> Pilih Paket
              </Label>
              <Select 
                value={newPlan}
                onValueChange={setNewPlan}
              >
                <SelectTrigger className="border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold">
                  <SelectValue placeholder="Pilih Plan" />
                </SelectTrigger>
                <SelectContent className="border-2 border-black">
                  <SelectItem value="Starter" className="font-bold">Starter (Free)</SelectItem>
                  <SelectItem value="Pro" className="font-bold">Pro (IDR 290k/mo)</SelectItem>
                  <SelectItem value="Enterprise" className="font-bold">Enterprise (IDR 990k/mo)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Clock size={12} className="text-[#06B6D4]" /> Masa Berlaku (Expiry)
              </Label>
              <div className="flex flex-col gap-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-bold border-2 border-black shadow-[3px_3px_0px_0px_#000000]",
                        !expiryDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {expiryDate ? format(expiryDate, "PPP") : <span>Set Tanggal Berakhir</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 border-2 border-black shadow-[8px_8px_0px_0px_#000000]" align="start">
                    <Calendar
                      mode="single"
                      selected={expiryDate}
                      onSelect={setExpiryDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>

                <div className="grid grid-cols-3 gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-[9px] font-bold h-7 border-2 border-black"
                    onClick={() => quickAddExpiry(1)}
                  >
                    +1 Bulan
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-[9px] font-bold h-7 border-2 border-black"
                    onClick={() => quickAddExpiry(6)}
                  >
                    +6 Bulan
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-[9px] font-bold h-7 border-2 border-black"
                    onClick={() => setExpiryDate(undefined)}
                  >
                    Tanpa Limit
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button 
              variant="outline" 
              onClick={() => setIsPlanDialogOpen(false)}
              className="border-2 border-black shadow-[2px_2px_0px_0px_#000000] font-bold"
            >
              Batal
            </Button>
            <Button 
              disabled={loading}
              onClick={handleSavePlan}
              className="bg-[#10B981] text-white border-2 border-black shadow-[4px_4px_0px_0px_#000000] font-bold"
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={16} /> : "Simpan Perubahan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
