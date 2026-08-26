
import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

/**
 * Inisialisasi Firebase untuk lingkungan Server (Route Handler)
 */
function getDb() {
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  return getFirestore(app);
}

/**
 * Endpoint API untuk Webhook Telegram.
 * Menangani perintah bot seperti /start.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Pastikan ini adalah pesan teks
    if (!body.message || !body.message.text) {
      return NextResponse.json({ ok: true });
    }

    const chatId = body.message.chat.id;
    const text = body.message.text.toLowerCase();

    // Logika perintah /start
    if (text === '/start') {
      const db = getDb();
      const settingsRef = doc(db, 'settings', 'bot');
      const settingsSnap = await getDoc(settingsRef);
      
      if (!settingsSnap.exists()) {
        console.error("Bot settings not found in Firestore.");
        return NextResponse.json({ ok: false, error: "Settings not found" }, { status: 404 });
      }

      const { telegramToken, adminId } = settingsSnap.data();

      if (!telegramToken) {
        console.error("Telegram Token is missing.");
        return NextResponse.json({ ok: false, error: "Token missing" }, { status: 400 });
      }

      // Kirim pesan balasan ke Telegram
      // Kita membalas ke chatId pengirim, tapi kita bisa mengecek apakah pengirim adalah adminId jika diperlukan
      const response = await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: `👋 *Selamat Datang di Mistik System Bot!*\n\nSaya adalah asisten notifikasi untuk infrastruktur rotasi domain Anda. Anda akan menerima pembaruan sistem dan peringatan keamanan di sini.\n\n${adminId && String(chatId) === String(adminId) ? "🛡️ *Status: Administrator Terverifikasi*" : ""}\n\nGunakan panel admin untuk mengonfigurasi notifikasi spesifik.`,
          parse_mode: 'Markdown'
        })
      });

      const result = await response.json();
      if (!result.ok) {
        console.error("Failed to send Telegram message:", result.description);
      }
    }

    return NextResponse.json({ 
      ok: true, 
      message: "Webhook processed" 
    });
  } catch (error: any) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ 
      ok: false, 
      error: error.message || 'Invalid request' 
    }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ 
    status: "active", 
    service: "Mistik Telegram API Handler",
    commands: ["/start"]
  });
}
