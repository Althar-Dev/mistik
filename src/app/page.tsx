
"use client";

import { useState, useEffect } from "react";
import { FileExplorer } from "@/components/studio/file-explorer";
import { EditorPane } from "@/components/studio/editor-pane";
import { AIDrawer } from "@/components/studio/ai-drawer";
import { ConsolePane } from "@/components/studio/console-pane";
import { MOCK_PROJECT, FileNode } from "@/lib/studio-store";
import { Code2, Settings, User, Bell, Search, Globe, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StudioWorkspace() {
  const [files, setFiles] = useState<FileNode[]>(MOCK_PROJECT);
  const [activeFileId, setActiveFileId] = useState<string | null>('2');
  const [logs, setLogs] = useState<string[]>(["STStudio System: Workspace initialized.", "STStudio System: Cloud Project Storage connected."]);
  const [isGenerating, setIsGenerating] = useState(false);

  const activeFile = files.find(f => f.id === activeFileId) || null;

  const handleContentChange = (content: string) => {
    if (!activeFileId) return;
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, content } : f));
  };

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, msg]);
  };

  const runCode = () => {
    addLog(`Running ${activeFile?.name}...`);
    setTimeout(() => {
      addLog(`Simulation result: Success! Main entry point executed.`);
    }, 500);
  };

  const handleAIGeneration = (code: string) => {
    setIsGenerating(true);
    setTimeout(() => {
        handleContentChange(code);
        setIsGenerating(false);
    }, 1500); // Visual "architecting" feel
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30">
      {/* Sidebar Navigation */}
      <aside className="w-14 bg-card flex flex-col items-center py-4 gap-6 border-r border-border shrink-0">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <Code2 className="text-primary-foreground w-6 h-6" />
        </div>
        
        <nav className="flex flex-col gap-4 flex-1">
          <Button variant="ghost" size="icon" className="text-primary bg-primary/10 border-r-2 border-primary rounded-none w-14 h-12">
            <Globe className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-12 rounded-none text-muted-foreground hover:text-foreground">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="w-14 h-12 rounded-none text-muted-foreground hover:text-foreground">
            <Bell className="w-5 h-5" />
          </Button>
        </nav>

        <div className="flex flex-col gap-4 pb-2">
          <Button variant="ghost" size="icon" className="w-14 h-12 rounded-none text-muted-foreground hover:text-foreground">
            <Settings className="w-5 h-5" />
          </Button>
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden border border-border">
            <User className="w-6 h-6 text-muted-foreground" />
          </div>
        </div>
      </aside>

      {/* Main Multi-Pane Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-12 border-b border-border bg-card/20 px-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-headline font-bold text-lg tracking-tight">ST<span className="text-primary">Studio</span></span>
            <div className="h-4 w-[1px] bg-border mx-2" />
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span>My Project</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-foreground font-medium">Main Branch</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="px-3 py-1 bg-secondary/10 border border-secondary/30 rounded-full text-[10px] font-bold text-secondary uppercase tracking-widest">
                Pro Logic Engine
             </div>
             <Button variant="primary" size="sm" className="h-8 rounded-full px-4 text-xs font-headline">Deploy Project</Button>
          </div>
        </header>

        <div className="flex-1 flex min-h-0">
          {/* Left Explorer Pane */}
          <div className="w-64 shrink-0">
            <FileExplorer 
              files={files} 
              activeFileId={activeFileId} 
              onSelect={setActiveFileId} 
            />
          </div>

          {/* Central Workspace Area */}
          <main className="flex-1 flex flex-col min-w-0">
            <EditorPane 
                activeFile={activeFile} 
                onContentChange={handleContentChange}
                onRun={runCode}
                isGenerating={isGenerating}
            />
            <ConsolePane logs={logs} onClear={() => setLogs([])} />
          </main>

          {/* Right Utility Drawer */}
          <AIDrawer 
            currentCode={activeFile?.content || ""} 
            onCodeGenerated={handleAIGeneration}
            onLog={addLog}
          />
        </div>
      </div>
    </div>
  );
}
