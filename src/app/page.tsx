
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  ShieldCheck, 
  RotateCw, 
  BarChart3, 
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-3">
              <Image 
                src={logo?.imageUrl || "/img/icon.png"} 
                alt="Mistik Logo" 
                width={36} 
                height={36} 
                className="w-8 h-8 md:w-9 md:h-9 object-contain"
                data-ai-hint="brand logo"
              />
              <span className="text-xl md:text-2xl font-headline font-bold tracking-tighter">Mistik</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-semibold text-muted-foreground hover:text-black transition-colors">Features</a>
              <Link href="/dashboard">
                <Button variant="ghost" className="font-bold text-sm">Sign in</Button>
              </Link>
              <Link href="/dashboard">
                <Button className="bg-black text-white hover:bg-black/90 px-5 rounded-full font-bold h-10 transition-all active:scale-95">
                  Get started
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-black/5 p-4 space-y-4 animate-in fade-in slide-in-from-top-4">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold py-2">Features</a>
            <div className="flex flex-col gap-2 pt-2">
              <Link href="/dashboard">
                <Button variant="outline" className="w-full font-bold">Sign in</Button>
              </Link>
              <Link href="/dashboard">
                <Button className="w-full bg-black text-white font-bold">Get started</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
          <Badge variant="secondary" className="px-3 py-1 rounded-full font-bold text-[10px] bg-black/5 text-black border-none">
            Intelligence & technical precision
          </Badge>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline font-bold tracking-tight leading-[1.1] text-black">
            Automated Logic <br className="hidden sm:block" /> <span className="text-muted-foreground/40">Rotator.</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed px-4">
            Ensure your shortlinks never expire. Smart failover, enterprise domain management, and high-precision analytics by Mistik.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto bg-black text-white hover:bg-black/90 text-md px-8 py-6 rounded-xl shadow-lg shadow-black/5 font-bold transition-transform hover:-translate-y-0.5 active:scale-95">
                Launch workspace
              </Button>
            </Link>
            <Button variant="outline" className="w-full sm:w-auto text-md px-8 py-6 rounded-xl border-2 font-bold group">
              View API docs <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-white/50 border-y border-black/5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <FeatureCard 
              icon={<RotateCw className="w-5 h-5" />}
              title="Smart rotation"
              description="Seamlessly cycle through your domain pool to optimize availability and prevent dead ends."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-5 h-5" />}
              title="Auto failover"
              description="Real-time health monitoring instantly detects broken paths and reroutes traffic automatically."
            />
            <FeatureCard 
              icon={<BarChart3 className="w-5 h-5" />}
              title="Rich analytics"
              description="Granular tracking of user behavior, performance metrics, and domain health in one view."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Image 
              src={logo?.imageUrl || "/img/icon.png"} 
              alt="Mistik Logo" 
              width={24} 
              height={24} 
              className="w-6 h-6 object-contain"
            />
            <span className="font-headline font-bold text-lg tracking-tighter text-black">Mistik</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-[10px] font-bold">
            <span>Uptime: 99.99%</span>
            <span>API v2.4</span>
            {mounted && <span className="hidden sm:inline">UTC: {new Date().toLocaleTimeString()}</span>}
          </div>
          <p className="text-[10px] font-medium">
            © {new Date().getFullYear()} Mistik Architect.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 md:p-8 bg-white rounded-3xl shadow-sm border border-black/5 space-y-4 group hover:shadow-md transition-all duration-300">
      <div className="w-10 h-10 md:w-12 md:h-12 bg-black text-white flex items-center justify-center rounded-xl shadow-lg shadow-black/5 transition-transform group-hover:rotate-3">
        {icon}
      </div>
      <h3 className="text-xl md:text-2xl font-headline font-bold text-black">{title}</h3>
      <p className="text-muted-foreground text-sm md:text-md leading-relaxed font-medium">{description}</p>
    </div>
  );
}
