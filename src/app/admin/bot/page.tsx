
"use client";

import React, { useState, useEffect } from "react";
import { 
  Send, 
  MessageSquare, 
  ShieldAlert, 
  Zap, 
  Key, 
  UserPlus, 
  Loader2, 
  Save,
  PlayCircle,
  AlertTriangle,
  Globe,
  AtSign
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFirestore, useDoc, errorEmitter, FirestorePermissionError } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface BotSettings {
  telegramToken: string;
  botUsername: string;
  adminId: string;
  notifyNewUser: boolean;
  notifyLinkBlocked: boolean;
  notifyTrafficSpike: boolean;
}

export default function AdminBotPage() {
  const db = useFirestore();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [testLoading, setTestLoading] = useState(false);
  const [runLoading, setRunLoading] = useState(false);
  const [localSettings, setLocalSettings] = useState<BotSettings | null>(null);

  const settingsRef = React.useMemo(() => (db ? doc(db, "settings", "bot") : null), [db]);
  const { data: remoteSettings, loading: fetchLoading } = useDoc<BotSettings>(settingsRef);

  useEffect(() => {
    if (remoteSettings) {
      setLocalSettings(remoteSettings);
    } else if (!fetchLoading) {
      setLocalSettings({
        telegramToken: "",
        botUsername: "",
        adminId: "",
        notifyNewUser: true,
        notifyLinkBlocked: true,
        notifyTrafficSpike: false,
      });
    }
  }, [remoteSettings, fetchLoading]);

  const handleSave = async () => {
    if (!db || !localSettings) return;
    setLoading(true);

    const docRef = doc(db, "settings", "bot");
    setDoc(docRef, localSettings, { merge: true })
      .then(() => {
        toast({
          title: "Config Saved",
          description: "Telegram Bot integration settings updated successfully.",
        });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: "write",
          requestResourceData: localSettings,
        });
        errorEmitter.emit("permission-error", permissionError);
      })
      .finally(() => setLoading(false));
  };

  const handleRunBot = async () => {
    if (!localSettings?.telegramToken) {
      toast({
        variant: "destructive",
        title: "Token Diperlukan",
        description: "Harap masukkan Bot API Token dan simpan terlebih dahulu.",
      });
      return;
    }

    setRunLoading(true);
    try {
      const origin = window.location.origin;
      const webhookUrl = `${origin}/api/bot`;

      if (origin.includes("localhost")) {
        toast({
          variant: "destructive",
          title: "Localhost Terdeteksi",
          description: "Telegram tidak bisa mengirim webhook ke localhost. Gunakan URL publik Cloud Workstation Anda.",
        });
        setRunLoading(false);
        return;
      }

      const response = await fetch(`https://api.telegram.org/bot${localSettings.telegramToken}/setWebhook?url=${webhookUrl}`);
      const result = await response.json();

      if (result.ok) {
        toast({
          title: "Webhook Berhasil Diset",
          description: `Bot sekarang aktif di: ${webhookUrl}`,
        });
      } else {
        throw new Error(result.description || "Gagal mengatur webhook");
      }
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Gagal Menjalankan Bot",
        description: err.message || "Pastikan Token valid dan koneksi internet stabil.",
      });
    } finally {
      setRunLoading(false);
    }
  };

  const handleTestNotification = async () => {
    if (!localSettings?.telegramToken || !localSettings?.adminId) {
      toast({
        variant: "destructive",
        title: "Konfigurasi Belum Lengkap",
        description: "Harap masukkan Token Bot dan Admin ID terlebih dahulu.",
      });
      return;
    }

    setTestLoading(true);
    try {
      const response = await fetch(`https://api.telegram.org/bot${localSettings.telegramToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: localSettings.adminId,
          text: "🔔 *Mistik System Test*\n\nIntegrasi Telegram Bot berhasil! Anda akan menerima notifikasi sistem di sini.",
          parse_mode: 'Markdown'
        })
      });

      const result = await response.json();

      if (result.ok) {
        toast({
          title: "Test Berhasil",
          description: "Notifikasi percobaan telah dikirim ke Telegram Anda.",
        });
      } else {
        throw new Error(result.description || "Gagal mengirim pesan");
      }
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Test Gagal",
        description: err.message || "Pastikan Token dan Admin ID Anda valid.",
      });
    } finally {
      setTestLoading(false);
    }
  };

  if (fetchLoading || !localSettings) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-[#7C3AED]" size={32} />
      </div>
    );
  }

  const isLocalhost = typeof window !== 'undefined' && window.location.origin.includes("localhost");

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Telegram Bot Manager</h2>
          <p className="text-xs text-black font-bold">Kelola integrasi Telegram untuk notifikasi sistem dan peringatan keamanan.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            disabled={runLoading}
            onClick={handleRunBot}
            className="bg-[#7C3AED] text-white border-2 border-black shadow-[4px_4px_0px_0px_#000000] font-bold"
          >
            {runLoading ? <Loader2 className="animate-spin mr-2" size={18} /> : <PlayCircle className="mr-2" size={18} />}
            Run Bot
          </Button>
          <Button 
            disabled={loading}
            onClick={handleSave}
            className="bg-[#10B981] text-white border-2 border-black shadow-[4px_4px_0px_0px_#000000] font-bold"
          >
            {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : <Save className="mr-2" size={18} />}
            Save Config
          </Button>
        </div>
      </div>

      {isLocalhost && (
        <Alert variant="destructive" className="border-2 border-black shadow-[4px_4px_0px_0px_#000000] bg-white text-black">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle className="font-bold uppercase text-xs">Peringatan Environment</AlertTitle>
          <AlertDescription className="text-[10px] font-bold">
            Anda sedang mengakses via localhost. Telegram Bot (Webhook) tidak akan bekerja kecuali Anda menggunakan domain publik Cloud Workstation (HTTPS).
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* API Credentials */}
        <Card className="lg:col-span-1 border-2 border-black shadow-[5px_5px_0px_0px_#000000] rounded-2xl overflow-hidden">
          <CardHeader className="bg-[#F5F3FF] border-b-2 border-black">
            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase">
              <Key size={18} className="text-[#7C3AED]" /> API Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-wider">Bot API Token</Label>
              <Input 
                type="password"
                placeholder="123456789:ABCDEF..."
                value={localSettings.telegramToken}
                onChange={(e) => setLocalSettings({...localSettings, telegramToken: e.target.value})}
                className="border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-mono text-xs" 
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-wider">Bot Username (tanpa @)</Label>
              <div className="relative">
                <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <Input 
                  placeholder="MistikSystemBot"
                  value={localSettings.botUsername}
                  onChange={(e) => setLocalSettings({...localSettings, botUsername: e.target.value.replace('@', '')})}
                  className="pl-9 border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-mono text-xs" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-wider">Admin ID</Label>
              <Input 
                placeholder="-100123456789"
                value={localSettings.adminId}
                onChange={(e) => setLocalSettings({...localSettings, adminId: e.target.value})}
                className="border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-mono text-xs" 
              />
            </div>
            
            <div className="pt-2">
              <div className="p-3 bg-[#F5F3FF] border-2 border-black rounded-xl text-[9px] font-bold space-y-1">
                <div className="flex items-center gap-2 text-[#7C3AED]">
                  <Globe size={12} />
                  <span>WEBHOOK URL TARGET:</span>
                </div>
                <code className="block bg-white p-1.5 rounded border border-black/10 break-all">
                  {typeof window !== 'undefined' ? `${window.location.origin}/api/bot` : 'Loading...'}
                </code>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Triggers */}
        <Card className="lg:col-span-2 border-2 border-black shadow-[5px_5px_0px_0px_#000000] rounded-2xl overflow-hidden">
          <CardHeader className="bg-[#F5F3FF] border-b-2 border-black">
            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase">
              <MessageSquare size={18} className="text-[#06B6D4]" /> Notification Triggers
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] border border-black flex items-center justify-center">
                  <UserPlus size={16} className="text-[#7C3AED]" />
                </div>
                <div className="space-y-0.5">
                  <Label className="text-xs font-bold">New User Signup</Label>
                  <p className="text-[9px] text-gray-500 font-bold uppercase">Lapor user baru terdaftar</p>
                </div>
              </div>
              <Switch 
                checked={localSettings.notifyNewUser} 
                onCheckedChange={(checked) => setLocalSettings({...localSettings, notifyNewUser: checked})} 
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] border border-black flex items-center justify-center">
                  <ShieldAlert size={16} className="text-[#7C3AED]" />
                </div>
                <div className="space-y-0.5">
                  <Label className="text-xs font-bold">Domain Blocked</Label>
                  <p className="text-[9px] text-gray-500 font-bold uppercase">Peringatan domain terdeteksi</p>
                </div>
              </div>
              <Switch 
                checked={localSettings.notifyLinkBlocked} 
                onCheckedChange={(checked) => setLocalSettings({...localSettings, notifyLinkBlocked: checked})} 
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] border border-black flex items-center justify-center">
                  <Zap size={16} className="text-[#7C3AED]" />
                </div>
                <div className="space-y-0.5">
                  <Label className="text-xs font-bold">Traffic Spikes</Label>
                  <p className="text-[9px] text-gray-500 font-bold uppercase">Notifikasi lonjakan trafik</p>
                </div>
              </div>
              <Switch 
                checked={localSettings.notifyTrafficSpike} 
                onCheckedChange={(checked) => setLocalSettings({...localSettings, notifyTrafficSpike: checked})} 
              />
            </div>

            <div className="flex items-center justify-center p-4 border-2 border-dashed border-black/20 rounded-xl">
              <div className="text-center">
                <Button 
                  disabled={testLoading}
                  onClick={handleTestNotification}
                  variant="ghost" 
                  className="text-[10px] font-bold uppercase h-8 hover:bg-[#F5F3FF]"
                >
                  {testLoading ? <Loader2 className="animate-spin mr-2" size={12} /> : <Send size={12} className="mr-2" />}
                  Test Notification
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
