
"use client";

import React from "react";
import { Bot, MessageSquare, ShieldAlert, Zap, Settings2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AdminBotPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-bold text-black tracking-tight uppercase">Bot Management</h2>
          <p className="text-xs text-black font-bold">Konfigurasi integrasi bot notifikasi dan moderasi otomatis.</p>
        </div>
        <Button className="bg-[#10B981] text-white border-2 border-black shadow-[4px_4px_0px_0px_#000000] font-bold">
          Update Bot Config
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2 border-black shadow-[5px_5px_0px_0px_#000000] rounded-2xl overflow-hidden">
          <CardHeader className="bg-[#F5F3FF] border-b-2 border-black">
            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase">
              <MessageSquare size={18} className="text-[#7C3AED]" /> Telegram Bot Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000]">
              <div className="space-y-0.5">
                <Label className="text-xs font-bold">Auto-Notification</Label>
                <p className="text-[10px] text-gray-500 font-bold uppercase">Kirim log ke channel admin</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000]">
              <div className="space-y-0.5">
                <Label className="text-xs font-bold">Health Monitor Bot</Label>
                <p className="text-[10px] text-gray-500 font-bold uppercase">Lapor jika domain terblokir</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-black shadow-[5px_5px_0px_0px_#000000] rounded-2xl overflow-hidden">
          <CardHeader className="bg-[#F5F3FF] border-b-2 border-black">
            <CardTitle className="text-sm font-bold flex items-center gap-2 uppercase">
              <Zap size={18} className="text-[#06B6D4]" /> Discord Webhook
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000]">
              <div className="space-y-0.5">
                <Label className="text-xs font-bold">Traffic Alerts</Label>
                <p className="text-[10px] text-gray-500 font-bold uppercase">Notifikasi lonjakan trafik</p>
              </div>
              <Switch />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000000]">
              <div className="space-y-0.5">
                <Label className="text-xs font-bold">Security Audits</Label>
                <p className="text-[10px] text-gray-500 font-bold uppercase">Log akses admin ke Discord</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
