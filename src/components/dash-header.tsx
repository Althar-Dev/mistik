"use client";

import React from "react";
import { Menu, Zap, Bell } from "lucide-react";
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

export function DashHeader() {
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
          <Zap size={16} className="text-black" />
          <span className="text-sm font-headline font-bold tracking-tight">Mistik</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full w-8 h-8">
          <Bell size={16} />
        </Button>
        <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-white text-[9px] font-bold">
          A
        </div>
      </div>
    </header>
  );
}
