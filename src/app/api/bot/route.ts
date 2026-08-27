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
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const origin = req.nextUrl.origin;
    
    console.log("Telegram Webhook received:", JSON.stringify(body));
    
    // Pastikan ini adalah pesan teks
    if (!body.message || !body.message.text) {
      return NextResponse.json({ ok: true });
    }

    const chatId = body.message.chat.id;
    const text = body.message.text.toLowerCase();

    // Logika perintah /start
    if (text.startsWith('/start')) {
      const db = getDb();
      const settingsRef = doc(db, 'settings', 'bot');
      const settingsSnap = await getDoc(settingsRef);
      
      if (!settingsSnap.exists()) {
        console.error("Bot settings not found in Firestore.");
        return NextResponse.json({ ok: false, error: "Settings not found" }, { status: 404 });
      }

      const { telegramToken, adminId } = settingsSnap.data();

      if (!telegramToken) {
        console.error("Telegram Token is missing in Firestore settings.");
        return NextResponse.json({ ok: false, error: "Token missing" }, { status: 400 });
      }

      const isAdmin = adminId && String(chatId) === String(adminId);

      // Siapkan Inline Keyboard
      const inlineKeyboard = {
        inline_keyboard: [
          [
            { text: '➕ New Shortlink', url: `${origin}/dashboard` },
            { text: '📋 List Link', url: `${origin}/shortlinks` }
          ],
          [
            { text: '🔍 Check Domain', url: `${origin}/check-domain` },
            { text: '✏️ Edit Shortlink', url: `${origin}/shortlinks` }
          ]
        ]
      };

      // Kirim pesan balasan ke Telegram dengan Tombol
      const response = await fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: `👋 *Halo dari Mistik System!*\n\nSaya adalah asisten pintar untuk infrastruktur rotasi domain Anda.\n\n👤 *Status:* ${isAdmin ? "🛡️ Administrator" : "Member"}\n\nSilakan gunakan menu di bawah untuk mengelola aset Anda:`,
          parse_mode: 'Markdown',
          reply_markup: inlineKeyboard
        })
      });

      const result = await response.json();
      if (!result.ok) {
        console.error("Telegram sendMessage failed:", result.description);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    console.error("Webhook Internal Error:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ 
    status: "active", 
    service: "Mistik Telegram Bot API",
    webhook_target: "/api/bot"
  });
}
