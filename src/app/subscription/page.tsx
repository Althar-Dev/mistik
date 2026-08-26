
"use client";

import {
  Check,
  ArrowRight
} from "lucide-react";
import { useUser } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

export default function SubscriptionPage() {
  const { user } = useUser();

  if (!user) return null;

  return (
    <div className="space-y-6">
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
