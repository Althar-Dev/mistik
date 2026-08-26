
import { NextRequest, NextResponse } from 'next/server';

/**
 * Endpoint API untuk Webhook Telegram.
 * Digunakan untuk menerima pesan dari Telegram ke sistem Mistik.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Logika penanganan pesan masuk dari Telegram (Webhook)
    // Contoh: Menangani perintah /start atau /status
    console.log("Telegram Webhook Received:", body);

    return NextResponse.json({ 
      ok: true, 
      message: "Webhook received successfully" 
    });
  } catch (error) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ 
      ok: false, 
      error: 'Invalid request payload' 
    }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ 
    status: "active", 
    service: "Mistik Telegram API Handler" 
  });
}
