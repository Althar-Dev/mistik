
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  Check,
  Zap,
  Loader2,
  Package,
  ArrowRight
} from "lucide-react";
import { useUser } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { SidebarContent } from "@/components/dash-sidebar";
import { DashHeader } from "@/components/dash-header";
import { Badge } from "@/components/ui/badge";

export default function SubscriptionPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F3FF]">
        <Loader2 className="animate-spin text-[#7C3AED]" size={40} />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
      <aside className="hidden lg:flex w-64 flex-col border-r-2 border-black bg-[#F5F3FF] z-20">
        <SidebarContent />
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <DashHeader />

        <div className="flex-1 p-4 md:p-6 space-y-6 overflow-auto bg-[#F5F3FF]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-headline font-bold text-black tracking-tight">Subscription Plan</h2>
              <p className="text-xs text-black font-bold">Choose the best plan to scale your infrastructure.</p>
            </div>
            <Badge className="bg-[#10B981] text-white px-4 py-1 border-2 border-black shadow-[3px_3px_0px_0px_#000000]">
              Current: Pro Plan
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PricingCard 
              name="Starter" 
              price="$0" 
              desc="Perfect for small projects"
              features={["10 Shortlinks", "2 Domains", "Basic Analytics"]}
              color="white"
            />
            <PricingCard 
              name="Pro" 
              price="$29" 
              desc="Best for growing businesses"
              features={["Unlimited Shortlinks", "10 Domains", "Advanced Analytics", "Priority Support"]}
              color="yellow"
              recommended
            />
            <PricingCard 
              name="Enterprise" 
              price="$99" 
              desc="For heavy traffic scale"
              features={["White Label API", "Unlimited Domains", "Custom Nodes", "24/7 Dedicated Support"]}
              color="mint"
            />
          </div>

          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden mt-8">
            <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
              <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-between p-4 bg-[#F5F3FF] rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white border-2 border-black rounded-lg">
                    <CreditCard size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Visa ending in 4242</p>
                    <p className="text-[10px] text-gray-500 font-bold">Expires 12/26</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="text-xs font-bold border-2 border-black">Update</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function PricingCard({ name, price, desc, features, color, recommended = false }: { 
  name: string, 
  price: string, 
  desc: string, 
  features: string[], 
  color: 'white' | 'yellow' | 'mint',
  recommended?: boolean
}) {
  const bgClasses = {
    white: "bg-white",
    yellow: "bg-[#06B6D4]",
    mint: "bg-[#10B981]"
  }[color];

  const textColor = color === 'white' ? 'text-black' : 'text-white';

  return (
    <Card className={`${bgClasses} rounded-2xl border-2 border-black shadow-[6px_6px_0px_0px_#000000] flex flex-col relative ${recommended ? 'scale-105 z-10' : ''}`}>
      {recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#7C3AED] text-white text-[10px] font-bold px-3 py-1 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_#000000] uppercase tracking-wider">
          Recommended
        </div>
      )}
      <CardHeader className="space-y-1 p-6">
        <CardTitle className={`text-2xl font-headline font-bold ${textColor}`}>{name}</CardTitle>
        <div className="flex items-baseline gap-1">
          <span className={`text-4xl font-headline font-bold ${textColor}`}>{price}</span>
          <span className={`text-xs font-bold ${textColor} opacity-80`}>/month</span>
        </div>
        <p className={`text-xs font-bold ${textColor} opacity-90`}>{desc}</p>
      </CardHeader>
      <CardContent className="flex-1 p-6 space-y-4">
        <div className={`h-[1px] ${color === 'white' ? 'bg-black' : 'bg-white'} opacity-20 w-full`} />
        <ul className="space-y-3">
          {features.map((f, i) => (
            <li key={i} className={`flex items-center gap-2 text-xs font-bold ${textColor}`}>
              <Check size={14} className={color === 'white' ? 'text-[#10B981]' : 'text-white'} strokeWidth={3} />
              {f}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="p-6">
        <Button className={`w-full font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] ${color === 'white' ? 'bg-[#7C3AED] text-white' : 'bg-white text-black'}`}>
          {recommended ? 'Current Plan' : 'Upgrade Plan'} <ArrowRight className="ml-2" size={16} />
        </Button>
      </CardFooter>
    </Card>
  );
}
