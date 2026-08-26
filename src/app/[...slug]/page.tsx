'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  limit, 
  doc, 
  updateDoc, 
  increment 
} from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Loader2, AlertCircle } from 'lucide-react';

export default function RedirectPage() {
  const params = useParams();
  const router = useRouter();
  const db = useFirestore();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function performRedirect() {
      if (!db || !params.slug) return;

      const slugArray = Array.isArray(params.slug) ? params.slug : [params.slug];
      const targetPath = `/${slugArray.join('/')}`;

      try {
        const q = query(
          collection(db, 'shortlinks'),
          where('path', '==', targetPath),
          limit(1)
        );

        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
          setError('Shortlink not found or has been removed.');
          return;
        }

        const linkDoc = querySnapshot.docs[0];
        const linkData = linkDoc.data();

        // Increment clicks in background
        const docRef = doc(db, 'shortlinks', linkDoc.id);
        updateDoc(docRef, {
          clicks: increment(1)
        }).catch(err => console.error("Failed to update clicks:", err));

        // Perform redirect
        window.location.replace(linkData.target);
      } catch (err) {
        console.error("Redirection error:", err);
        setError('An error occurred while trying to redirect you.');
      }
    }

    performRedirect();
  }, [db, params.slug]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-[#7C3AED] rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_#000000] flex items-center justify-center text-white mb-6">
          <AlertCircle size={32} />
        </div>
        <h1 className="text-2xl font-headline font-bold text-black mb-2">Oops! Path Invalid</h1>
        <p className="text-sm font-bold text-gray-600 max-w-md">{error}</p>
        <button 
          onClick={() => router.push('/')}
          className="mt-8 px-6 py-3 bg-[#06B6D4] text-black font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] rounded-xl hover:-translate-y-1 transition-all"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6">
      <div className="space-y-8 text-center animate-in fade-in duration-700">
        <div className="relative">
          {/* Box is now static and solid, only the icon inside spins */}
          <div className="w-24 h-24 bg-[#10B981] rounded-[2.5rem] border-2 border-black shadow-[8px_8px_0px_0px_#000000] flex items-center justify-center mx-auto transition-transform">
            <Loader2 className="text-white animate-spin-slow" size={48} />
          </div>
          
          {/* Subtle pulse ring behind the box */}
          <div className="absolute inset-0 w-24 h-24 bg-[#10B981]/20 rounded-[2.5rem] mx-auto animate-ping -z-10" />
        </div>
        
        <div className="space-y-3">
          <h2 className="text-2xl font-headline font-bold text-black uppercase tracking-tight">Redirecting you...</h2>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs font-bold text-gray-600">Mistik Logic Rotator is finding your destination.</p>
            <div className="w-48 h-1.5 bg-gray-200 border border-black rounded-full overflow-hidden mt-2">
              <div className="h-full bg-black animate-progress-indefinite w-1/3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
