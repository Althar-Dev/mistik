
"use client";

import { Terminal, Trash2, Maximize2, Minimize2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ConsolePaneProps {
  logs: string[];
  onClear: () => void;
}

export function ConsolePane({ logs, onClear }: ConsolePaneProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={cn(
      "border-t border-border bg-card/20 flex flex-col transition-all duration-300",
      isExpanded ? "h-64" : "h-32"
    )}>
      <div className="h-8 border-b border-border px-4 flex items-center justify-between bg-card/30">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Output Console</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClear}>
            <Trash2 className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 font-code text-xs space-y-1">
        {logs.length === 0 ? (
          <span className="text-muted-foreground/50 italic">Waiting for input or execution results...</span>
        ) : (
          logs.map((log, i) => (
            <div key={i} className={cn(
              "flex gap-2",
              log.includes("Error") ? "text-destructive" : log.includes("STStudio") ? "text-primary font-medium" : "text-foreground/80"
            )}>
              <span className="text-muted-foreground/30 shrink-0 select-none">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
              <span className="break-all whitespace-pre-wrap">{log}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
