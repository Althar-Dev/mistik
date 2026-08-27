'use client';

import { useEffect, useState, useRef } from 'react';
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
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function RedirectPage() {
  const params = useParams();
  const router = useRouter();
  const db = useFirestore();
  const [error, setError] = useState<string | null>(null);
  const hasExecuted = useRef(false);

  useEffect(() => {
    async function performRedirect() {
      // Ensure only runs once and db is ready
      if (!db || !params.slug || hasExecuted.current) return;
      hasExecuted.current = true;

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
          setError('Shortlink tidak ditemukan atau telah dihapus.');
          return;
        }

        const linkDoc = querySnapshot.docs[0];
        const linkData = linkDoc.data();
        const targets: string[] = linkData.targets || [linkData.target];

        if (!targets || targets.length === 0) {
          setError('Tidak ada URL tujuan yang dikonfigurasi.');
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

        // 2. Find valid target & collect ALL blocked domains
        let finalUrl = '';
        const foundBlockedDomains = new Set<string>();

        for (const url of targets) {
          try {
            const domain = new URL(url).hostname.toLowerCase();
            if (blockedDomains.includes(domain)) {
              foundBlockedDomains.add(domain);
              continue;
            }
            if (!finalUrl) finalUrl = url;
          } catch (e) {
            continue;
          }
        }

        // Notify user if any blocked domains were found
        if (foundBlockedDomains.size > 0) {
          fetch('/api/notify-blocked', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              linkId: linkDoc.id,
              domains: Array.from(foundBlockedDomains),
              alias: linkData.alias
            }),
            keepalive: true
          }).catch(err => console.error("Notification trigger failed", err));
        }

        if (!finalUrl) {
          setError('Akses Dibatasi: Semua domain tujuan saat ini terblokir.');
          return;
        }

        // 3. Increment clicks - Di halaman redirect kita WAJIB await agar data tersimpan sebelum pindah halaman
        const docRef = doc(db, 'shortlinks', linkDoc.id);
        try {
          await updateDoc(docRef, {
            clicks: increment(1)
          });
        } catch (err) {
          const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'update',
            requestResourceData: { clicks: 'increment' }
          });
          errorEmitter.emit('permission-error', permissionError);
          // Tetap lanjut redirect meskipun gagal increment agar user tidak terhambat
        }

        // 4. Perform redirect
        window.location.replace(finalUrl);
      } catch (err) {
        console.error("Redirection error:", err);
        setError('Terjadi kesalahan saat memproses pengalihan Anda.');
      }
    }

    performRedirect();
  }, [db, params.slug]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6 text-center text-black font-body">
        <div className="w-16 h-16 bg-[#7C3AED] rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_#000000] flex items-center justify-center text-white mb-6">
          <AlertCircle size={32} />
        </div>
        <h1 className="text-2xl font-headline font-bold text-black mb-2 uppercase">Akses Ditolak</h1>
        <p className="text-sm font-bold text-gray-700 max-w-md">{error}</p>
        <button 
          onClick={() => router.push('/')}
          className="mt-8 px-6 py-3 bg-[#06B6D4] text-black font-bold border-2 border-black shadow-[4px_4px_0px_0px_#000000] rounded-xl hover:-translate-y-1 transition-all active:translate-y-0.5 active:shadow-none"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex flex-col items-center justify-center p-6 text-black font-body">
      <div className="space-y-8 text-center animate-in fade-in duration-700">
        <div className="relative">
          <div className="w-24 h-24 bg-[#10B981] rounded-[2.5rem] border-2 border-black shadow-[8px_8px_0px_0px_#000000] flex items-center justify-center mx-auto">
            <Loader2 className="text-white animate-spin" size={48} />
          </div>
        </div>
        
        <div className="space-y-3">
          <h2 className="text-2xl font-headline font-bold uppercase tracking-tight">Memproses Link...</h2>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs font-bold text-gray-600">Menghitung trafik dan mengecek validitas domain.</p>
            <div className="w-48 h-2 bg-white border-2 border-black rounded-full overflow-hidden mt-2">
              <div className="h-full bg-black animate-progress-indefinite w-1/3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}