
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Zap, 
  ArrowRight, 
  ShieldCheck, 
  RotateCw, 
  BarChart3, 
  ChevronRight,
  LayoutDashboard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black flex items-center justify-center rounded-xl soft-shadow">
                <Zap className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-headline font-bold tracking-tighter">STStudio</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-semibold text-muted-foreground hover:text-black transition-colors">Features</a>
              <Link href="/dashboard">
                <Button variant="ghost" className="font-bold text-sm">Sign In</Button>
              </Link>
              <Link href="/dashboard">
                <Button className="bg-black text-white hover:bg-black/90 px-6 rounded-full font-bold h-11 transition-all hover:scale-105 active:scale-95">
                  Get Started <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <Badge variant="secondary" className="px-4 py-1.5 rounded-full font-bold text-[11px] uppercase tracking-widest bg-black/5 text-black border-none">
            Intelligence & Technical Precision
          </Badge>
          <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tight leading-[1] text-black">
            Automated Logic <span className="text-muted-foreground/40">Rotator.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed">
            Ensure your shortlinks never expire. Smart failover, enterprise domain management, and high-precision analytics.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-6">
            <Link href="/dashboard">
              <Button className="w-full sm:w-auto bg-black text-white hover:bg-black/90 text-lg px-10 py-7 rounded-2xl soft-shadow font-bold transition-transform hover:-translate-y-1">
                Launch Workspace
              </Button>
            </Link>
            <Button variant="outline" className="w-full sm:w-auto text-lg px-10 py-7 rounded-2xl border-2 font-bold group">
              View API Docs <ChevronRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white/50 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard 
              icon={<RotateCw className="w-6 h-6" />}
              title="Smart Rotation"
              description="Seamlessly cycle through your domain pool to optimize availability and prevent dead ends."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Auto Failover"
              description="Real-time health monitoring instantly detects broken paths and reroutes traffic automatically."
            />
            <FeatureCard 
              icon={<BarChart3 className="w-6 h-6" />}
              title="Rich Analytics"
              description="Granular tracking of user behavior, performance metrics, and domain health in one view."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-black" />
            <span className="font-headline font-bold text-xl tracking-tighter text-black">STStudio</span>
          </div>
          <div className="flex gap-10 text-[11px] font-bold uppercase tracking-[0.2em]">
            <span>Uptime: 99.99%</span>
            <span>API v2.4</span>
            {mounted && <span>UTC: {new Date().toLocaleTimeString()}</span>}
          </div>
          <p className="text-xs font-medium">
            © {new Date().getFullYear()} STStudio Architect.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 bg-white rounded-[2rem] soft-shadow border border-black/5 space-y-6 group hover:scale-[1.02] transition-transform duration-300">
      <div className="w-14 h-14 bg-black text-white flex items-center justify-center rounded-2xl shadow-xl shadow-black/10 transition-transform group-hover:rotate-6">
        {icon}
      </div>
      <h3 className="text-2xl font-headline font-bold">{title}</h3>
      <p className="text-muted-foreground text-md leading-relaxed font-medium">{description}</p>
    </div>
  );
}
