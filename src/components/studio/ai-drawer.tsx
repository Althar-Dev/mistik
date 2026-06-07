
"use client";

import { useState } from "react";
import { Sparkles, Zap, Wand2, ArrowRight, History, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { generateCodeFromPrompt } from "@/ai/flows/generate-code-from-prompt";
import { suggestCodeOptimizationsOrFixes } from "@/ai/flows/suggest-code-optimizations-or-fixes";
import { cn } from "@/lib/utils";

interface AIDrawerProps {
  currentCode: string;
  onCodeGenerated: (code: string) => void;
  onLog: (log: string) => void;
}

export function AIDrawer({ currentCode, onCodeGenerated, onLog }: AIDrawerProps) {
  const [prompt, setPrompt] = useState("");
  const [activeTab, setActiveTab] = useState<'architect' | 'refactor'>('architect');
  const [loading, setLoading] = useState(false);

  const handleArchitect = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    onLog("STStudio: Starting AI Logic Architect flow...");
    try {
      const res = await generateCodeFromPrompt({ prompt, framework: "NextJS React" });
      onCodeGenerated(res.code);
      onLog(`STStudio: Successfully generated code in ${res.language || 'typescript'}`);
      setPrompt("");
    } catch (err) {
      onLog("STStudio Error: Failed to generate logic.");
    } finally {
      setLoading(false);
    }
  };

  const handleRefactor = async () => {
    if (!currentCode) return;
    setLoading(true);
    onLog("STStudio: Analyzing current code block for optimizations...");
    try {
      const res = await suggestCodeOptimizationsOrFixes({ codeBlock: currentCode });
      if (res.hasSuggestions) {
        onCodeGenerated(res.suggestedCode);
        onLog("STStudio: Applied optimizations based on AI review.");
        onLog(`Note: ${res.descriptionOfChanges}`);
      } else {
        onLog("STStudio: Your code is already optimal. No changes suggested.");
      }
    } catch (err) {
      onLog("STStudio Error: Failed to refactor code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-80 border-l border-border bg-card/30 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-border flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-primary" />
        <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground font-headline">AI Utility</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="space-y-4">
          <div className="flex p-1 bg-muted rounded-lg">
            <button
              onClick={() => setActiveTab('architect')}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-1.5 text-xs font-medium rounded-md transition-all",
                activeTab === 'architect' ? "bg-background text-primary shadow-sm" : "text-muted-foreground"
              )}
            >
              <Wand2 className="w-3.5 h-3.5" /> Architect
            </button>
            <button
              onClick={() => setActiveTab('refactor')}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-1.5 text-xs font-medium rounded-md transition-all",
                activeTab === 'refactor' ? "bg-background text-primary shadow-sm" : "text-muted-foreground"
              )}
            >
              <Zap className="w-3.5 h-3.5" /> Refactor
            </button>
          </div>

          {activeTab === 'architect' ? (
            <div className="space-y-3">
              <label className="text-xs font-medium text-muted-foreground">Natural Language Prompt</label>
              <Textarea
                placeholder="e.g. Build a secure authentication component with JWT"
                className="min-h-[120px] bg-background text-xs resize-none border-border/50 focus:border-primary/50 transition-colors"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <Button 
                onClick={handleArchitect} 
                disabled={loading || !prompt}
                className="w-full h-9 bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-lg shadow-primary/20"
              >
                {loading ? <span className="animate-spin border-2 border-background border-t-transparent rounded-full w-4 h-4" /> : <Wand2 className="w-4 h-4" />}
                Generate Logic
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-background/50 rounded-lg p-3 border border-border/50">
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  The <span className="text-primary font-bold">Smart Refactor Tool</span> will analyze the active file in the editor and provide instant improvements.
                </p>
              </div>
              <Button 
                onClick={handleRefactor} 
                disabled={loading || !currentCode}
                variant="outline"
                className="w-full h-9 border-secondary/50 text-secondary hover:bg-secondary/10 gap-2"
              >
                {loading ? <span className="animate-spin border-2 border-secondary border-t-transparent rounded-full w-4 h-4" /> : <Zap className="w-4 h-4" />}
                Optimize Code
              </Button>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-border">
          <div className="flex items-center gap-2 mb-3">
            <History className="w-3.5 h-3.5 text-muted-foreground" />
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Logic History</h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2 p-2 rounded bg-muted/30 text-[11px] text-muted-foreground border border-border/30">
              <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 shrink-0" />
              <span>Initial boilerplate generated</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
