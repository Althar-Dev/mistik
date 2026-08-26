
"use client";

import React from "react";
import { CreditCard, TrendingUp, Settings2, Package, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminSubscriptionManagementPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Global Subscription Config</h2>
          <p className="text-xs text-black font-bold">Kelola harga paket, limitasi fitur, dan kebijakan pendapatan platform.</p>
        </div>
        <Button className="bg-[#8B5CF6] text-white border-2 border-black shadow-[4px_4px_0px_0px_#000000] font-bold">
          Save Global Pricing
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PlanConfigCard 
          plan="Starter" 
          price="0" 
          limit="10" 
          accent="bg-white" 
        />
        <PlanConfigCard 
          plan="Pro" 
          price="29" 
          limit="50" 
          accent="bg-[#06B6D4]" 
          isPopular
        />
        <PlanConfigCard 
          plan="Enterprise" 
          price="99" 
          limit="Unlimited" 
          accent="bg-[#10B981]" 
        />
      </div>

      <Card className="border-2 border-black shadow-[5px_5px_0px_0px_#000000] rounded-2xl overflow-hidden mt-8">
        <CardHeader className="bg-[#F5F3FF] border-b-2 border-black">
          <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase">
            <Settings2 size={18} /> General Billing Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase">Currency Symbol</Label>
              <Input defaultValue="$" className="border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase">Tax Rate (%)</Label>
              <Input defaultValue="0" className="border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold" />
            </div>
          </div>
          <div className="bg-[#F5F3FF] border-2 border-black rounded-xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_0px_#000000]">
              <Star size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase">Billing Engine Status</p>
              <p className="text-lg font-headline font-bold text-[#10B981]">OPERATIONAL</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PlanConfigCard({ plan, price, limit, accent, isPopular = false }: { plan: string, price: string, limit: string, accent: string, isPopular?: boolean }) {
  return (
    <Card className={`border-2 border-black shadow-[5px_5px_0px_0px_#000000] rounded-2xl overflow-hidden ${accent}`}>
      <CardHeader className="border-b-2 border-black flex flex-row items-center justify-between py-4">
        <CardTitle className="text-xs font-bold uppercase flex items-center gap-2">
          <Package size={16} /> {plan}
        </CardTitle>
        {isPopular && <span className="text-[8px] font-bold bg-black text-white px-2 py-0.5 rounded-full uppercase">Popular</span>}
      </CardHeader>
      <CardContent className="p-5 space-y-4">
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase">Monthly Price ($)</Label>
          <Input defaultValue={price} className="h-9 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] font-bold" />
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase">Shortlink Limit</Label>
          <Input defaultValue={limit} className="h-9 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] font-bold" />
        </div>
      </CardContent>
    </Card>
  );
}
