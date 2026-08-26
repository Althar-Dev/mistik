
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
      const targetPath = `/${slugArray.join('/').toLowerCase()}`;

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
        const targets: string[] = linkData.targets || [linkData.target]; // Support legacy single target

        if (!targets || targets.length === 0) {
          setError('No target URLs defined for this link.');
          return;
        }

        // 1. Fetch blocked domains
        let blockedDomains: string[] = [];
        try {
          const res = await fetch('/data/data.txt');
          if (res.ok) {
            const text = await res.text();
            blockedDomains = text.split('\n')
              .map(d => d.trim().toLowerCase())
              .filter(Boolean);
          }
        } catch (e) {
          console.warn("Could not fetch blocklist, proceeding without check.");
        }

        // 2. Find valid target
        let finalUrl = '';
        for (const url of targets) {
          try {
            const domain = new URL(url).hostname.toLowerCase();
            if (!blockedDomains.includes(domain)) {
              finalUrl = url;
              break;
            }
          } catch (e) {
            // Invalid URL format, skip
            continue;
          }
        }

        if (!finalUrl) {
          setError('Path invalid: All destinations are currently restricted.');
          return;
        }

        // 3. Increment clicks
        const docRef = doc(db, 'shortlinks', linkDoc.id);
        updateDoc(docRef, {
          clicks: increment(1)
        }).catch(err => console.error("Failed to update clicks:", err));

        // 4. Perform redirect
        window.location.replace(finalUrl);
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
        <h1 className="text-2xl font-headline font-bold text-black mb-2">Oops!</h1>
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
          <div className="w-24 h-24 bg-[#10B981] rounded-[2.5rem] border-2 border-black shadow-[8px_8px_0px_0px_#000000] flex items-center justify-center mx-auto transition-transform">
            <Loader2 className="text-white animate-spin-slow" size={48} />
          </div>
        </div>
        
        <div className="space-y-3">
          <h2 className="text-2xl font-headline font-bold text-black uppercase tracking-tight">Processing...</h2>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs font-bold text-gray-600">Checking rotation logic and safety.</p>
            <div className="w-48 h-1.5 bg-gray-200 border border-black rounded-full overflow-hidden mt-2">
              <div className="h-full bg-black animate-progress-indefinite w-1/3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
