
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Zap, 
  ArrowRight, 
  ShieldCheck, 
  RotateCw, 
  BarChart3, 
  Globe, 
  Code2, 
  ChevronRight,
  Link2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black flex items-center justify-center rounded">
                <Zap className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-headline font-bold tracking-tighter">STStudio</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium hover:text-black/60 transition-colors">Features</a>
              <a href="#architecture" className="text-sm font-medium hover:text-black/60 transition-colors">Architecture</a>
              <Link href="/dashboard">
                <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white transition-all">
                  Sign In
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button className="bg-black text-white hover:bg-black/90 px-6">
                  Get Started <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <Badge variant="outline" className="border-black text-black px-4 py-1 font-headline uppercase tracking-widest text-[10px]">
            Intelligence & Technical Precision
          </Badge>
          <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight leading-[1.1]">
            Automated <span className="underline decoration-4">Shortlink Rotator</span> for Enterprise Scale.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
            MISTIK logic ensures your shortlinks never die. Automatic failover, domain rotation, and deep analytics in one high-precision dashboard.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/dashboard">
              <Button className="w-full sm:w-auto bg-black text-white hover:bg-black/90 text-lg px-8 py-6 rounded-md">
                Deploy Rotator Node
              </Button>
            </Link>
            <Button variant="ghost" className="w-full sm:w-auto text-lg px-8 py-6 group">
              View Documentation <ChevronRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-white border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureItem 
              icon={<RotateCw className="w-6 h-6" />}
              title="Smart Rotation"
              description="Automatically cycle through available destination domains to optimize traffic and prevent blocking."
            />
            <FeatureItem 
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Failover Logic"
              description="Real-time health monitoring detects dead domains instantly and switches to fallbacks."
            />
            <FeatureItem 
              icon={<BarChart3 className="w-6 h-6" />}
              title="Deep Analytics"
              description="Track clicks, user location, devices, and domain performance with granular precision."
            />
          </div>
        </div>
      </section>

      {/* Code / Architecture Section */}
      <section id="architecture" className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-headline font-bold">Built for Developers</h2>
            <p className="text-muted-foreground leading-relaxed">
              Integrate the STStudio API into your existing platform. Our headless architecture allows you to create links, manage pools, and fetch stats via REST.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-black rounded-full p-1"><Zap className="w-3 h-3 text-white" /></div>
                <span className="font-medium">Latency-optimized redirection nodes</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-black rounded-full p-1"><Zap className="w-3 h-3 text-white" /></div>
                <span className="font-medium">Custom domain pooling with bulk management</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-black rounded-full p-1"><Zap className="w-3 h-3 text-white" /></div>
                <span className="font-medium">Automated SSL provisioning for all nodes</span>
              </li>
            </ul>
          </div>
          <div className="bg-black rounded-lg shadow-2xl p-6 font-code text-[13px] text-white/90 leading-relaxed overflow-x-auto">
            <div className="flex gap-2 mb-4 border-b border-white/10 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <pre className="text-blue-400">POST /api/v1/rotator/create</pre>
            <pre className="text-white">{`{
  "linkId": "promo-2024",
  "pool": ["link-x.studio", "proxy-node.net"],
  "fallback": "secure-path.org",
  "rotation": "random-weighted"
}`}</pre>
            <pre className="mt-4 text-green-400">{`// Response 200 OK
{
  "status": "active",
  "nodes": 2,
  "health": "99.99%",
  "endpoint": "https://st.studio/promo-2024"
}`}</pre>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            <span className="font-headline font-bold text-lg tracking-tighter">STStudio</span>
          </div>
          <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            <span>Uptime: 99.99%</span>
            <span>API v2.4</span>
            {mounted && <span>UTC: {new Date().toLocaleTimeString()}</span>}
          </div>
          <p className="text-xs text-muted-foreground font-medium">
            © {new Date().getFullYear()} STStudio Architect. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="space-y-4">
      <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-lg shadow-lg">
        {icon}
      </div>
      <h3 className="text-xl font-headline font-bold">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}
