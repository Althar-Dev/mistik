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
import { ShieldPlus, UserPlus, CheckCircle2, User, Mail, ShieldAlert } from 'lucide-react';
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
        title: "Node Initialized",
        description: "Your system identity has been successfully registered.",
      });
      
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Initialization Failed",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6 sm:p-8">
      <Link href="/" className="mb-10 flex items-center gap-4 group transition-all duration-300">
        <div className="w-12 h-12 bg-[#10B981] border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000000] flex items-center justify-center group-hover:scale-110 transition-transform">
          <ShieldPlus className="text-white" size={28} strokeWidth={2.5} />
        </div>
        <span className="text-3xl font-headline font-bold tracking-tighter text-black">Mistik</span>
      </Link>

      <Card className="w-full max-w-lg rounded-[2.5rem] border-[3px] border-black bg-white shadow-[12px_12px_0px_0px_#000000] overflow-hidden transition-all duration-300 hover:shadow-[16px_16px_0px_0px_#000000]">
        <CardHeader className="text-center pt-10 pb-6 border-b-2 border-black bg-[#F5F3FF]">
          <CardTitle className="text-4xl font-headline font-bold tracking-tight">Create Identity</CardTitle>
          <CardDescription className="text-[10px] font-bold text-gray-700 uppercase tracking-[0.2em] mt-2 bg-white border border-black inline-block px-3 py-1 rounded-full">
            Node Allocation Protocol v2.4
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleRegister} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <Label className="text-xs font-bold uppercase tracking-widest text-black flex items-center gap-2">
                  <User size={12} className="text-[#10B981]" /> Operator Alias
                </Label>
                <Input 
                  type="text" 
                  placeholder="Agent 47" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-14 border-2 border-black bg-[#F5F3FF] shadow-[4px_4px_0px_0px_#000000] focus:shadow-[2px_2px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all text-sm font-bold"
                />
              </div>
              <div className="space-y-2.5">
                <Label className="text-xs font-bold uppercase tracking-widest text-black flex items-center gap-2">
                  <Mail size={12} className="text-[#10B981]" /> Email Endpoint
                </Label>
                <Input 
                  type="email" 
                  placeholder="agent@mistik.io" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-14 border-2 border-black bg-[#F5F3FF] shadow-[4px_4px_0px_0px_#000000] focus:shadow-[2px_2px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all text-sm font-bold"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <Label className="text-xs font-bold uppercase tracking-widest text-black flex items-center gap-2">
                <ShieldAlert size={12} className="text-[#10B981]" /> New Access Key
              </Label>
              <Input 
                type="password" 
                placeholder="••••••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-14 border-2 border-black bg-[#F5F3FF] shadow-[4px_4px_0px_0px_#000000] focus:shadow-[2px_2px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5 transition-all text-sm font-bold"
              />
            </div>
            
            <div className="pt-4 space-y-4">
              <div className="flex items-start gap-3 p-4 bg-[#F5F3FF] border-2 border-dashed border-black rounded-2xl">
                <CheckCircle2 className="text-[#10B981] shrink-0 mt-0.5" size={18} />
                <p className="text-[10px] font-bold text-gray-700 leading-normal uppercase">
                  By initializing, you accept the global system governance and data sovereignty protocol.
                </p>
              </div>
              
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-16 bg-[#10B981] text-white text-lg font-bold border-2 border-black shadow-[6px_6px_0px_0px_#000000] hover:bg-[#059669] group active:shadow-[2px_2px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
              >
                {loading ? 'Initializing Core...' : (
                  <>
                    Deploy Identity <UserPlus className="ml-2 group-hover:rotate-12 transition-transform" size={24} />
                  </>
                )}
              </Button>
            </div>
          </form>

          <p className="text-center text-xs font-bold text-gray-700 mt-2">
            Identity already exists? <Link href="/login" className="text-[#06B6D4] hover:underline decoration-2 underline-offset-4 italic">Bypass to Login</Link>
          </p>
        </CardContent>
      </Card>

      <div className="mt-12 flex gap-8 text-[9px] font-bold text-gray-400 uppercase tracking-[0.3em]">
        <span>AES-512 Encrypted</span>
        <span>SLA 99.99%</span>
        <span>GDPR Compliant</span>
      </div>
    </div>
  );
}
