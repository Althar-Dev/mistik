"use client";

import { useState } from "react";
import {
  Globe,
  Search,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  XCircle,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function CheckDomainPage() {
  const [domain, setDomain] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<{ status: 'available' | 'taken' | null }>({ status: null });

  const handleCheck = () => {
    if (!domain) return;
    setIsChecking(true);
    // Simulation
    setTimeout(() => {
      setResult({ status: Math.random() > 0.5 ? 'available' : 'taken' });
      setIsChecking(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-headline font-bold text-black tracking-tight">Domain Health Check</h2>
        <p className="text-xs text-black font-bold">Validate domain availability and security status for your rotations.</p>
      </div>

      <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <Input 
              placeholder="example.com" 
              className="pl-10 h-12"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
            />
          </div>
          <Button 
            onClick={handleCheck} 
            disabled={isChecking}
            className="h-12 px-8 bg-[#7C3AED] text-white"
          >
            {isChecking ? <Loader2 className="animate-spin mr-2" size={18} /> : <Search className="mr-2" size={18} />}
            Check Now
          </Button>
        </div>

        {result.status && (
          <div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className={`p-6 rounded-2xl border-2 border-black flex items-center justify-between shadow-[4px_4px_0px_0px_#000000] ${result.status === 'available' ? 'bg-[#10B981] text-white' : 'bg-[#7C3AED] text-white'}`}>
              <div className="flex items-center gap-4">
                {result.status === 'available' ? <CheckCircle2 size={32} /> : <XCircle size={32} />}
                <div>
                  <h4 className="text-xl font-bold font-headline">{domain} is {result.status}</h4>
                  <p className="text-xs font-bold opacity-90">Last checked just now</p>
                </div>
              </div>
              {result.status === 'available' && (
                <Button variant="outline" className="bg-white text-black font-bold border-2 border-black">
                  Add to Cluster <ArrowRight className="ml-2" size={16} />
                </Button>
              )}
            </div>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#06B6D4] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_0px_#000000]">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h5 className="font-bold text-sm">Safe Browsing</h5>
            <p className="text-xs text-gray-600 font-bold">Checks against major blacklists and security databases.</p>
          </div>
        </Card>
        <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#8B5CF6] border-2 border-black flex items-center justify-center text-white shadow-[3px_3px_0px_0px_#000000]">
            <Globe size={24} />
          </div>
          <div>
            <h5 className="font-bold text-sm">DNS Resolution</h5>
            <p className="text-xs text-gray-600 font-bold">Verifies propagation across global DNS nodes.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
