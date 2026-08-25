
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  RotateCw,
  BarChart3,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');

  return (
    <div className="min-h-screen bg-[#F5F3FF] text-black font-body">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#F5F3FF] border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-3">
              <Image 
                src={logo?.imageUrl || "https://picsum.photos/seed/mistiklogo/100/100"} 
                alt="Mistik Logo" 
                width={32} 
                height={32} 
                className="w-8 h-8 object-contain"
                data-ai-hint="brand logo"
              />
              <span className="text-xl md:text-2xl font-headline font-bold tracking-tight text-black">Mistik</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-bold hover:underline underline-offset-4">Fitur</a>
              <Link href="/login" className="text-sm font-bold hover:underline underline-offset-4">Masuk</Link>
              <Link href="/register">
                <Button className="text-sm font-bold h-10 px-6 bg-[#06B6D4] text-black border-2 border-black shadow-[3px_3px_0px_0px_#000000]">
                  Daftar Sekarang
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F5F3FF] border-b-2 border-black p-4 space-y-4 animate-in fade-in slide-in-from-top-4">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold">Fitur</a>
            <div className="flex flex-col gap-3 pt-2">
              <Link href="/login" className="text-sm font-bold">Masuk</Link>
              <Link href="/register">
                <Button className="w-full font-bold bg-[#06B6D4] text-black border-2 border-black shadow-[3px_3px_0px_0px_#000000]">Daftar Sekarang</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline font-bold tracking-tight text-black leading-[1.1]">
            Kelola Link Pendek <br className="hidden sm:block" />
            Dengan <span className="bg-[#10B981] text-white border-2 border-black px-3 py-1 rounded-2xl shadow-[4px_4px_0px_0px_#000000] inline-block mt-2 sm:mt-0">Mudah.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-800 max-w-2xl mx-auto font-medium leading-relaxed">
            Platform manajemen link profesional untuk tim dan bisnis. Pantau performa link Anda secara real-time dengan dashboard yang intuitif.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4">
            <Link href="/register" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto text-base px-10 py-7 rounded-xl font-bold bg-[#7C3AED] text-white border-2 border-black shadow-[5px_5px_0px_0px_#000000]">
                Mulai Gratis
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto text-base px-10 py-7 rounded-xl font-bold bg-white border-2 border-black shadow-[5px_5px_0px_0px_#000000]">
                Lihat Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4 sm:px-6 border-t-2 border-black bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-5xl font-headline font-bold text-black">
              Layanan Kami
            </h2>
            <p className="text-gray-600 font-semibold uppercase tracking-widest text-sm">Fitur Terpercaya Untuk Bisnis Anda</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<RotateCw className="w-6 h-6" />}
              title="Manajemen Link"
              description="Buat dan kelola ribuan link pendek dengan mudah dalam satu dashboard terpusat."
              accentColor="yellow"
            />
            <FeatureCard
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Keamanan Terjamin"
              description="Sistem perlindungan data tingkat tinggi untuk menjaga privasi link dan informasi bisnis Anda."
              accentColor="coral"
            />
            <FeatureCard
              icon={<BarChart3 className="w-6 h-6" />}
              title="Analitik Akurat"
              description="Dapatkan laporan statistik kunjungan yang detail untuk membantu pengambilan keputusan."
              accentColor="mint"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 border-t-2 border-black bg-[#F5F3FF]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Image 
              src={logo?.imageUrl || "https://picsum.photos/seed/mistiklogo/100/100"} 
              alt="Mistik Logo" 
              width={24} 
              height={24} 
              className="w-6 h-6 object-contain"
            />
            <span className="font-headline font-bold text-2xl tracking-tight text-black">Mistik</span>
          </div>
          <div className="flex gap-8 text-sm font-bold">
            <a href="#" className="hover:underline">Tentang Kami</a>
            <a href="#" className="hover:underline">Kebijakan Privasi</a>
            <a href="#" className="hover:underline">Bantuan</a>
          </div>
          <p className="text-sm font-bold text-gray-700">
            © {new Date().getFullYear()} Mistik. Hak Cipta Dilindungi.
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
    <div className="p-8 bg-white rounded-2xl border-2 border-black shadow-[6px_6px_0px_0px_#000000] space-y-5">
      <div className={`w-12 h-12 ${bgClasses} border-2 border-black flex items-center justify-center rounded-xl shadow-[3px_3px_0px_0px_#000000]`}>
        {icon}
      </div>
      <h3 className="text-2xl font-headline font-bold text-black">{title}</h3>
      <p className="text-gray-700 font-semibold leading-relaxed">{description}</p>
    </div>
  );
}
