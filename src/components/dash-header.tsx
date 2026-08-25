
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
        <Button className="h-9 px-4 text-xs font-bold rounded-xl gap-1.5 bg-[#06B6D4] text-black border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:bg-[#22d3ee]">
          <Plus size={14} strokeWidth={3} />
          <span className="hidden sm:inline">New Shortlink</span>
        </Button>
        
        <Button variant="outline" size="icon" className="rounded-xl w-9 h-9 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] hover:bg-[#F5F3FF]">
          <Bell size={16} />
        </Button>
        
        <div className="w-9 h-9 rounded-xl bg-[#8B5CF6] flex items-center justify-center text-white text-xs font-bold border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
          A
        </div>
      </div>
    </header>
  );
}
