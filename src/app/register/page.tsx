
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
import { ShieldPlus, UserPlus, CheckCircle2 } from 'lucide-react';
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
      
      // Update profile
      await updateProfile(user, { displayName: name });
      
      // Create Firestore profile
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: name,
        createdAt: serverTimestamp(),
      });
      
      toast({
        title: "Registration Successful",
        description: "Welcome to Mistik workspace.",
      });
      
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-4">
      <Link href="/" className="mb-8 flex items-center gap-3 hover:opacity-90 transition-opacity">
        <div className="w-10 h-10 bg-[#10B981] border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center">
          <ShieldPlus className="text-white" size={24} strokeWidth={2.5} />
        </div>
        <span className="text-2xl font-headline font-bold tracking-tighter text-black">Mistik</span>
      </Link>

      <Card className="w-full max-w-md rounded-3xl border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000000] overflow-hidden">
        <CardHeader className="text-center pt-8 pb-4">
          <CardTitle className="text-3xl font-headline font-bold">New Node</CardTitle>
          <CardDescription className="text-xs font-bold text-gray-700 uppercase tracking-widest mt-1">
            Initialize your system identity
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-black">Operator Name</Label>
              <Input 
                type="text" 
                placeholder="Agent Zero" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 border-2 border-black shadow-[4px_4px_0px_0px_#000000] focus:shadow-[2px_2px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-black">Email Endpoint</Label>
              <Input 
                type="email" 
                placeholder="agent@mistik.io" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 border-2 border-black shadow-[4px_4px_0px_0px_#000000] focus:shadow-[2px_2px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-black">Secure Access Key</Label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 border-2 border-black shadow-[4px_4px_0px_0px_#000000] focus:shadow-[2px_2px_0px_0px_#000000] focus:translate-x-0.5 focus:translate-y-0.5"
              />
            </div>
            
            <div className="pt-2 space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="text-[#10B981] shrink-0 mt-0.5" size={14} />
                <p className="text-[10px] font-bold text-gray-600 leading-tight">
                  I agree to the System Governance & Data Sovereignty terms.
                </p>
              </div>
              
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-12 bg-[#10B981] text-white text-sm font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:bg-[#059669] group"
              >
                {loading ? 'Initializing Node...' : (
                  <>
                    Create Identity <UserPlus className="ml-2 group-hover:scale-110 transition-transform" size={18} />
                  </>
                )}
              </Button>
            </div>
          </form>

          <p className="text-center text-xs font-bold text-gray-700">
            Already have a node? <Link href="/login" className="text-[#06B6D4] hover:underline">Authorized Login</Link>
          </p>
        </CardContent>
      </Card>

      <div className="mt-8 flex gap-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
        <span>Uptime 99.9%</span>
        <span>AES-256 Encrypted</span>
        <span>GDPR Compliant</span>
      </div>
    </div>
  );
}
