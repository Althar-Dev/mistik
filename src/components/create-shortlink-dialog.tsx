'use client';

import React, { useState } from 'react';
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
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface CreateShortlinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateShortlinkDialog({ open, onOpenChange }: CreateShortlinkDialogProps) {
  const [alias, setAlias] = useState('');
  const [path, setPath] = useState('');
  const [target, setTarget] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !user) return;

    setLoading(true);

    const newLink = {
      alias,
      path: path.startsWith('/') ? path : `/${path}`,
      target,
      userId: user.uid,
      clicks: 0,
      status: 'Active',
      createdAt: serverTimestamp(),
    };

    const collectionRef = collection(db, 'shortlinks');

    // Firestore mutation following the recommended non-blocking pattern
    addDoc(collectionRef, newLink)
      .then(() => {
        toast({
          title: "Shortlink Created",
          description: `Alias "${alias}" has been created successfully.`,
        });
        setAlias('');
        setPath('');
        setTarget('');
        setLoading(false);
        onOpenChange(false);
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: collectionRef.path,
          operation: 'create',
          requestResourceData: newLink,
        });
        errorEmitter.emit('permission-error', permissionError);
        setLoading(false);
      });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] border-2 border-black shadow-[8px_8px_0px_0px_#000000] rounded-2xl bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-headline font-bold text-black">Create New Shortlink</DialogTitle>
          <DialogDescription className="text-xs font-bold text-gray-600">
            Configure your logic rotation path and target destination.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="alias" className="text-xs font-bold uppercase text-black">Link Alias</Label>
            <Input 
              id="alias" 
              placeholder="e.g. Summer Campaign" 
              value={alias}
              onChange={(e) => setAlias(e.target.value)}
              required
              className="bg-white border-2 border-black"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="path" className="text-xs font-bold uppercase text-black">Short Path</Label>
            <Input 
              id="path" 
              placeholder="e.g. /promo-2024" 
              value={path}
              onChange={(e) => setPath(e.target.value)}
              required
              className="bg-white border-2 border-black"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="target" className="text-xs font-bold uppercase text-black">Target URL</Label>
            <Input 
              id="target" 
              type="url"
              placeholder="https://destination.com" 
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              required
              className="bg-white border-2 border-black"
            />
          </div>
          <DialogFooter className="pt-4">
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#06B6D4] text-black font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:bg-[#22d3ee] active:shadow-[1px_1px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
              Create Logic Path
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
