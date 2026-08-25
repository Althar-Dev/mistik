'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider 
} from 'firebase/auth';
import { useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck, ArrowRight, Github, Lock, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Gagal Masuk",
        description: error.message || "Email atau password salah.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) return;
    
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Gagal Masuk dengan Google",
        description: error.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6 sm:p-8">
      <Link href="/" className="mb-8 flex items-center gap-3 group transition-all duration-300">
        <div className="w-10 h-10 bg-[#06B6D4] border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center group-hover:-rotate-6 transition-transform">
          <ShieldCheck className="text-black" size={24} strokeWidth={2.5} />
        </div>
        <span className="text-2xl font-headline font-bold tracking-tight text-black">Mistik</span>
      </Link>

      <Card className="w-full max-w-md rounded-2xl border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000000] overflow-hidden">
        <CardHeader className="text-center pt-8 pb-4 border-b-2 border-black bg-[#F5F3FF]">
          <CardTitle className="text-3xl font-headline font-bold">Masuk</CardTitle>
          <CardDescription className="text-sm font-semibold text-gray-600 mt-1">
            Silakan masuk ke akun Anda untuk melanjutkan
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleEmailLogin} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-black flex items-center gap-2">
                <Mail size={14} className="text-[#7C3AED]" /> Alamat Email
              </Label>
              <Input 
                type="email" 
                placeholder="email@contoh.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] focus:shadow-[1px_1px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all font-semibold"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label className="text-xs font-bold uppercase tracking-wider text-black flex items-center gap-2">
                  <Lock size={14} className="text-[#7C3AED]" /> Password
                </Label>
                <Link href="#" className="text-[10px] font-bold text-[#7C3AED] hover:underline uppercase">Lupa Password?</Link>
              </div>
              <Input 
                type="password" 
                placeholder="Masukkan password Anda" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] focus:shadow-[1px_1px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all font-semibold"
              />
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-12 bg-[#7C3AED] text-white font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:bg-[#6d28d9] group active:shadow-[1px_1px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
            >
              {loading ? 'Memproses...' : (
                <>
                  Masuk Sekarang <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </>
              )}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t-2 border-black"></span>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold">
              <span className="bg-white px-4 text-gray-500">Atau masuk dengan</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button 
              variant="outline" 
              onClick={handleGoogleLogin}
              className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] font-bold text-xs hover:bg-[#F5F3FF] transition-all"
            >
              <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
              Google
            </Button>
            <Button 
              variant="outline" 
              className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] font-bold text-xs hover:bg-[#F5F3FF] transition-all"
            >
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Button>
          </div>

          <p className="text-center text-xs font-bold text-gray-600 pt-2">
            Belum punya akun? <Link href="/register" className="text-[#7C3AED] hover:underline underline-offset-4">Daftar di sini</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
