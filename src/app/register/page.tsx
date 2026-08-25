'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  createUserWithEmailAndPassword, 
  updateProfile 
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldPlus, UserPlus, User, Mail, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !db) return;
    
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      await updateProfile(user, { displayName: name });
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: name,
        createdAt: serverTimestamp(),
      });
      
      toast({
        title: "Pendaftaran Berhasil",
        description: "Akun Anda telah berhasil dibuat.",
      });
      
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Pendaftaran Gagal",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6 sm:p-8">
      <Link href="/" className="mb-8 flex items-center gap-3 group transition-all duration-300">
        <div className="w-10 h-10 bg-[#10B981] border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center group-hover:scale-110 transition-transform">
          <ShieldPlus className="text-white" size={24} strokeWidth={2.5} />
        </div>
        <span className="text-2xl font-headline font-bold tracking-tight text-black">Mistik</span>
      </Link>

      <Card className="w-full max-w-lg rounded-2xl border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000000] overflow-hidden">
        <CardHeader className="text-center pt-8 pb-4 border-b-2 border-black bg-[#F5F3FF]">
          <CardTitle className="text-3xl font-headline font-bold">Buat Akun</CardTitle>
          <CardDescription className="text-sm font-semibold text-gray-600 mt-1">
            Daftar untuk mendapatkan akses penuh ke sistem
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-black flex items-center gap-2">
                  <User size={14} className="text-[#10B981]" /> Nama Lengkap
                </Label>
                <Input 
                  type="text" 
                  placeholder="Nama Anda" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] focus:shadow-[1px_1px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all font-semibold"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-black flex items-center gap-2">
                  <Mail size={14} className="text-[#10B981]" /> Alamat Email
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
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-black flex items-center gap-2">
                <Lock size={14} className="text-[#10B981]" /> Password Baru
              </Label>
              <Input 
                type="password" 
                placeholder="Masukkan password yang kuat" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] focus:shadow-[1px_1px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all font-semibold"
              />
            </div>
            
            <div className="pt-2 space-y-4">
              <div className="p-3 bg-[#F5F3FF] border-2 border-dashed border-black rounded-xl">
                <p className="text-[10px] font-bold text-gray-600 leading-tight text-center uppercase">
                  Dengan mendaftar, Anda menyetujui Ketentuan Layanan dan Kebijakan Privasi kami.
                </p>
              </div>
              
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-14 bg-[#10B981] text-white font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:bg-[#059669] group active:shadow-[1px_1px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
              >
                {loading ? 'Mendaftarkan...' : (
                  <>
                    Daftar Sekarang <UserPlus className="ml-2 group-hover:rotate-12 transition-transform" size={20} />
                  </>
                )}
              </Button>
            </div>
          </form>

          <p className="text-center text-xs font-bold text-gray-600 mt-2">
            Sudah punya akun? <Link href="/login" className="text-[#06B6D4] hover:underline underline-offset-4">Masuk di sini</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
