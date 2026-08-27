import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  doc, 
  getDoc, 
  collection, 
  query, 
  where, 
  getDocs, 
  limit, 
  addDoc, 
  deleteDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';
import fs from 'fs';
import path from 'path';

function getDb() {
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  return getFirestore(app);
}

async function sendTelegramMessage(token: string, chatId: number, text: string, replyMarkup?: any) {
  return fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: text,
      parse_mode: 'Markdown',
      reply_markup: replyMarkup
    })
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    if (!body.message || !body.message.text) return NextResponse.json({ ok: true });

    const chatId = body.message.chat.id;
    const rawText = body.message.text;
    const command = rawText.split(' ')[0].toLowerCase();
    const args = rawText.split(' ').slice(1).filter(Boolean);

    const db = getDb();
    
    // 1. Get Bot Settings
    const settingsSnap = await getDoc(doc(db, 'settings', 'bot'));
    if (!settingsSnap.exists()) return NextResponse.json({ ok: false }, { status: 404 });
    const { telegramToken } = settingsSnap.data();

    // 2. Identify User by Telegram ID
    const usersQuery = query(collection(db, 'users'), where('telegramId', '==', String(chatId)), limit(1));
    const userSnap = await getDocs(usersQuery);
    
    if (userSnap.empty && !command.startsWith('/start')) {
      await sendTelegramMessage(telegramToken, chatId, "❌ *Akses Ditolak*\n\nTelegram ID Anda belum terhubung. Silakan buka *Dashboard > Settings > Notifications* dan masukkan ID: `" + chatId + "`");
      return NextResponse.json({ ok: true });
    }

    const userData = userSnap.empty ? null : { ...userSnap.docs[0].data(), id: userSnap.docs[0].id } as any;
    const isPro = userData && (userData.plan === 'Pro' || userData.plan === 'Enterprise');

    // 3. Command Handler
    switch (command) {
      case '/start':
      case '/start@botusername':
        const statusEmoji = userData?.plan === 'Enterprise' ? '💎' : userData?.plan === 'Pro' ? '🛡️' : '👤';
        const statusLabel = userData ? `${statusEmoji} ${userData.plan}` : '❓ Belum Terhubung';
        
        const welcomeMsg = `👋 *Mistik Bot Aktif*\n\n` +
          `Gunakan perintah berikut:\n` +
          `📋 /list - Daftar shortlink Anda\n` +
          `🔍 /check <domain1> <domain2> ... - Cek batch domain\n` +
          `➕ /new <alias> <path> <target1> <target2> ... - Buat link baru (batch)\n` +
          `🗑️ /delete <path> - Hapus shortlink\n\n` +
          `Status: *${statusLabel}*`;
        await sendTelegramMessage(telegramToken, chatId, welcomeMsg);
        break;

      case '/list':
        const linksQuery = query(collection(db, 'shortlinks'), where('userId', '==', userData?.uid));
        const linksSnap = await getDocs(linksQuery);
        if (linksSnap.empty) {
          await sendTelegramMessage(telegramToken, chatId, "📭 Anda belum memiliki shortlink.");
        } else {
          let listMsg = "📋 *Daftar Shortlink Anda:*\n\n";
          linksSnap.docs.forEach(d => {
            const data = d.data();
            const targetCount = data.targets ? data.targets.length : 1;
            listMsg += `🔗 *${data.alias}*\nPath: \`${data.path}\`\nClicks: ${data.clicks || 0}\nTargets: ${targetCount}\n\n`;
          });
          await sendTelegramMessage(telegramToken, chatId, listMsg);
        }
        break;

      case '/check':
        if (args.length === 0) {
          await sendTelegramMessage(telegramToken, chatId, "📌 Format: `/check domain1.com domain2.com ...` ");
          break;
        }
        
        try {
          // Robust local file reading on the server side in Next.js
          const filePath = path.join(process.cwd(), 'public', 'data', 'data.txt');
          let blocklistText = '';
          
          if (fs.existsSync(filePath)) {
            blocklistText = fs.readFileSync(filePath, 'utf8');
          }

          const blockedDomains = blocklistText.split('\n')
            .map(d => d.trim().toLowerCase())
            .filter(Boolean);

          let resultsMsg = "🔍 *Hasil Cek Batch Domain:*\n\n";
          
          for (const domain of args) {
            const cleanDomain = domain.toLowerCase().replace(/,/g, '').trim();
            if (!cleanDomain) continue;
            
            const isBlocked = blockedDomains.includes(cleanDomain);
            const status = isBlocked ? "🔴 *TERBLOKIR*" : "🟢 *AMAN*";
            resultsMsg += `${status} \`${cleanDomain}\`\n`;
          }
          
          await sendTelegramMessage(telegramToken, chatId, resultsMsg);
        } catch (e) {
          await sendTelegramMessage(telegramToken, chatId, "⚠️ Gagal mengambil data blocklist.");
        }
        break;

      case '/new':
        if (!isPro) {
          await sendTelegramMessage(telegramToken, chatId, "🔒 Fitur /new hanya tersedia untuk paket *Pro* ke atas.");
          break;
        }
        if (args.length < 3) {
          await sendTelegramMessage(telegramToken, chatId, "📌 Format: `/new <alias> <path> <target1> <target2> ...`\nContoh: `/new Iklan1 /promo1 https://google.com https://bing.com` ");
          break;
        }
        
        const alias = args[0];
        const newPath = args[1];
        const targets = args.slice(2);
        const finalPath = newPath.startsWith('/') ? newPath : `/${newPath}`;
        
        await addDoc(collection(db, 'shortlinks'), {
          alias,
          path: finalPath.toLowerCase(),
          targets: targets,
          userId: userData?.uid,
          clicks: 0,
          status: 'Active',
          createdAt: serverTimestamp()
        });
        
        const targetsList = targets.map(t => `• \`${t}\``).join('\n');
        await sendTelegramMessage(telegramToken, chatId, `✅ *Shortlink Berhasil Dibuat!*\n\nAlias: ${alias}\nPath: \`${finalPath}\`\nTargets:\n${targetsList}`);
        break;

      case '/delete':
        if (args.length === 0) {
          await sendTelegramMessage(telegramToken, chatId, "📌 Format: `/delete /path` ");
          break;
        }
        const pathToDelete = args[0].startsWith('/') ? args[0] : `/${args[0]}`;
        const delQuery = query(collection(db, 'shortlinks'), where('userId', '==', userData?.uid), where('path', '==', pathToDelete.toLowerCase()), limit(1));
        const delSnap = await getDocs(delQuery);
        
        if (delSnap.empty) {
          await sendTelegramMessage(telegramToken, chatId, `❌ Shortlink dengan path \`${pathToDelete}\` tidak ditemukan.`);
        } else {
          await deleteDoc(doc(db, 'shortlinks', delSnap.docs[0].id));
          await sendTelegramMessage(telegramToken, chatId, `🗑️ Shortlink \`${pathToDelete}\` telah dihapus.`);
        }
        break;

      default:
        await sendTelegramMessage(telegramToken, chatId, "❓ Perintah tidak dikenal. Ketik /start untuk bantuan.");
    }

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    console.error("Bot Error:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ status: "active", service: "Interactive Telegram Bot" });
}