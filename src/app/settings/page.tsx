
"use client";

import { useState, useEffect } from "react";
import { 
  User, 
  Key, 
  Bell, 
  Shield, 
  Cpu,
  Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SidebarContent } from "@/components/dash-sidebar";
import { DashHeader } from "@/components/dash-header";

export default function SettingsPage() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground font-body">
      <aside className="hidden lg:flex w-60 flex-col border-r bg-white z-20">
        <SidebarContent />
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <DashHeader />

        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#fafafa]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-headline font-bold text-black tracking-tight">Settings</h2>
              <p className="text-[11px] text-muted-foreground font-bold">Configure your Mistik environment and system preferences.</p>
            </div>
            <Button size="sm" className="h-8 px-4 text-[10px] font-bold bg-black text-white hover:bg-black/90">
              <Save size={12} className="mr-2" /> Save Changes
            </Button>
          </div>

          <Tabs defaultValue="general" className="w-full">
            <TabsList className="bg-white border border-black/5 p-1 mb-6">
              <TabsTrigger value="general" className="text-[10px] font-bold px-4 data-[state=active]:bg-black data-[state=active]:text-white">General</TabsTrigger>
              <TabsTrigger value="api" className="text-[10px] font-bold px-4 data-[state=active]:bg-black data-[state=active]:text-white">API Keys</TabsTrigger>
              <TabsTrigger value="security" className="text-[10px] font-bold px-4 data-[state=active]:bg-black data-[state=active]:text-white">Security</TabsTrigger>
              <TabsTrigger value="notifications" className="text-[10px] font-bold px-4 data-[state=active]:bg-black data-[state=active]:text-white">Notifications</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-6">
              <Card className="rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5">
                <CardHeader className="py-4 px-6 border-b border-black/5">
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-muted-foreground" />
                    <CardTitle className="text-[12px] font-headline font-bold">Profile settings</CardTitle>
                  </div>
                  <CardDescription className="text-[10px]">Manage your account identity and timezone</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold">Display Name</Label>
                      <Input placeholder="Admin Node" className="h-9 text-[11px] bg-white border-black/5" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold">Email Address</Label>
                      <Input placeholder="admin@mistik.io" className="h-9 text-[11px] bg-white border-black/5" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold">Timezone</Label>
                      <Input placeholder="UTC+07:00 (Jakarta)" className="h-9 text-[11px] bg-white border-black/5" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5">
                <CardHeader className="py-4 px-6 border-b border-black/5">
                  <div className="flex items-center gap-2">
                    <Cpu size={14} className="text-muted-foreground" />
                    <CardTitle className="text-[12px] font-headline font-bold">System Preferences</CardTitle>
                  </div>
                  <CardDescription className="text-[10px]">Configure default logic and rotation behavior</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg border border-black/5">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold">Auto-failover</p>
                      <p className="text-[9px] text-muted-foreground">Automatically reroute traffic if a node is detected as offline.</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg border border-black/5">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold">Analytics Tracking</p>
                      <p className="text-[9px] text-muted-foreground">Collect detailed visitor data for every rotation event.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="api" className="space-y-6">
              <Card className="rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5">
                <CardHeader className="py-4 px-6 border-b border-black/5">
                  <div className="flex items-center gap-2">
                    <Key size={14} className="text-muted-foreground" />
                    <CardTitle className="text-[12px] font-headline font-bold">API Management</CardTitle>
                  </div>
                  <CardDescription className="text-[10px]">Generate keys for external integrations</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold">Production Key</Label>
                    <div className="flex gap-2">
                      <Input value="msk_live_892348dhjshd92384" readOnly className="h-9 text-[11px] bg-muted/30 font-mono border-black/5" />
                      <Button variant="outline" size="sm" className="h-9 text-[10px] font-bold">Revoke</Button>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full h-9 text-[10px] font-bold border-dashed border-black/10">
                    Create new secret key
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
              <Card className="rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5">
                <CardHeader className="py-4 px-6 border-b border-black/5">
                  <div className="flex items-center gap-2">
                    <Shield size={14} className="text-muted-foreground" />
                    <CardTitle className="text-[12px] font-headline font-bold">Access Control</CardTitle>
                  </div>
                  <CardDescription className="text-[10px]">Secure your workspace with enhanced protection</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold">Two-Factor Authentication</p>
                      <p className="text-[9px] text-muted-foreground">Require a mobile code in addition to your password.</p>
                    </div>
                    <Button variant="outline" size="sm" className="text-[10px] font-bold h-8">Enable</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="notifications" className="space-y-6">
              <Card className="rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border-black/5">
                <CardHeader className="py-4 px-6 border-b border-black/5">
                  <div className="flex items-center gap-2">
                    <Bell size={14} className="text-muted-foreground" />
                    <CardTitle className="text-[12px] font-headline font-bold">System Alerts</CardTitle>
                  </div>
                  <CardDescription className="text-[10px]">Choose how you receive important updates</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold">Node Outage Reports</p>
                      <p className="text-[9px] text-muted-foreground">Get notified immediately when a domain node goes down.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <footer className="h-8 border-t bg-white px-4 md:px-6 flex items-center justify-between text-[9px] font-bold tracking-tight text-muted-foreground/60">
          <div className="flex gap-4 md:gap-6">
            <span className="flex items-center gap-1">Node: Singapore-01</span>
            <span className="hidden sm:inline">Settings Module: 1.0.4</span>
          </div>
          <div>
            Sys clock: {time ?? "00:00:00"}
          </div>
        </footer>
      </main>
    </div>
  );
}
