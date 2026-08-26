"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Menu, Bell, Plus, User, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger,
  SheetTitle,
  SheetDescription,
  SheetHeader
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarContent } from "@/components/dash-sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useAuth, useUser } from "@/firebase";
import { signOut } from "firebase/auth";
import { CreateShortlinkDialog } from "./create-shortlink-dialog";

export function DashHeader() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');
  const { user, profile } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push("/login");
    }
  };

  const userInitial = profile?.displayName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || "U";

  return (
    <header className="h-16 border-b-2 border-black flex items-center justify-between px-4 md:px-6 bg-white sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden rounded-xl h-9 w-9 border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
              <Menu size={18} />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 border-r-2 border-black">
            <SheetHeader className="sr-only">
              <SheetTitle>Navigation Menu</SheetTitle>
              <SheetDescription>Access Mistik dashboard modules and system tools.</SheetDescription>
            </SheetHeader>
            <SidebarContent />
          </SheetContent>
        </Sheet>
        
        <div className="lg:hidden flex items-center gap-2">
          <Image 
            src={logo?.imageUrl || "/img/icon.png"} 
            alt="Mistik Logo" 
            width={24} 
            height={24} 
            className="w-6 h-6 object-contain"
          />
          <span className="text-sm font-headline font-bold tracking-tight text-black">Mistik</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2 md:gap-3">
        <Button 
          onClick={() => setIsDialogOpen(true)}
          className="h-9 px-4 text-xs font-bold rounded-xl gap-1.5 bg-[#06B6D4] text-black border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:bg-[#22d3ee]"
        >
          <Plus size={14} strokeWidth={3} />
          <span className="hidden sm:inline">New Shortlink</span>
        </Button>
        
        <CreateShortlinkDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />

        <Button variant="outline" size="icon" className="rounded-xl w-9 h-9 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] hover:bg-[#F5F3FF]">
          <Bell size={16} />
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-9 h-9 rounded-xl bg-[#8B5CF6] flex items-center justify-center text-white text-xs font-bold border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#000000] transition-all outline-none">
              {userInitial}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
            <DropdownMenuLabel className="flex flex-col">
              <span className="text-xs font-bold truncate">{profile?.displayName || "User"}</span>
              <span className="text-[10px] text-gray-500 font-bold truncate">{user?.email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/settings")} className="gap-2 cursor-pointer font-bold">
              <User size={14} /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/settings")} className="gap-2 cursor-pointer font-bold">
              <Settings size={14} /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="gap-2 cursor-pointer text-destructive font-bold">
              <LogOut size={14} /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
