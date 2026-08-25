
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  RotateCw,
  BarChart3,
  Menu,
  X,
  Zap,
  Globe,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logo = PlaceHolderImages.find(img => img.id === 'mistik-logo');

  return (
    <div className="min-h-screen bg-[#F5F3FF] text-black font-body">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#F5F3FF]/80 backdrop-blur-md border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 relative">
                <Image 
                  src={logo?.imageUrl || "/img/icon.png"} 
                  alt="Mistik Logo" 
                  fill
                  className="object-contain"
                  data-ai-hint="brand logo"
                />
              </div>
              <span className="text-xl font-headline font-bold tracking-tight text-black">Mistik</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#fitur" className="text-sm font-bold hover:text-[#7C3AED] transition-colors">Fitur</a>
              <a href="#cara-kerja" className="text-sm font-bold hover:text-[#7C3AED] transition-colors">Cara Kerja</a>
              <Link href="/login" className="text-sm font-bold hover:text-[#7C3AED] transition-colors">Masuk</Link>
              <Link href="/register">
                <Button className="text-sm font-bold h-10 px-6 bg-[#06B6D4] text-black border-2 border-black shadow-[3px_3px_0px_0px_#000000]">
                  Mulai Gratis
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden p-2 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F5F3FF] border-b-2 border-black p-4 space-y-4 animate-in fade-in slide-in-from-top-4">
            <a href="#fitur" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold">Fitur</a>
            <a href="#cara-kerja" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold">Cara Kerja</a>
            <div className="flex flex-col gap-3 pt-2">
              <Link href="/login" className="text-sm font-bold">Masuk</Link>
              <Link href="/register">
                <Button className="w-full font-bold bg-[#06B6D4] text-black border-2 border-black shadow-[3px_3px_0px_0px_#000000]">Mulai Sekarang</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 relative overflow-hidden pt-20">
        <div className="absolute top-1/4 -left-10 w-48 h-48 bg-[#8B5CF6] opacity-10 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/4 -right-10 w-64 h-64 bg-[#06B6D4] opacity-10 rounded-full blur-[100px]" />
        
        <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8 z-10">
          <div className="inline-flex items-center gap-2 bg-white border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#000000] mb-2">
            <Zap size={14} className="text-[#7C3AED]" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Infrastruktur Link Cerdas</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline font-bold tracking-tight text-black leading-[1.1]">
            Kelola Setiap Klik <br className="hidden sm:block" />
            Dengan <span className="text-[#7C3AED]">Presisi.</span>
          </h1>
          
          <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto font-medium leading-relaxed px-4">
            Optimalkan kampanye pemasaran Anda dengan sistem rotasi domain otomatis dan analitik mendalam dalam satu platform terpusat.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 px-4">
            <Link href="/register" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto text-sm md:text-base px-8 py-6 rounded-xl font-bold bg-[#7C3AED] text-white border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                Mulai Secara Gratis <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto text-sm md:text-base px-8 py-6 rounded-xl font-bold bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                Lihat Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y-2 border-black bg-[#06B6D4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            <StatItem label="Total Klik" value="1.2M+" />
            <StatItem label="Domain Aktif" value="500+" />
            <StatItem label="Uptime" value="99.9%" />
            <StatItem label="Pengguna" value="10k+" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fitur" className="py-20 px-4 sm:px-6 bg-white border-b-2 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center md:text-left mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-black leading-tight">
              Fitur Utama <span className="text-[#10B981]">Profesional</span>
            </h2>
            <p className="text-sm md:text-base text-gray-600 font-medium max-w-xl">
              Segala yang Anda butuhkan untuk mengelola infrastruktur link skala besar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<RotateCw className="w-6 h-6" />}
              title="Rotasi Domain"
              description="Distribusikan traffic secara cerdas ke berbagai domain untuk menghindari limitasi."
              accentColor="yellow"
            />
            <FeatureCard
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Keamanan Tinggi"
              description="Perlindungan aset digital dengan enkripsi standar industri dan monitoring real-time."
              accentColor="coral"
            />
            <FeatureCard
              icon={<BarChart3 className="w-6 h-6" />}
              title="Analitik Real-time"
              description="Laporan statistik kunjungan mendetail untuk pengambilan keputusan berbasis data."
              accentColor="mint"
            />
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="Redirect Cepat"
              description="Latensi rendah yang memastikan pengalaman pengguna tetap mulus tanpa hambatan."
              accentColor="purple"
            />
            <FeatureCard
              icon={<Globe className="w-6 h-6" />}
              title="Geo-Targeting"
              description="Arahkan traffic berdasarkan lokasi geografis pengguna secara otomatis."
              accentColor="yellow"
            />
            <FeatureCard
              icon={<CheckCircle2 className="w-6 h-6" />}
              title="API Integrasi"
              description="Mudah dihubungkan dengan berbagai tool eksternal melalui API yang handal."
              accentColor="mint"
            />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="cara-kerja" className="py-20 px-4 sm:px-6 bg-[#F5F3FF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-black">Cara Kerja</h2>
            <p className="text-sm md:text-base text-gray-600 font-medium px-4">Langkah mudah untuk mulai mengoptimalkan link Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepItem 
              number="1" 
              title="Hubungkan Domain" 
              desc="Tambahkan domain kustom Anda ke panel kontrol kami yang intuitif." 
            />
            <StepItem 
              number="2" 
              title="Konfigurasi Rotasi" 
              desc="Tentukan logika rotasi dan tujuan link pendek Anda." 
            />
            <StepItem 
              number="3" 
              title="Monitoring Performa" 
              desc="Pantau hasil dan pertumbuhan traffic Anda secara real-time." 
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 bg-[#10B981] border-y-2 border-black">
        <div className="max-w-4xl mx-auto text-center space-y-6 bg-white p-8 md:p-12 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_#000000]">
          <h2 className="text-2xl sm:text-4xl font-headline font-bold text-black leading-tight">
            Tingkatkan Efisiensi Bisnis Anda Sekarang
          </h2>
          <p className="text-sm md:text-base text-gray-700 font-bold max-w-xl mx-auto leading-relaxed">
            Bergabunglah dengan tim pemasaran profesional yang mengutamakan kecepatan dan data.
          </p>
          <div className="pt-4">
            <Link href="/register">
              <Button className="w-full sm:w-auto text-sm md:text-base px-10 py-6 rounded-xl font-bold bg-[#7C3AED] text-white border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                Daftar Gratis
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 bg-[#F5F3FF] border-t-2 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10">
            <div className="col-span-1 sm:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <Image 
                  src={logo?.imageUrl || "/img/icon.png"} 
                  alt="Mistik Logo" 
                  width={24} 
                  height={24} 
                  className="w-6 h-6 object-contain"
                />
                <span className="font-headline font-bold text-xl tracking-tight text-black">Mistik</span>
              </div>
              <p className="text-xs md:text-sm text-gray-600 font-bold max-w-sm leading-relaxed">
                Infrastruktur manajemen link cerdas untuk optimasi traffic dan skalabilitas bisnis tanpa batas.
              </p>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#7C3AED]">Produk</h4>
              <nav className="flex flex-col gap-2">
                <a href="#" className="text-xs font-bold text-gray-600 hover:text-black">Fitur</a>
                <a href="#" className="text-xs font-bold text-gray-600 hover:text-black">Integrasi</a>
                <a href="#" className="text-xs font-bold text-gray-600 hover:text-black">Harga</a>
              </nav>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#7C3AED]">Bantuan</h4>
              <nav className="flex flex-col gap-2">
                <a href="#" className="text-xs font-bold text-gray-600 hover:text-black">Dokumentasi</a>
                <a href="#" className="text-xs font-bold text-gray-600 hover:text-black">Kontak</a>
                <a href="#" className="text-xs font-bold text-gray-600 hover:text-black">Keamanan</a>
              </nav>
            </div>
          </div>
          
          <div className="pt-8 border-t-2 border-black flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[10px] md:text-xs font-bold text-gray-500 text-center sm:text-left">
              © {new Date().getFullYear()} Mistik. Hak Cipta Dilindungi.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_#000000] hover:-translate-y-0.5 transition-all">
                <Globe size={16} />
              </a>
              <a href="#" className="w-8 h-8 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_#000000] hover:-translate-y-0.5 transition-all">
                <Zap size={16} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1">
      <h3 className="text-2xl sm:text-3xl font-headline font-bold text-black">{value}</h3>
      <p className="text-[10px] sm:text-xs font-bold text-black/70 uppercase tracking-widest">{label}</p>
    </div>
  );
}

function StepItem({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="relative p-6 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000000] space-y-3 hover:-translate-y-1 transition-all">
      <div className="w-8 h-8 bg-[#8B5CF6] text-white border-2 border-black flex items-center justify-center font-headline font-bold rounded-lg shadow-[2px_2px_0px_0px_#000000]">
        {number}
      </div>
      <h3 className="text-lg font-headline font-bold">{title}</h3>
      <p className="text-xs text-gray-600 font-bold leading-relaxed">{desc}</p>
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
  accentColor?: "yellow" | "coral" | "mint" | "purple"
}) {
  const bgClasses = {
    yellow: "bg-[#06B6D4]",
    coral: "bg-[#7C3AED]",
    mint: "bg-[#10B981]",
    purple: "bg-[#8B5CF6]"
  }[accentColor];

  return (
    <div className="p-6 bg-white rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_#000000] space-y-4 hover:shadow-[6px_6px_0px_0px_#000000] transition-all hover:-translate-y-0.5">
      <div className={`w-12 h-12 ${bgClasses} border-2 border-black flex items-center justify-center rounded-xl shadow-[3px_3px_0px_0px_#000000] text-white`}>
        {icon}
      </div>
      <h3 className="text-lg font-headline font-bold text-black">{title}</h3>
      <p className="text-xs text-gray-600 font-bold leading-relaxed">{description}</p>
    </div>
  );
}
