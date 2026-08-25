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
        title: "Access Denied",
        description: error.message || "Invalid credentials provided.",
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
        title: "Protocol Error",
        description: error.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6 sm:p-8">
      <Link href="/" className="mb-10 flex items-center gap-4 group transition-all duration-300">
        <div className="w-12 h-12 bg-[#06B6D4] border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000000] flex items-center justify-center group-hover:-rotate-6 transition-transform">
          <ShieldCheck className="text-black" size={28} strokeWidth={2.5} />
        </div>
        <span className="text-3xl font-headline font-bold tracking-tighter text-black">Mistik</span>
      </Link>

      <Card className="w-full max-w-md rounded-[2.5rem] border-[3px] border-black bg-white shadow-[12px_12px_0px_0px_#000000] overflow-hidden transition-all duration-300 hover:shadow-[16px_16px_0px_0px_#000000]">
        <CardHeader className="text-center pt-10 pb-6 border-b-2 border-black bg-[#F5F3FF]">
          <CardTitle className="text-4xl font-headline font-bold tracking-tight">Authorized Entry</CardTitle>
          <CardDescription className="text-[10px] font-bold text-gray-700 uppercase tracking-[0.2em] mt-2 bg-white border border-black inline-block px-3 py-1 rounded-full">
            System Logic Rotator v2.4
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <form onSubmit={handleEmailLogin} className="space-y-6">
            <div className="space-y-2.5">
              <Label className="text-xs font-bold uppercase tracking-widest text-black flex items-center gap-2">
                <Mail size={12} className="text-[#7C3AED]" /> Email Endpoint
              </Label>
              <Input 
                type="email" 
                placeholder="operator@mistik.io" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-14 border-2 border-black bg-[#F5F3FF] shadow-[4px_4px_0px_0px_#000000] focus:shadow-[2px_2px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all text-sm font-bold placeholder:text-gray-400"
              />
            </div>
            <div className="space-y-2.5">
              <div className="flex justify-between items-center px-1">
                <Label className="text-xs font-bold uppercase tracking-widest text-black flex items-center gap-2">
                  <Lock size={12} className="text-[#7C3AED]" /> Access Key
                </Label>
                <Link href="#" className="text-[10px] font-bold text-[#7C3AED] hover:underline uppercase tracking-tighter italic">Lost Key?</Link>
              </div>
              <Input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-14 border-2 border-black bg-[#F5F3FF] shadow-[4px_4px_0px_0px_#000000] focus:shadow-[2px_2px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all text-sm font-bold"
              />
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-14 bg-[#7C3AED] text-white text-base font-bold border-2 border-black shadow-[6px_6px_0px_0px_#000000] hover:bg-[#6d28d9] group active:shadow-[2px_2px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
            >
              {loading ? 'Decrypting...' : (
                <>
                  Establish Connection <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
                </>
              )}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t-2 border-black"></span>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold">
              <span className="bg-white px-4 text-gray-500">SSO Gateways</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button 
              variant="outline" 
              onClick={handleGoogleLogin}
              className="h-14 border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] font-bold text-xs hover:bg-[#06B6D4] hover:text-black transition-colors"
            >
              <svg className="mr-2 h-5 w-5" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
              Google Hub
            </Button>
            <Button 
              variant="outline" 
              className="h-14 border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] font-bold text-xs hover:bg-black hover:text-white transition-colors"
            >
              <Github className="mr-2 h-5 w-5" />
              Github Repo
            </Button>
          </div>

          <p className="text-center text-xs font-bold text-gray-700 pt-2">
            Unauthorized operator? <Link href="/register" className="text-[#7C3AED] hover:underline decoration-2 underline-offset-4">Register New Node</Link>
          </p>
        </CardContent>
      </Card>
      
      <div className="mt-12 text-[9px] font-bold text-gray-400 uppercase tracking-[0.4em]">
        End-to-End Cryptography | Node-ID: {Math.random().toString(36).substring(7).toUpperCase()}
      </div>
    </div>
  );
}
