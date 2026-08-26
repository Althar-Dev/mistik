
"use client";

import React, { useState, useMemo } from "react";
import { Check, ArrowRight, Loader2, Star } from "lucide-react";
import { useUser, useFirestore, useDoc, errorEmitter, FirestorePermissionError } from "@/firebase";
import { doc, updateDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { addMonths } from "date-fns";

interface PlanConfig {
  price: string;
  shortlinkLimit: string;
  domainLimit: string;
}

interface SubscriptionSettings {
  currency: string;
  taxRate: string;
  plans: {
    Starter: PlanConfig;
    Pro: PlanConfig;
    Enterprise: PlanConfig;
  };
}

export default function SubscriptionPage() {
  const { user, profile, loading: userLoading } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);

  const settingsRef = useMemo(() => (db ? doc(db, "settings", "subscription") : null), [db]);
  const { data: settings } = useDoc<SubscriptionSettings>(settingsRef);

  const handleUpgrade = async (planName: string) => {
    if (!db || !user) return;
    
    setProcessingPlan(planName);
    const userRef = doc(db, "users", user.uid);
    
    // Simulating 1 month expiry for paid plans
    const expiryDate = planName === "Starter" ? null : addMonths(new Date(), 1);
    
    const updateData = {
      plan: planName,
      planExpiresAt: expiryDate ? Timestamp.fromDate(expiryDate) : null,
      updatedAt: serverTimestamp()
    };

    updateDoc(userRef, updateData)
      .then(() => {
        toast({
          title: "Subscription Updated!",
          description: `You are now on the ${planName} plan. Access granted.`,
        });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: "update",
          requestResourceData: updateData
        });
        errorEmitter.emit("permission-error", permissionError);
      })
      .finally(() => setProcessingPlan(null));
  };

  if (userLoading || !settings) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-[#7C3AED]" size={32} />
      </div>
    );
  }

  const currentPlan = profile?.plan || "Starter";

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Billing & Plans</h2>
        <p className="text-xs text-black font-bold">Kelola langganan Anda dan tingkatkan kapasitas infrastruktur link Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <PricingCard 
          name="Starter" 
          price={`${settings.currency} ${settings.plans.Starter.price}`} 
          desc="Perfect for small projects"
          features={[
            `${settings.plans.Starter.shortlinkLimit} Shortlinks`, 
            `${settings.plans.Starter.domainLimit} Domain Rotation`, 
            "Basic Analytics"
          ]}
          color="white"
          isCurrent={currentPlan === "Starter"}
          onUpgrade={() => handleUpgrade("Starter")}
          loading={processingPlan === "Starter"}
        />
        <PricingCard 
          name="Pro" 
          price={`${settings.currency} ${settings.plans.Pro.price}`} 
          desc="Best for growing businesses"
          features={[
            `${settings.plans.Pro.shortlinkLimit} Shortlinks`, 
            `${settings.plans.Pro.domainLimit} Domain Rotation`, 
            "Advanced Analytics", 
            "Priority Support"
          ]}
          color="yellow"
          recommended
          isCurrent={currentPlan === "Pro"}
          onUpgrade={() => handleUpgrade("Pro")}
          loading={processingPlan === "Pro"}
        />
        <PricingCard 
          name="Enterprise" 
          price={`${settings.currency} ${settings.plans.Enterprise.price}`} 
          desc="For heavy traffic scale"
          features={[
            `${settings.plans.Enterprise.shortlinkLimit} Shortlinks`, 
            `${settings.plans.Enterprise.domainLimit} Domain Rotation`, 
            "Custom Nodes", 
            "24/7 Support"
          ]}
          color="mint"
          isCurrent={currentPlan === "Enterprise"}
          onUpgrade={() => handleUpgrade("Enterprise")}
          loading={processingPlan === "Enterprise"}
        />
      </div>

      {currentPlan !== "Starter" && profile?.planExpiresAt && (
        <Card className="border-2 border-black shadow-[4px_4px_0px_0px_#000000] p-6 bg-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#F5F3FF] border-2 border-black rounded-xl flex items-center justify-center text-[#7C3AED] shadow-[2px_2px_0px_0px_#000000]">
              <Star size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-gray-500">Next Billing Cycle</p>
              <p className="text-lg font-headline font-bold">
                {new Date(profile.planExpiresAt.seconds * 1000).toLocaleDateString("id-ID", { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </p>
            </div>
          </div>
          <Button variant="outline" className="border-2 border-black shadow-[2px_2px_0px_0px_#000000] font-bold">
            Manage Billing
          </Button>
        </Card>
      )}
    </div>
  );
}

function PricingCard({ 
  name, 
  price, 
  desc, 
  features, 
  color, 
  recommended = false, 
  isCurrent = false,
  onUpgrade,
  loading = false
}: { 
  name: string, 
  price: string, 
  desc: string, 
  features: string[], 
  color: 'white' | 'yellow' | 'mint',
  recommended?: boolean,
  isCurrent?: boolean,
  onUpgrade: () => void,
  loading?: boolean
}) {
  const bgClasses = {
    white: "bg-white",
    yellow: "bg-[#06B6D4]",
    mint: "bg-[#10B981]"
  }[color];

  const textColor = color === 'white' ? 'text-black' : 'text-white';

  return (
    <Card className={`${bgClasses} rounded-2xl border-2 border-black shadow-[6px_6px_0px_0px_#000000] flex flex-col relative ${recommended ? 'scale-105 z-10' : ''} transition-transform`}>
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
        <Button 
          onClick={onUpgrade}
          disabled={isCurrent || loading}
          className={`w-full font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] ${color === 'white' ? 'bg-[#7C3AED] text-white' : 'bg-white text-black'}`}
        >
          {loading ? (
            <Loader2 className="animate-spin" size={18} />
          ) : isCurrent ? (
            'Current Plan'
          ) : (
            <>Upgrade Plan <ArrowRight className="ml-2" size={16} /></>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
