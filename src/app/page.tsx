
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
      <nav className="fixed top-0 w-full z-50 bg-[#F5F3FF] border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-3">
              <Image 
                src={logo?.imageUrl || "/img/icon.png"} 
                alt="Mistik Logo" 
                width={32} 
                height={32} 
                className="w-8 h-8 object-contain"
                data-ai-hint="brand logo"
              />
              <span className="text-xl md:text-2xl font-headline font-bold tracking-tight text-black">Mistik</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#fitur" className="text-sm font-bold hover:underline underline-offset-4 transition-all">Fitur</a>
              <a href="#cara-kerja" className="text-sm font-bold hover:underline underline-offset-4 transition-all">Cara Kerja</a>
              <Link href="/login" className="text-sm font-bold hover:underline underline-offset-4 transition-all">Masuk</Link>
              <Link href="/register">
                <Button className="text-sm font-bold h-10 px-6 bg-[#06B6D4] text-black border-2 border-black shadow-[3px_3px_0px_0px_#000000]">
                  Mulai Gratis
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
            <a href="#fitur" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold">Fitur</a>
            <a href="#cara-kerja" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold">Cara Kerja</a>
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
      <section className="h-screen flex items-center justify-center px-4 sm:px-6 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#8B5CF6] opacity-10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#06B6D4] opacity-10 rounded-full blur-3xl" />
        
        <div className="max-w-5xl mx-auto text-center space-y-8 z-10">
          <div className="inline-flex items-center gap-2 bg-white border-2 border-black px-4 py-1.5 rounded-full shadow-[3px_3px_0px_0px_#000000] mb-4">
            <Zap size={16} className="text-[#7C3AED]" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Platform Manajemen Link Generasi Baru</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-headline font-bold tracking-tight text-black leading-[1.05]">
            Optimalkan <br className="hidden sm:block" />
            <span className="text-[#7C3AED]">Setiap Klik</span> Anda.
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-800 max-w-2xl mx-auto font-medium leading-relaxed">
            Kelola, rotasi, dan pantau performa link bisnis Anda dengan infrastruktur cerdas. Solusi profesional untuk tim pemasaran yang mengutamakan data.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-6">
            <Link href="/register" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto text-base px-10 py-7 rounded-2xl font-bold bg-[#7C3AED] text-white border-2 border-black shadow-[6px_6px_0px_0px_#000000]">
                Mulai Secara Gratis <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto text-base px-10 py-7 rounded-2xl font-bold bg-white border-2 border-black shadow-[6px_6px_0px_0px_#000000]">
                Lihat Demo Sistem
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y-2 border-black bg-[#06B6D4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem label="Total Klik" value="1.2M+" />
            <StatItem label="Domain Aktif" value="500+" />
            <StatItem label="Waktu Aktif" value="99.9%" />
            <StatItem label="Pengguna Puas" value="10k+" />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="fitur" className="py-24 px-4 sm:px-6 bg-white border-b-2 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl sm:text-5xl font-headline font-bold text-black">
                Infrastruktur Link yang <span className="underline decoration-4 decoration-[#10B981]">Dapat Diandalkan</span>
              </h2>
              <p className="text-lg text-gray-700 font-medium">
                Fitur lengkap untuk mendukung pertumbuhan bisnis Anda tanpa hambatan teknis.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<RotateCw className="w-7 h-7" />}
              title="Rotasi Domain"
              description="Distribusikan lalu lintas secara merata ke berbagai domain untuk menghindari pemblokiran dan meningkatkan keandalan."
              accentColor="yellow"
            />
            <FeatureCard
              icon={<ShieldCheck className="w-7 h-7" />}
              title="Keamanan Lanjutan"
              description="Enkripsi data tingkat tinggi dan pemantauan ancaman real-time untuk melindungi aset digital Anda."
              accentColor="coral"
            />
            <FeatureCard
              icon={<BarChart3 className="w-7 h-7" />}
              title="Analitik Mendalam"
              description="Dapatkan laporan statistik kunjungan mendetail dengan filter geolokasi, perangkat, dan sumber lalu lintas."
              accentColor="mint"
            />
            <FeatureCard
              icon={<Zap className="w-7 h-7" />}
              title="Performa Tinggi"
              description="Redirect super cepat dengan latensi rendah untuk memastikan pengalaman pengguna yang mulus."
              accentColor="purple"
            />
            <FeatureCard
              icon={<Globe className="w-7 h-7" />}
              title="Geo-Targeting"
              description="Arahkan pengguna ke halaman tujuan yang berbeda berdasarkan lokasi geografis mereka secara otomatis."
              accentColor="yellow"
            />
            <FeatureCard
              icon={<CheckCircle2 className="w-7 h-7" />}
              title="API Integrasi"
              description="Hubungkan Mistik dengan alat internal Anda melalui API yang terdokumentasi dengan baik."
              accentColor="mint"
            />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="cara-kerja" className="py-24 px-4 sm:px-6 bg-[#F5F3FF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-headline font-bold text-black">Hanya 3 Langkah Mudah</h2>
            <p className="text-lg text-gray-700 font-medium">Proses yang sederhana untuk efisiensi maksimal bisnis Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <StepItem 
              number="01" 
              title="Daftarkan Domain" 
              desc="Tambahkan satu atau lebih domain milik Anda ke dalam panel kontrol Mistik." 
            />
            <StepItem 
              number="02" 
              title="Buat Link Rotator" 
              desc="Siapkan link pendek dan tentukan tujuan rotasi yang Anda inginkan." 
            />
            <StepItem 
              number="03" 
              title="Pantau Hasilnya" 
              desc="Lihat statistik performa secara real-time dan optimalkan strategi Anda." 
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 bg-[#10B981] border-y-2 border-black">
        <div className="max-w-5xl mx-auto text-center space-y-8 bg-white p-12 rounded-3xl border-2 border-black shadow-[10px_10px_0px_0px_#000000]">
          <h2 className="text-3xl sm:text-5xl font-headline font-bold text-black">
            Siap Mengoptimalkan <br /> Bisnis Anda?
          </h2>
          <p className="text-xl text-gray-800 font-bold">
            Bergabunglah dengan ribuan profesional yang telah meningkatkan efisiensi kampanye mereka.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button className="w-full sm:w-auto text-lg px-12 py-8 rounded-2xl font-bold bg-[#7C3AED] text-white border-2 border-black shadow-[6px_6px_0px_0px_#000000]">
                Daftar Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 bg-[#F5F3FF] border-t-2 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <Image 
                  src={logo?.imageUrl || "/img/icon.png"} 
                  alt="Mistik Logo" 
                  width={28} 
                  height={28} 
                  className="w-7 h-7 object-contain"
                />
                <span className="font-headline font-bold text-3xl tracking-tight text-black">Mistik</span>
              </div>
              <p className="text-gray-700 font-bold max-w-sm">
                Solusi manajemen link profesional yang membantu bisnis Anda tumbuh lebih cepat melalui data dan infrastruktur yang cerdas.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Perusahaan</h4>
              <nav className="flex flex-col gap-2">
                <a href="#" className="font-bold text-gray-600 hover:text-black hover:underline">Tentang Kami</a>
                <a href="#" className="font-bold text-gray-600 hover:text-black hover:underline">Karir</a>
                <a href="#" className="font-bold text-gray-600 hover:text-black hover:underline">Kontak</a>
              </nav>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-lg">Legalitas</h4>
              <nav className="flex flex-col gap-2">
                <a href="#" className="font-bold text-gray-600 hover:text-black hover:underline">Kebijakan Privasi</a>
                <a href="#" className="font-bold text-gray-600 hover:text-black hover:underline">Syarat & Ketentuan</a>
                <a href="#" className="font-bold text-gray-600 hover:text-black hover:underline">Keamanan</a>
              </nav>
            </div>
          </div>
          
          <div className="pt-8 border-t-2 border-black flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm font-bold text-gray-700">
              © {new Date().getFullYear()} Mistik. Semua hak cipta dilindungi undang-undang.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-10 h-10 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_#000000] hover:-translate-y-1 transition-all">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_#000000] hover:-translate-y-1 transition-all">
                <Zap size={20} />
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
      <h3 className="text-3xl sm:text-4xl font-headline font-bold text-black">{value}</h3>
      <p className="text-xs sm:text-sm font-bold text-black uppercase tracking-wider">{label}</p>
    </div>
  );
}

function StepItem({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="relative p-8 bg-white border-2 border-black rounded-3xl shadow-[6px_6px_0px_0px_#000000] space-y-4 group hover:-translate-y-2 transition-all">
      <div className="absolute -top-6 left-8 bg-[#8B5CF6] text-white border-2 border-black px-4 py-1 font-headline font-bold rounded-xl shadow-[3px_3px_0px_0px_#000000]">
        {number}
      </div>
      <h3 className="text-2xl font-headline font-bold pt-2">{title}</h3>
      <p className="text-gray-700 font-bold leading-relaxed">{desc}</p>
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
    yellow: "bg-[#06B6D4] text-black",
    coral: "bg-[#7C3AED] text-white",
    mint: "bg-[#10B981] text-white",
    purple: "bg-[#8B5CF6] text-white"
  }[accentColor];

  return (
    <div className="p-8 bg-white rounded-3xl border-2 border-black shadow-[6px_6px_0px_0px_#000000] space-y-5 hover:shadow-[10px_10px_0px_0px_#000000] transition-all hover:-translate-y-1">
      <div className={`w-14 h-14 ${bgClasses} border-2 border-black flex items-center justify-center rounded-2xl shadow-[4px_4px_0px_0px_#000000]`}>
        {icon}
      </div>
      <h3 className="text-2xl font-headline font-bold text-black">{title}</h3>
      <p className="text-gray-700 font-bold leading-relaxed">{description}</p>
    </div>
  );
}
