
import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

/**
 * Initialize Firebase for Server-side context
 */
function getDb() {
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  return getFirestore(app);
}

export async function POST(req: NextRequest) {
  try {
    const { linkId, domain, domains, alias } = await req.json();

    // Support both single 'domain' (legacy) and 'domains' array
    const blockedList: string[] = domains || (domain ? [domain] : []);

    if (!linkId || blockedList.length === 0) {
      return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }

    const db = getDb();
    
    // 1. Get Shortlink to find the owner
    const linkSnap = await getDoc(doc(db, 'shortlinks', linkId));
    if (!linkSnap.exists()) return NextResponse.json({ ok: false }, { status: 404 });
    const linkData = linkSnap.data();
    const userId = linkData.userId;

    // 2. Get User Profile to check Plan and Telegram ID
    const userSnap = await getDoc(doc(db, 'users', userId));
    if (!userSnap.exists()) return NextResponse.json({ ok: false }, { status: 404 });
    const userData = userSnap.data();

    const isPro = userData.plan === 'Pro' || userData.plan === 'Enterprise';
    const telegramId = userData.telegramId;

    if (!isPro || !telegramId) {
      return NextResponse.json({ ok: true, message: "User not eligible or no Telegram ID" });
    }

    // 3. Get Bot Settings
    const botSnap = await getDoc(doc(db, 'settings', 'bot'));
    if (!botSnap.exists()) return NextResponse.json({ ok: false }, { status: 404 });
    const botData = botSnap.data();

    if (!botData.telegramToken || !botData.notifyLinkBlocked) {
      return NextResponse.json({ ok: true, message: "Notifications disabled in settings" });
    }

    // 4. Send Notification with multiple domains list
    const domainCount = blockedList.length;
    const domainText = blockedList.map(d => `• \`${d}\``).join('\n');

    const message = `⚠️ *DETEKSI ${domainCount} DOMAIN TERBLOKIR*\n\n` +
                    `Link: *${alias || linkData.alias || 'Tanpa Nama'}*\n` +
                    `Path: \`${linkData.path}\`\n` +
                    `Domain Bermasalah:\n${domainText}\n\n` +
                    `💡 _Saran: Segera ganti domain pelor tersebut di panel dashboard untuk mengamankan trafik._`;

    const response = await fetch(`https://api.telegram.org/bot${botData.telegramToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: telegramId,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    const result = await response.json();
    return NextResponse.json({ ok: result.ok });

  } catch (error: any) {
    console.error("Notification Error:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}
