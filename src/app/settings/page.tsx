
"use client";

import { useState, useEffect, useMemo } from "react";
import {
  User,
  Key,
  Shield,
  Save,
  RefreshCw,
  Copy,
  Bell,
  MessageSquare,
  ShieldAlert,
  Zap,
  Info,
  ExternalLink,
  Loader2,
  ChevronRight
} from "lucide-react";
import { useUser, useFirestore, useDoc, errorEmitter, FirestorePermissionError } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { user, profile } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Local states for notifications
  const [telegramId, setTelegramId] = useState("");
  const [displayName, setDisplayName] = useState("");

  const botSettingsRef = useMemo(() => (db ? doc(db, "settings", "bot") : null), [db]);
  const { data: botSettings } = useDoc<any>(botSettingsRef);

  useEffect(() => {
    if (profile) {
      setTelegramId(profile.telegramId || "");
      setDisplayName(profile.displayName || "");
    }
  }, [profile]);

  if (!user) return null;

  const currentPlan = profile?.plan || "Starter";
  const isPro = currentPlan === "Pro" || currentPlan === "Enterprise";

  const generateApiKey = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = 'msk_live_';
    for (let i = 0; i < 24; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSaveGeneral = async () => {
    if (!db || !user) return;
    setIsSaving(true);
    const userRef = doc(db, 'users', user.uid);
    
    updateDoc(userRef, { displayName })
      .then(() => {
        toast({ title: "Success", description: "Profile updated successfully." });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: 'update',
          requestResourceData: { displayName }
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => setIsSaving(false));
  };

  const handleSaveNotifications = async () => {
    if (!db || !user) return;
    if (!isPro) {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Telegram notifications are available for Pro and Enterprise plans only."
      });
      return;
    }

    setIsSaving(true);
    const userRef = doc(db, 'users', user.uid);
    
    updateDoc(userRef, { telegramId })
      .then(() => {
        toast({ title: "Success", description: "Telegram integration updated." });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: 'update',
          requestResourceData: { telegramId }
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => setIsSaving(false));
  };

  const handleRegenerateKey = async () => {
    if (!db || !user) return;
    
    setIsRegenerating(true);
    const newKey = generateApiKey();
    const userRef = doc(db, 'users', user.uid);

    updateDoc(userRef, { apiKey: newKey })
      .then(() => {
        toast({
          title: "API Key Regenerated",
          description: "Your secret key has been updated successfully.",
        });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: userRef.path,
          operation: 'update',
          requestResourceData: { apiKey: newKey }
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => {
        setIsRegenerating(false);
      });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "API Key copied to clipboard.",
    });
  };

  const handleOpenBot = () => {
    if (botSettings?.botUsername) {
      window.open(`https://t.me/${botSettings.botUsername.replace('@', '')}`, '_blank');
    } else {
      toast({
        variant: "destructive",
        title: "Bot Belum Dikonfigurasi",
        description: "Bot Telegram belum dikonfigurasi oleh Administrator.",
      });
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Settings</h2>
          <p className="text-xs text-black font-bold">Configure your Mistik environment and system preferences.</p>
        </div>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-white border-2 border-black p-1 mb-6 shadow-[3px_3px_0px_0px_#000000]">
          <TabsTrigger value="general" className="text-xs font-bold px-4">General</TabsTrigger>
          <TabsTrigger value="api" className="text-xs font-bold px-4">API Keys</TabsTrigger>
          <TabsTrigger value="security" className="text-xs font-bold px-4">Security</TabsTrigger>
          <TabsTrigger value="notifications" className="text-xs font-bold px-4">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6 animate-in fade-in duration-300">
          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
            <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
              <div className="flex items-center gap-2">
                <User size={16} className="text-black" />
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Profile settings</CardTitle>
              </div>
              <CardDescription className="text-xs font-bold text-gray-700">Manage your account identity and email</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-black uppercase tracking-wider">Display Name</Label>
                  <Input 
                    value={displayName} 
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your Name" 
                    className="h-10 text-xs bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000000]" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-black uppercase tracking-wider">Email Address</Label>
                  <Input 
                    value={user.email || ""} 
                    readOnly 
                    className="h-10 text-xs bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_#000000]" 
                  />
                </div>
              </div>
              <Button 
                onClick={handleSaveGeneral} 
                disabled={isSaving}
                className="bg-[#06B6D4] text-black border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold text-xs"
              >
                {isSaving ? <Loader2 className="animate-spin mr-2" size={14} /> : <Save size={14} className="mr-2" />}
                Save General Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-6 animate-in fade-in duration-300">
          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
            <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
              <div className="flex items-center gap-2">
                <Key size={16} className="text-black" />
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">API Management</CardTitle>
              </div>
              <CardDescription className="text-xs font-bold text-gray-700">Generate keys for external integrations</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-black uppercase tracking-wider">Production Key</Label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input 
                    value={profile?.apiKey || "Click regenerate to create a key..."} 
                    readOnly 
                    className="h-11 text-xs bg-gray-100 font-mono border-2 border-black shadow-[2px_2px_0px_0px_#000000] flex-1" 
                  />
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => profile?.apiKey && copyToClipboard(profile.apiKey)}
                      className="h-11 w-11 border-2 border-black shadow-[2px_2px_0px_0px_#000000] bg-white"
                    >
                      <Copy size={16} />
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={handleRegenerateKey}
                      disabled={isRegenerating}
                      className="h-11 px-4 text-xs font-bold border-2 border-black shadow-[2px_2px_0px_0px_#000000] bg-[#7C3AED] text-white hover:bg-[#6d28d9]"
                    >
                      {isRegenerating ? <RefreshCw size={14} className="animate-spin mr-2" /> : <RefreshCw size={14} className="mr-2" />}
                      Regenerate
                    </Button>
                  </div>
                </div>
                <p className="text-[10px] font-bold text-gray-500 mt-2 uppercase tracking-tight">
                  Warning: Regenerating your API Key will break any current integrations using the old key.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6 animate-in fade-in duration-300">
          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
            <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-black" />
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Access Control</CardTitle>
              </div>
              <CardDescription className="text-xs font-bold text-gray-700">Secure your workspace with enhanced protection</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#F5F3FF] rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000000]">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-black">Two-Factor Authentication</p>
                  <p className="text-[10px] text-gray-700 font-bold uppercase">Require a mobile code in addition to your password.</p>
                </div>
                <Button variant="outline" size="sm" className="text-xs font-bold h-9 border-2 border-black bg-[#10B981] text-white shadow-[2px_2px_0px_0px_#000000]">Enable</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6 animate-in fade-in duration-300">
          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
            <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
              <div className="flex items-center gap-2">
                <Bell size={16} className="text-black" />
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Notification Channels</CardTitle>
              </div>
              <CardDescription className="text-xs font-bold text-gray-700">Connect external services for real-time monitoring alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              
              {!isPro && (
                <div className="p-4 bg-[#F5F3FF] border-2 border-black rounded-2xl flex items-start gap-3 shadow-[4px_4px_0px_0px_#000000]">
                  <div className="p-1.5 bg-[#7C3AED] rounded-lg text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                    <Zap size={16} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-black uppercase">Fitur Terkunci</p>
                    <p className="text-[10px] font-bold text-gray-600 leading-relaxed">
                      Integrasi Telegram Bot hanya tersedia untuk pengguna paket <span className="text-[#7C3AED]">Pro</span> dan <span className="text-[#7C3AED]">Enterprise</span>. 
                      Upgrade plan Anda untuk mulai menerima notifikasi monitoring langsung ke HP Anda.
                    </p>
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-[10px] font-bold text-[#7C3AED] uppercase"
                      onClick={() => window.location.href = '/subscription'}
                    >
                      Upgrade Sekarang <ChevronRight size={10} className="ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              <div className={cn("space-y-4", !isPro && "opacity-50 pointer-events-none")}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 bg-white border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000000]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#06B6D4] rounded-xl flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_0px_#000000] text-black">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-black uppercase">Telegram Integration</h4>
                      <p className="text-[9px] font-bold text-gray-500 uppercase">Terima notifikasi uptime dan blokir domain.</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                    <div className="space-y-1 flex-1 sm:w-48">
                      <Label className="text-[9px] font-bold uppercase text-gray-500">Telegram User ID</Label>
                      <Input 
                        placeholder="12345678" 
                        value={telegramId}
                        onChange={(e) => setTelegramId(e.target.value)}
                        className="h-9 text-xs border-2 border-black shadow-[2px_2px_0px_0px_#000000] font-mono"
                      />
                    </div>
                    <Button 
                      onClick={handleSaveNotifications}
                      disabled={isSaving}
                      className="bg-[#10B981] text-white border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-bold text-xs h-9 mt-auto"
                    >
                      {isSaving ? <Loader2 className="animate-spin mr-2" size={12} /> : "Connect"}
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 border-2 border-dashed border-black/20 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-[#06B6D4]">
                    <Info size={14} />
                    <span className="text-[10px] font-bold uppercase">Instruksi Cara Menghubungkan</span>
                  </div>
                  <ol className="text-[9px] font-bold text-gray-600 space-y-1 list-decimal list-inside uppercase">
                    <li>Buka Telegram dan cari bot resmi sistem kami.</li>
                    <li>Klik tombol 'Start' atau ketik /start di chat bot.</li>
                    <li>Dapatkan ID Telegram Anda (biasanya bot akan membalas dengan ID Anda).</li>
                    <li>Masukkan ID tersebut di kolom di atas dan simpan.</li>
                  </ol>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleOpenBot}
                    className="h-7 text-[9px] font-bold uppercase border border-black/20 hover:border-black"
                  >
                    <ExternalLink size={10} className="mr-2" /> Buka Telegram Bot
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
