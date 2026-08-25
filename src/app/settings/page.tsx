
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
    <div className="flex min-h-screen bg-[#F5F3FF] text-black font-body">
      <aside className="hidden lg:flex w-64 flex-col border-r-2 border-black bg-[#F5F3FF] z-20">
        <SidebarContent />
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <DashHeader />

        <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6 overflow-auto bg-[#F5F3FF]">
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
                  <CardDescription className="text-xs font-bold text-gray-700">Manage your account identity and timezone</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-black">Display Name</Label>
                      <Input placeholder="Admin Node" className="h-10 text-xs bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000000]" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-black">Email Address</Label>
                      <Input placeholder="admin@mistik.io" className="h-10 text-xs bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000000]" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-black">Timezone</Label>
                      <Input placeholder="UTC+07:00 (Jakarta)" className="h-10 text-xs bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000000]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
                <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
                  <div className="flex items-center gap-2">
                    <Cpu size={16} className="text-black" />
                    <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">System Preferences</CardTitle>
                  </div>
                  <CardDescription className="text-xs font-bold text-gray-700">Configure default logic and rotation behavior</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#F5F3FF] rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-black">Auto-failover</p>
                      <p className="text-[10px] text-gray-700 font-bold">Automatically reroute traffic if a node is detected as offline.</p>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-[#F5F3FF] rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-black">Analytics Tracking</p>
                      <p className="text-[10px] text-gray-700 font-bold">Collect detailed visitor data for every rotation event.</p>
                    </div>
                    <Switch defaultChecked />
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
                      <Input value="msk_live_892348dhjshd92384" readOnly className="h-10 text-xs bg-gray-100 font-mono border-2 border-black shadow-[2px_2px_0px_0px_#000000]" />
                      <Button variant="outline" size="sm" className="h-10 text-xs font-bold border-2 border-black shadow-[2px_2px_0px_0px_#000000] bg-[#7C3AED] text-white hover:bg-[#6d28d9]">Revoke</Button>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full h-10 text-xs font-bold border-2 border-dashed border-black bg-[#F5F3FF]">
                    Create new secret key
                  </Button>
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

            <TabsContent value="notifications" className="space-y-6">
              <Card className="rounded-2xl border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] overflow-hidden">
                <CardHeader className="py-4 px-6 border-b-2 border-black bg-[#F5F3FF]">
                  <div className="flex items-center gap-2">
                    <Bell size={16} className="text-black" />
                    <CardTitle className="text-xs font-headline font-bold text-black uppercase tracking-wider">System Alerts</CardTitle>
                  </div>
                  <CardDescription className="text-xs font-bold text-gray-700">Choose how you receive important updates</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#F5F3FF] rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-black">Node Outage Reports</p>
                      <p className="text-[10px] text-gray-700 font-bold">Get notified immediately when a domain node goes down.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
