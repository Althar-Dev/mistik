
"use client";

import { FileNode } from "@/lib/studio-store";
import { X, Save, Play, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface EditorPaneProps {
  activeFile: FileNode | null;
  onContentChange: (content: string) => void;
  onRun: () => void;
  isGenerating?: boolean;
}

export function EditorPane({ activeFile, onContentChange, onRun, isGenerating }: EditorPaneProps) {
  if (!activeFile) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground bg-background/50">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <FileCode className="w-8 h-8 text-primary" />
        </div>
        <p className="font-headline text-lg">Select a file to start coding</p>
        <p className="text-sm">Use the AI Logic Architect to generate boilerplate</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background min-h-0 relative">
      <div className="flex items-center justify-between border-b border-border bg-card/20 px-2 h-10">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 px-3 py-1 bg-background border-t-2 border-primary text-xs font-medium rounded-t-sm glow-active">
            {activeFile.name}
            <X className="w-3 h-3 cursor-pointer hover:text-destructive" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1" onClick={onRun}>
            <Play className="w-3 h-3 text-green-400" /> Run
          </Button>
          <Button variant="primary" size="sm" className="h-7 text-xs gap-1">
            <Save className="w-3 h-3" /> Save
          </Button>
        </div>
      </div>
      
      <div className="flex-1 relative overflow-hidden flex flex-col">
        <textarea
          value={activeFile.content}
          onChange={(e) => onContentChange(e.target.value)}
          className={cn(
            "flex-1 w-full p-6 bg-transparent resize-none focus:outline-none text-sm font-code leading-relaxed text-foreground caret-primary",
            isGenerating && "animate-typing-pulse pointer-events-none opacity-80"
          )}
          spellCheck={false}
        />
        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/20 backdrop-blur-[1px]">
             <div className="flex flex-col items-center gap-2 bg-card p-4 rounded-lg border border-primary/30 shadow-2xl">
                <RefreshCw className="w-6 h-6 animate-spin text-primary" />
                <span className="text-xs font-bold font-headline uppercase tracking-widest text-primary animate-pulse">Architecting logic...</span>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { FileCode } from "lucide-react";
