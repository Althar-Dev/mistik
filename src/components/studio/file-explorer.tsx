
"use client";

import { Folder, FileCode, ChevronRight, ChevronDown, Plus, FilePlus, FolderPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { FileNode } from "@/lib/studio-store";
import { Button } from "@/components/ui/button";

interface FileExplorerProps {
  files: FileNode[];
  activeFileId: string | null;
  onSelect: (id: string) => void;
}

export function FileExplorer({ files, activeFileId, onSelect }: FileExplorerProps) {
  const renderTree = (parentId?: string, depth = 0) => {
    return files
      .filter((f) => f.parentId === parentId)
      .map((file) => (
        <div key={file.id}>
          <div
            className={cn(
              "flex items-center gap-2 py-1 px-2 cursor-pointer hover:bg-muted/50 rounded-md transition-colors group",
              activeFileId === file.id && "bg-muted text-primary"
            )}
            style={{ paddingLeft: `${depth * 12 + 8}px` }}
            onClick={() => file.type === 'file' && onSelect(file.id)}
          >
            {file.type === 'folder' ? (
              <>
                <ChevronRight className="w-3 h-3 text-muted-foreground" />
                <Folder className="w-4 h-4 text-primary/70" />
              </>
            ) : (
              <FileCode className="w-4 h-4 text-secondary/70" />
            )}
            <span className="text-sm font-medium truncate">{file.name}</span>
          </div>
          {file.type === 'folder' && renderTree(file.id, depth + 1)}
        </div>
      ));
  };

  return (
    <div className="flex flex-col h-full bg-card/30 border-r border-border overflow-hidden">
      <div className="p-4 flex items-center justify-between border-b border-border">
        <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground font-headline">Explorer</h2>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6"><FilePlus className="w-3.5 h-3.5" /></Button>
          <Button variant="ghost" size="icon" className="h-6 w-6"><FolderPlus className="w-3.5 h-3.5" /></Button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {renderTree()}
      </div>
    </div>
  );
}
