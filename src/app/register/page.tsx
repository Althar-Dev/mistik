'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  createUserWithEmailAndPassword, 
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { UserPlus, User, Mail, Lock, ArrowRight } from 'lucide-react';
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

  const handleGoogleLogin = async () => {
    if (!auth || !db) return;
    
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
      }, { merge: true });

      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Gagal dengan Google",
        description: error.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6 sm:p-8">
      <Card className="w-full max-w-lg rounded-2xl border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000000] overflow-hidden">
        <CardHeader className="text-center pt-8 pb-4 border-b-2 border-black bg-[#F5F3FF]">
          <CardTitle className="text-3xl font-headline font-bold">Buat Akun</CardTitle>
          <CardDescription className="text-sm font-semibold text-gray-600 mt-1">
            Lengkapi data diri Anda untuk mendaftar
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleRegister} className="space-y-5">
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
                className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] font-semibold"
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
                className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] font-semibold"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-black flex items-center gap-2">
                <Lock size={14} className="text-[#10B981]" /> Password Baru
              </Label>
              <Input 
                type="password" 
                placeholder="Masukkan password Anda" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 border-2 border-black bg-white shadow-[3px_3px_0px_0px_#000000] font-semibold"
              />
            </div>
            
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-14 bg-[#10B981] text-white font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:bg-[#059669] group active:shadow-[1px_1px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
            >
              {loading ? 'Memproses...' : (
                <>
                  Daftar Sekarang <UserPlus className="ml-2 group-hover:rotate-12 transition-transform" size={20} />
                </>
              )}
            </Button>
          </form>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t-2 border-black"></span>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold">
              <span className="bg-white px-4 text-gray-500">Atau daftar dengan</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            onClick={handleGoogleLogin}
            className="w-full h-12 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] font-bold text-sm hover:bg-[#F5F3FF] transition-all"
          >
            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
            Google
          </Button>

          <p className="text-center text-xs font-bold text-gray-600 mt-2">
            Sudah punya akun? <Link href="/login" className="text-[#06B6D4] hover:underline underline-offset-4">Masuk di sini</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
