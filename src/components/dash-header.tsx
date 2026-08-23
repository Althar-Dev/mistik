
"use client";

import React from "react";
import Image from "next/image";
import { Menu, Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger,
  SheetTitle,
  SheetDescription,
  SheetHeader
} from "@/components/ui/sheet";
import { SidebarContent } from "@/components/dash-sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function DashHeader() {
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');

  return (
    <header className="h-14 md:h-16 border-b flex items-center justify-between px-4 md:px-6 bg-white/80 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden rounded-lg h-9 w-9">
              <Menu size={18} />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-60">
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
            width={20} 
            height={20} 
            className="w-5 h-5 object-contain"
          />
          <span className="text-sm font-headline font-bold tracking-tight">Mistik</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2 md:gap-3">
        <Button className="h-8 px-3 text-[10px] font-bold rounded-full gap-1.5 bg-black text-white hover:bg-black/90 shadow-sm transition-all active:scale-95">
          <Plus size={12} strokeWidth={3} />
          <span className="hidden sm:inline">New Shortlink</span>
        </Button>
        
        <Button variant="ghost" size="icon" className="rounded-full w-8 h-8 hover:bg-muted">
          <Bell size={16} />
        </Button>
        
        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-[10px] font-bold border-2 border-white shadow-sm">
          A
        </div>
      </div>
    </header>
  );
}
