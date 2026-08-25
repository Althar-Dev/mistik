
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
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
    <div className="min-h-screen bg-[#F5F3FF] text-black font-body">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#F5F3FF] border-b-2 border-black shadow-[0_2px_0_0_#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-2.5">
              <Image 
                src={logo?.imageUrl || "/img/icon.png"} 
                alt="Mistik Logo" 
                width={32} 
                height={32} 
                className="w-7 h-7 md:w-8 md:h-8 object-contain"
                data-ai-hint="brand logo"
              />
              <span className="text-xl md:text-2xl font-headline font-bold tracking-tight text-black">Mistik</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4">
              <a href="#features" className="text-xs font-bold px-3 py-1.5 rounded-lg border-2 border-transparent hover:border-black hover:bg-white hover:shadow-[2px_2px_0px_0px_#000000] transition-all">Features</a>
              <Link href="/dashboard">
                <Button variant="outline" className="text-xs font-bold h-9 px-4">Sign in</Button>
              </Link>
              <Link href="/dashboard">
                <Button className="text-xs font-bold h-9 px-5 bg-[#06B6D4] text-black hover:bg-[#22d3ee]">
                  Get started 🚀
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2 rounded-xl border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F5F3FF] border-b-2 border-black p-4 space-y-3 animate-in fade-in slide-in-from-top-4">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold py-1">Features</a>
            <div className="flex flex-col gap-2 pt-2">
              <Link href="/dashboard">
                <Button variant="outline" className="w-full font-bold">Sign in</Button>
              </Link>
              <Link href="/dashboard">
                <Button className="w-full font-bold bg-[#06B6D4] text-black">Get started</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline font-bold tracking-tight text-black leading-[1.1]">
            Automated Logic <br className="hidden sm:block" />
            <span className="bg-[#06B6D4] border-2 border-black px-3 py-0.5 rounded-2xl shadow-[4px_4px_0px_0px_#000000] inline-block mt-2 sm:mt-0">Rotator.</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-800 max-w-2xl mx-auto font-medium leading-relaxed px-4">
            Ensure your shortlinks never expire. Smart failover, enterprise domain management, and high-precision analytics wrapped in a vibrant Neo Brutalist design system.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto text-sm px-8 py-6 rounded-xl font-bold bg-[#7C3AED] text-white hover:bg-[#6d28d9]">
                Launch workspace
              </Button>
            </Link>
            <Button variant="outline" className="w-full sm:w-auto text-sm px-8 py-6 rounded-xl font-bold group bg-white">
              View API docs <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3 mb-12">
            <Badge className="bg-[#10B981] text-white border-2 border-black shadow-[2px_2px_0px_0px_#000000] px-4 py-1 text-xs">
              System Highlights
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-headline font-bold text-black">
              Built for High-Precision Logic
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <FeatureCard
              icon={<RotateCw className="w-6 h-6" />}
              title="Smart rotation"
              description="Seamlessly cycle through your domain pool to optimize availability and prevent dead ends."
              accentColor="yellow"
            />
            <FeatureCard
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Auto failover"
              description="Real-time health monitoring instantly detects broken paths and reroutes traffic automatically."
              accentColor="coral"
            />
            <FeatureCard
              icon={<BarChart3 className="w-6 h-6" />}
              title="Rich analytics"
              description="Granular tracking of user behavior, performance metrics, and domain health in one view."
              accentColor="mint"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 sm:px-6 border-t-2 border-black bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Image 
              src={logo?.imageUrl || "/img/icon.png"} 
              alt="Mistik Logo" 
              width={24} 
              height={24} 
              className="w-6 h-6 object-contain"
            />
            <span className="font-headline font-bold text-lg tracking-tight text-black">Mistik</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-xs font-bold">
            <span className="bg-[#06B6D4] border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#000000]">Uptime: 99.99%</span>
            <span className="bg-[#8B5CF6] text-white border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#000000]">API v2.4</span>
            {mounted && <span className="bg-[#10B981] text-white border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#000000]">UTC: {new Date().toLocaleTimeString()}</span>}
          </div>
          <p className="text-xs font-bold text-gray-700">
            © {new Date().getFullYear()} Mistik Architect.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  accentColor = "yellow"
}: {
  icon: React.ReactNode,
  title: string,
  description: string,
  accentColor?: "yellow" | "coral" | "mint"
}) {
  const bgClasses = {
    yellow: "bg-[#06B6D4] text-black",
    coral: "bg-[#7C3AED] text-white",
    mint: "bg-[#10B981] text-white"
  }[accentColor];

  return (
    <div className="p-6 md:p-8 bg-white rounded-2xl border-2 border-black shadow-[5px_5px_0px_0px_#000000] space-y-4 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[7px_7px_0px_0px_#000000] transition-all">
      <div className={`w-12 h-12 ${bgClasses} border-2 border-black flex items-center justify-center rounded-xl shadow-[3px_3px_0px_0px_#000000]`}>
        {icon}
      </div>
      <h3 className="text-xl md:text-2xl font-headline font-bold text-black">{title}</h3>
      <p className="text-gray-700 text-sm md:text-base leading-relaxed font-semibold">{description}</p>
    </div>
  );
}
