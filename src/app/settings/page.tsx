
"use client";

import { useState } from "react";
import {
  User,
  Key,
  Shield,
  Save,
  RefreshCw,
  Copy
} from "lucide-react";
import { useUser, useFirestore, errorEmitter, FirestorePermissionError } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { user, profile } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isRegenerating, setIsRegenerating] = useState(false);

  if (!user) return null;

  const generateApiKey = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = 'msk_live_';
    for (let i = 0; i < 24; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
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

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight">Settings</h2>
          <p className="text-xs text-black font-bold">Configure your Mistik environment and system preferences.</p>
        </div>
        <Button size="sm" className="h-9 px-4 text-xs font-bold bg-[#06B6D4] text-black hover:bg-[#22d3ee] border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
          <Save size={14} className="mr-2" /> Save Changes
        </Button>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-white border-2 border-black p-1 mb-6 shadow-[3px_3px_0px_0px_#000000]">
          <TabsTrigger value="general" className="text-xs font-bold px-4">General</TabsTrigger>
          <TabsTrigger value="api" className="text-xs font-bold px-4">API Keys</TabsTrigger>
          <TabsTrigger value="security" className="text-xs font-bold px-4">Security</TabsTrigger>
          <TabsTrigger value="notifications" className="text-xs font-bold px-4">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
            <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
              <div className="flex items-center gap-2">
                <User size={16} className="text-black" />
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Profile settings</CardTitle>
              </div>
              <CardDescription className="text-xs font-bold text-gray-700">Manage your account identity and email</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-black">Display Name</Label>
                  <Input defaultValue={user.displayName || ""} placeholder="Your Name" className="h-10 text-xs bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000000]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-black">Email Address</Label>
                  <Input value={user.email || ""} readOnly className="h-10 text-xs bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_#000000]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-6">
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
                <Label className="text-xs font-bold text-black">Production Key</Label>
                <div className="flex gap-2">
                  <Input 
                    value={profile?.apiKey || "Click regenerate to create a key..."} 
                    readOnly 
                    className="h-10 text-xs bg-gray-100 font-mono border-2 border-black shadow-[2px_2px_0px_0px_#000000]" 
                  />
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={() => profile?.apiKey && copyToClipboard(profile.apiKey)}
                    className="h-10 w-10 border-2 border-black shadow-[2px_2px_0px_0px_#000000] bg-white"
                  >
                    <Copy size={14} />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleRegenerateKey}
                    disabled={isRegenerating}
                    className="h-10 text-xs font-bold border-2 border-black shadow-[2px_2px_0px_0px_#000000] bg-[#7C3AED] text-white hover:bg-[#6d28d9]"
                  >
                    {isRegenerating ? <RefreshCw size={14} className="animate-spin" /> : "Regenerate"}
                  </Button>
                </div>
                <p className="text-[10px] font-bold text-gray-500 mt-2">
                  Warning: Regenerating your API Key will break any current integrations using the old key.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
            <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-black" />
                <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">Access Control</CardTitle>
              </div>
              <CardDescription className="text-xs font-bold text-gray-700">Secure your workspace with enhanced protection</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#F5F3FF] rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-black">Two-Factor Authentication</p>
                  <p className="text-[10px] text-gray-700 font-bold">Require a mobile code in addition to your password.</p>
                </div>
                <Button variant="outline" size="sm" className="text-xs font-bold h-9 border-2 border-black bg-[#10B981] text-white shadow-[2px_2px_0px_0px_#000000]">Enable</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
