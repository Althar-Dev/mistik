"use client";

import { useState } from "react";
import {
  Globe,
  Search,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ClipboardList
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CheckResult {
  domain: string;
  status: 'safe' | 'blocked' | 'invalid';
}

export default function CheckDomainPage() {
  const [input, setInput] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState<CheckResult[]>([]);

  const handleCheck = async () => {
    if (!input.trim()) return;
    
    setIsChecking(true);
    setResults([]);

    try {
      // 1. Fetch blocklist
      const res = await fetch('/data/data.txt');
      let blockedDomains: string[] = [];
      if (res.ok) {
        const text = await res.text();
        blockedDomains = text.split('\n')
          .map(d => d.trim().toLowerCase())
          .filter(Boolean);
      }

      // 2. Process input
      const domainsToCheck = input.split(/[\n, ]+/)
        .map(d => d.trim().toLowerCase())
        .filter(Boolean);

      const newResults: CheckResult[] = domainsToCheck.map(domain => {
        // Basic domain validation regex
        const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/;
        
        if (!domainRegex.test(domain)) {
          return { domain, status: 'invalid' };
        }

        if (blockedDomains.includes(domain)) {
          return { domain, status: 'blocked' };
        }

        return { domain, status: 'safe' };
      });

      setResults(newResults);
    } catch (error) {
      console.error("Failed to check domains:", error);
    } finally {
      setIsChecking(false);
    }
  };

  const clearResults = () => {
    setResults([]);
    setInput("");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-headline font-bold text-black tracking-tight">Domain Health Check</h2>
        <p className="text-xs text-black font-bold">Validate single or batch domain availability and security status for your rotations.</p>
      </div>

      <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
        <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
          <CardTitle className="text-xs font-bold text-black uppercase tracking-wider flex items-center gap-2">
            <ClipboardList size={16} /> Domain Input
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-gray-500 uppercase">Enter domains (one per line or separated by commas)</p>
            <Textarea 
              placeholder="example.com&#10;another-site.net" 
              className="min-h-[120px] bg-white border-2 border-black shadow-[3px_3px_0px_0px_#000000] focus:shadow-[5px_5px_0px_0px_#000000] font-mono text-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={handleCheck} 
              disabled={isChecking || !input.trim()}
              className="flex-1 h-12 bg-[#7C3AED] text-white font-bold"
            >
              {isChecking ? <Loader2 className="animate-spin mr-2" size={18} /> : <Search className="mr-2" size={18} />}
              {isChecking ? "Checking..." : "Verify Domains"}
            </Button>
            {results.length > 0 && (
              <Button 
                variant="outline"
                onClick={clearResults}
                className="h-12 px-6 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000]"
              >
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <div className="space-y-4 animate-in slide-in-from-top-4 duration-500">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider">Results ({results.length})</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="text-[10px] font-bold">Safe: {results.filter(r => r.status === 'safe').length}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" />
                <span className="text-[10px] font-bold">Blocked: {results.filter(r => r.status === 'blocked').length}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((result, idx) => (
              <Card 
                key={idx} 
                className={`border-2 border-black shadow-[3px_3px_0px_0px_#000000] overflow-hidden ${
                  result.status === 'safe' ? 'bg-[#10B981]/10' : 
                  result.status === 'blocked' ? 'bg-[#7C3AED]/10' : 'bg-gray-100'
                }`}
              >
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3 overflow-hidden">
                    {result.status === 'safe' ? <CheckCircle2 className="text-[#10B981] shrink-0" size={18} /> : 
                     result.status === 'blocked' ? <XCircle className="text-[#7C3AED] shrink-0" size={18} /> :
                     <AlertCircle className="text-gray-400 shrink-0" size={18} />}
                    <span className="text-xs font-bold truncate text-black">{result.domain}</span>
                  </div>
                  <Badge 
                    variant={result.status === 'safe' ? 'mint' : result.status === 'blocked' ? 'destructive' : 'outline'}
                    className="text-[9px] px-2 py-0 h-5"
                  >
                    {result.status.toUpperCase()}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#06B6D4] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_0px_#000000]">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h5 className="font-bold text-sm">Real-time Validation</h5>
            <p className="text-xs text-gray-600 font-bold">Checks against the central Mistik rotation blocklist.</p>
          </div>
        </Card>
        <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#8B5CF6] border-2 border-black flex items-center justify-center text-white shadow-[3px_3px_0px_0px_#000000]">
            <Globe size={24} />
          </div>
          <div>
            <h5 className="font-bold text-sm">Batch Processing</h5>
            <p className="text-xs text-gray-600 font-bold">Verify multiple domains at once for faster cluster auditing.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
