
'use client';

import React, { useState, useEffect, useMemo } from 'react';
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
import { useFirestore, useUser, useDoc, useCollection, errorEmitter, FirestorePermissionError } from '@/firebase';
import { collection, addDoc, updateDoc, doc, serverTimestamp, query, where, getDocs, limit } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Link2, Globe, Hash, ShieldAlert, Plus, Trash2, Pencil } from 'lucide-react';

interface CreateShortlinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: any; 
}

export function CreateShortlinkDialog({ open, onOpenChange, initialData }: CreateShortlinkDialogProps) {
  const [alias, setAlias] = useState('');
  const [path, setPath] = useState('');
  const [targets, setTargets] = useState<string[]>(['']);
  const [loading, setLoading] = useState(false);
  
  const { user, profile } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  // Fetch Global Pricing & Limits
  const settingsRef = useMemo(() => (db ? doc(db, "settings", "subscription") : null), [db]);
  const { data: settings } = useDoc<any>(settingsRef);

  // Fetch User's existing shortlinks count
  const linksQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(collection(db, "shortlinks"), where("userId", "==", user.uid));
  }, [db, user]);
  const { data: userLinks } = useCollection(linksQuery);

  const currentPlan = profile?.plan || 'Starter';
  const planLimits = settings?.plans?.[currentPlan] || { shortlinkLimit: '10', domainLimit: '2' };
  
  const shortlinkLimit = planLimits.shortlinkLimit === 'Unlimited' ? Infinity : parseInt(planLimits.shortlinkLimit);
  const domainLimit = planLimits.domainLimit === 'Unlimited' ? Infinity : parseInt(planLimits.domainLimit);

  const isPro = currentPlan === 'Pro' || currentPlan === 'Enterprise';
  const isEdit = !!initialData;

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        document.body.style.pointerEvents = 'auto';
        document.body.style.overflow = 'auto';
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (open && initialData) {
      setAlias(initialData.alias || '');
      setPath(initialData.path || '');
      setTargets(initialData.targets || ['']);
    } else if (open) {
      setAlias('');
      setPath('');
      setTargets(['']);
    }
  }, [open, initialData]);

  const generateRandomSlug = (length = 6) => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const addTarget = () => {
    if (targets.length < domainLimit) {
      setTargets([...targets, '']);
    } else {
      toast({
        variant: "destructive",
        title: "Limit Reached",
        description: `Your ${currentPlan} plan allows max ${domainLimit} target domains per link.`
      });
    }
  };

  const removeTarget = (index: number) => {
    if (targets.length > 1) {
      const newTargets = [...targets];
      newTargets.splice(index, 1);
      setTargets(newTargets);
    }
  };

  const updateTargetValue = (index: number, value: string) => {
    const newTargets = [...targets];
    newTargets[index] = value;
    setTargets(newTargets);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !user) return;

    // Check Shortlink Count Limit
    if (!isEdit && userLinks && userLinks.length >= shortlinkLimit) {
      toast({
        variant: "destructive",
        title: "Plan Limit Exceeded",
        description: `You have reached the maximum of ${shortlinkLimit} shortlinks allowed for your ${currentPlan} plan.`
      });
      return;
    }

    const validTargets = targets.filter(t => t.trim() !== '');
    if (validTargets.length === 0) {
      toast({ variant: "destructive", title: "Error", description: "At least one target URL is required." });
      return;
    }

    setLoading(true);

    try {
      let finalPathValue = path.trim().toLowerCase();
      if (!finalPathValue.startsWith('/')) {
        finalPathValue = `/${finalPathValue}`;
      }

      if (!isEdit || finalPathValue !== initialData.path) {
        if (!isPro && !isEdit) {
           finalPathValue = `/${generateRandomSlug()}`;
        }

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
            description: "This path is already taken. Try again.",
          });
          setLoading(false);
          return;
        }
      }

      const linkData = {
        alias,
        path: finalPathValue,
        targets: validTargets,
        userId: user.uid,
        updatedAt: serverTimestamp(),
      };

      if (isEdit) {
        const docRef = doc(db, 'shortlinks', initialData.id);
        updateDoc(docRef, linkData)
          .catch(async (err) => {
             const permissionError = new FirestorePermissionError({
               path: docRef.path,
               operation: 'update',
               requestResourceData: linkData
             });
             errorEmitter.emit('permission-error', permissionError);
          });
        
        toast({ title: "Link Updated", description: "Changes saved successfully." });
      } else {
        const newLink = {
          ...linkData,
          clicks: 0,
          status: 'Active',
          createdAt: serverTimestamp(),
        };
        await addDoc(collection(db, 'shortlinks'), newLink);
        toast({ title: "Shortlink Created", description: `Successfully created path: ${finalPathValue}` });
      }
      
      onOpenChange(false);
    } catch (error: any) {
      const permissionError = new FirestorePermissionError({
        path: 'shortlinks',
        operation: isEdit ? 'update' : 'create',
      });
      errorEmitter.emit('permission-error', permissionError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-[500px] border-2 border-black shadow-[8px_8px_0px_0px_#000000] rounded-2xl bg-white p-5 md:p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-xl md:text-2xl font-headline font-bold text-black flex items-center gap-2">
            {isEdit ? <Pencil className="text-[#7C3AED]" size={24} /> : <Link2 className="text-[#7C3AED]" size={24} />}
            {isEdit ? 'Edit Shortlink' : 'Create Shortlink'}
          </DialogTitle>
          <DialogDescription className="text-xs font-bold text-gray-600">
            {isEdit ? 'Update your rotation targets and alias.' : 'Configure rotation targets and path settings.'}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-5 py-4">
          <div className="space-y-2">
            <Label htmlFor="alias" className="text-[10px] md:text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Hash size={12} className="text-[#06B6D4]" /> Friendly Alias
            </Label>
            <Input 
              id="alias" 
              placeholder="e.g. Summer Campaign" 
              value={alias}
              onChange={(e) => setAlias(e.target.value)}
              required
              className="h-11 bg-white border-2 border-black text-xs font-bold"
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="path" className="text-[10px] md:text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Globe size={12} className="text-[#10B981]" /> Short Path
              </Label>
              {!isPro && (
                <div className="flex items-center gap-1 bg-[#F5F3FF] border border-black px-2 py-0.5 rounded-full">
                  <ShieldAlert size={10} className="text-[#7C3AED]" />
                  <span className="text-[8px] font-bold text-[#7C3AED] uppercase">Pro Feature</span>
                </div>
              )}
            </div>
            <div className={`relative ${!isPro ? 'opacity-60' : ''}`}>
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">/</span>
              <Input 
                id="path" 
                placeholder={isPro ? "custom-slug" : "Generated automatically..."}
                value={path.replace(/^\/+/, '')}
                onChange={(e) => setPath(e.target.value.toLowerCase())}
                disabled={!isPro}
                className="pl-6 h-11 bg-white border-2 border-black text-xs font-bold"
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label className="text-[10px] md:text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Link2 size={12} className="text-[#8B5CF6]" /> Target URLs ({targets.length}/{domainLimit})
              </Label>
              <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                onClick={addTarget}
                className="h-7 text-[10px] font-bold border-2 border-black shadow-[2px_2px_0px_0px_#000000]"
              >
                <Plus size={10} className="mr-1" /> Add URL
              </Button>
            </div>
            
            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
              {targets.map((url, index) => (
                <div key={index} className="flex gap-2">
                  <Input 
                    type="url"
                    placeholder="https://destination.com" 
                    value={url}
                    onChange={(e) => updateTargetValue(index, e.target.value)}
                    required
                    className="h-10 bg-white border-2 border-black text-xs font-bold flex-1"
                  />
                  {targets.length > 1 && (
                    <Button 
                      type="button" 
                      variant="destructive" 
                      size="icon" 
                      onClick={() => removeTarget(index)}
                      className="h-10 w-10 shrink-0 border-2 border-black shadow-[2px_2px_0px_0px_#000000]"
                    >
                      <Trash2 size={14} />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <DialogFooter className="pt-4">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-12 bg-[#06B6D4] text-black font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:bg-[#22d3ee] active:shadow-[1px_1px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
            >
              {loading ? (
                <Loader2 className="animate-spin mr-2" size={20} />
              ) : (
                isEdit ? "Update Rotation" : "Save & Active Rotation"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
