
"use client";

import React, { useState, useEffect } from "react";
import { CreditCard, TrendingUp, Settings2, Package, Star, Loader2, Save, Globe, Link2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFirestore, useDoc, errorEmitter, FirestorePermissionError } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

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

export default function AdminSubscriptionManagementPage() {
  const db = useFirestore();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [localSettings, setLocalSettings] = useState<SubscriptionSettings | null>(null);

  const settingsRef = React.useMemo(() => (db ? doc(db, "settings", "subscription") : null), [db]);
  const { data: remoteSettings, loading: fetchLoading } = useDoc<SubscriptionSettings>(settingsRef);

  useEffect(() => {
    if (remoteSettings) {
      setLocalSettings(remoteSettings);
    } else if (!fetchLoading) {
      // Default settings with IDR
      setLocalSettings({
        currency: "IDR",
        taxRate: "0",
        plans: {
          Starter: { price: "0", shortlinkLimit: "10", domainLimit: "2" },
          Pro: { price: "290.000", shortlinkLimit: "50", domainLimit: "10" },
          Enterprise: { price: "990.000", shortlinkLimit: "Unlimited", domainLimit: "Unlimited" },
        },
      });
    }
  }, [remoteSettings, fetchLoading]);

  const handleSave = async () => {
    if (!db || !localSettings) return;
    setLoading(true);

    const docRef = doc(db, "settings", "subscription");
    setDoc(docRef, localSettings, { merge: true })
      .then(() => {
        toast({
          title: "Config Saved",
          description: "Global pricing and plan limits updated successfully.",
        });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: "write",
          requestResourceData: localSettings,
        });
        errorEmitter.emit("permission-error", permissionError);
      })
      .finally(() => setLoading(false));
  };

  const updatePlan = (plan: keyof SubscriptionSettings["plans"], field: keyof PlanConfig, value: string) => {
    if (!localSettings) return;
    setLocalSettings({
      ...localSettings,
      plans: {
        ...localSettings.plans,
        [plan]: {
          ...localSettings.plans[plan],
          [field]: value,
        },
      },
    });
  };

  if (fetchLoading || !localSettings) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-[#7C3AED]" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Global Subscription Config</h2>
          <p className="text-xs text-black font-bold">Kelola harga paket, limitasi fitur, dan kebijakan pendapatan platform.</p>
        </div>
        <Button 
          disabled={loading}
          onClick={handleSave}
          className="bg-[#8B5CF6] text-white border-2 border-black shadow-[4px_4px_0px_0px_#000000] font-bold"
        >
          {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : <Save className="mr-2" size={18} />}
          Save Global Pricing
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PlanConfigCard 
          plan="Starter" 
          price={localSettings.plans.Starter.price} 
          shortlinkLimit={localSettings.plans.Starter.shortlinkLimit} 
          domainLimit={localSettings.plans.Starter.domainLimit} 
          accent="bg-white" 
          onUpdate={(f, v) => updatePlan("Starter", f, v)}
        />
        <PlanConfigCard 
          plan="Pro" 
          price={localSettings.plans.Pro.price} 
          shortlinkLimit={localSettings.plans.Pro.shortlinkLimit} 
          domainLimit={localSettings.plans.Pro.domainLimit} 
          accent="bg-[#06B6D4]" 
          isPopular
          onUpdate={(f, v) => updatePlan("Pro", f, v)}
        />
        <PlanConfigCard 
          plan="Enterprise" 
          price={localSettings.plans.Enterprise.price} 
          shortlinkLimit={localSettings.plans.Enterprise.shortlinkLimit} 
          domainLimit={localSettings.plans.Enterprise.domainLimit} 
          accent="bg-[#10B981]" 
          onUpdate={(f, v) => updatePlan("Enterprise", f, v)}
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
              <Input 
                value={localSettings.currency} 
                onChange={(e) => setLocalSettings({...localSettings, currency: e.target.value})}
                className="border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold" 
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase">Tax Rate (%)</Label>
              <Input 
                value={localSettings.taxRate} 
                onChange={(e) => setLocalSettings({...localSettings, taxRate: e.target.value})}
                className="border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold" 
              />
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

function PlanConfigCard({ 
  plan, 
  price, 
  shortlinkLimit, 
  domainLimit,
  accent, 
  isPopular = false,
  onUpdate
}: { 
  plan: string, 
  price: string, 
  shortlinkLimit: string, 
  domainLimit: string,
  accent: string, 
  isPopular?: boolean,
  onUpdate: (field: keyof PlanConfig, value: string) => void
}) {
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
          <Label className="text-[10px] font-bold uppercase">Monthly Price</Label>
          <Input 
            value={price} 
            onChange={(e) => onUpdate("price", e.target.value)}
            className="h-9 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] font-bold" 
          />
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase flex items-center gap-1">
            <Link2 size={10} /> Shortlink Limit
          </Label>
          <Input 
            value={shortlinkLimit} 
            onChange={(e) => onUpdate("shortlinkLimit", e.target.value)}
            className="h-9 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] font-bold" 
          />
        </div>
        <div className="space-y-2">
          <Label className="text-[10px] font-bold uppercase flex items-center gap-1">
            <Globe size={10} /> Domain Limit
          </Label>
          <Input 
            value={domainLimit} 
            onChange={(e) => onUpdate("domainLimit", e.target.value)}
            className="h-9 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] font-bold" 
          />
        </div>
      </CardContent>
    </Card>
  );
}
