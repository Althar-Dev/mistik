'use client';

import React, { useState, useEffect } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFirestore, useUser, errorEmitter, FirestorePermissionError } from '@/firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, limit } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Link2, Globe, Hash, ShieldAlert, AlertCircle } from 'lucide-react';

interface CreateShortlinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateShortlinkDialog({ open, onOpenChange }: CreateShortlinkDialogProps) {
  const [alias, setAlias] = useState('');
  const [path, setPath] = useState('');
  const [target, setTarget] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { user, profile } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  const isPro = profile?.plan === 'Pro' || profile?.plan === 'Enterprise';

  useEffect(() => {
    if (open && !isPro) {
      setPath('');
    }
  }, [open, isPro]);

  // Helper to generate a random alphanumeric slug
  const generateRandomSlug = (length = 6) => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !user) return;

    setLoading(true);

    try {
      // Determine final path and force to lowercase
      let finalPathValue = '';
      if (isPro) {
        const cleanPath = path.trim().replace(/^\/+/, '').toLowerCase();
        if (!cleanPath) {
          toast({ variant: "destructive", title: "Invalid Path", description: "Path cannot be empty for Pro users." });
          setLoading(false);
          return;
        }
        finalPathValue = `/${cleanPath}`;
      } else {
        finalPathValue = `/${generateRandomSlug()}`;
      }

      // 1. Check for uniqueness
      const q = query(
        collection(db, 'shortlinks'),
        where('path', '==', finalPathValue),
        limit(1)
      );
      
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        toast({
          variant: "destructive",
          title: "Path Already Exists",
          description: isPro 
            ? "This path is already taken. Please choose another one." 
            : "System collision detected. Please try again.",
        });
        setLoading(false);
        return;
      }

      // 2. Create the link
      const newLink = {
        alias,
        path: finalPathValue,
        target,
        userId: user.uid,
        clicks: 0,
        status: 'Active',
        createdAt: serverTimestamp(),
      };

      const collectionRef = collection(db, 'shortlinks');

      await addDoc(collectionRef, newLink);

      toast({
        title: "Shortlink Created",
        description: `Successfully created path: ${finalPathValue}`,
      });
      
      // Reset form
      setAlias('');
      setPath('');
      setTarget('');
      onOpenChange(false);
    } catch (error: any) {
      console.error("Error creating shortlink:", error);
      
      const permissionError = new FirestorePermissionError({
        path: 'shortlinks',
        operation: 'create',
      });
      errorEmitter.emit('permission-error', permissionError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[92vw] max-w-[425px] border-2 border-black shadow-[8px_8px_0px_0px_#000000] rounded-2xl bg-white p-5 md:p-6 overflow-hidden">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-xl md:text-2xl font-headline font-bold text-black flex items-center gap-2">
            <Link2 className="text-[#7C3AED]" size={24} />
            Create Shortlink
          </DialogTitle>
          <DialogDescription className="text-xs font-bold text-gray-600 leading-relaxed">
            Configure your logic rotation path and target destination.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-5 py-4">
          <div className="space-y-2">
            <Label htmlFor="alias" className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-black flex items-center gap-1.5">
              <Hash size={12} className="text-[#06B6D4]" /> Friendly Alias
            </Label>
            <Input 
              id="alias" 
              placeholder="e.g. Summer Promo" 
              value={alias}
              onChange={(e) => setAlias(e.target.value)}
              required
              className="h-11 md:h-12 bg-white border-2 border-black text-xs md:text-sm font-bold"
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="path" className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-black flex items-center gap-1.5">
                <Globe size={12} className="text-[#10B981]" /> Short Path
              </Label>
              {!isPro && (
                <div className="flex items-center gap-1 bg-[#F5F3FF] border border-black px-2 py-0.5 rounded-full">
                  <ShieldAlert size={10} className="text-[#7C3AED]" />
                  <span className="text-[8px] font-bold text-[#7C3AED] uppercase">Pro Feature</span>
                </div>
              )}
            </div>
            <div className={`relative group ${!isPro ? 'opacity-60' : ''}`}>
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs md:text-sm">/</span>
              <Input 
                id="path" 
                placeholder={isPro ? "summer-24" : "Generated automatically..."}
                value={isPro ? path.replace(/^\/+/, '') : ''}
                onChange={(e) => setPath(e.target.value)}
                disabled={!isPro}
                required={isPro}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
                className={`pl-6 h-11 md:h-12 bg-white border-2 border-black text-xs md:text-sm font-bold ${!isPro ? 'cursor-not-allowed' : ''}`}
              />
            </div>
            {!isPro && (
              <p className="text-[9px] font-bold text-[#7C3AED] mt-1 flex items-center gap-1">
                <AlertCircle size={10} /> Upgrade to Pro to use custom short paths.
              </p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="target" className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-black flex items-center gap-1.5">
              <Link2 size={12} className="text-[#8B5CF6]" /> Target URL
            </Label>
            <Input 
              id="target" 
              type="url"
              placeholder="https://your-destination.com" 
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              required
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck="false"
              className="h-11 md:h-12 bg-white border-2 border-black text-xs md:text-sm font-bold"
            />
          </div>
          
          <DialogFooter className="pt-2 sm:pt-4">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-12 md:h-14 bg-[#06B6D4] text-black font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:bg-[#22d3ee] active:shadow-[1px_1px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all text-sm md:text-base"
            >
              {loading ? (
                <Loader2 className="animate-spin mr-2" size={20} />
              ) : (
                "Create Logic Path"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}