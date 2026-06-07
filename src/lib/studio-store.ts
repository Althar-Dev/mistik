
import { create } from 'react';

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  language?: string;
  parentId?: string;
  isOpen?: boolean;
}

interface StudioState {
  files: FileNode[];
  activeFileId: string | null;
  consoleLogs: string[];
  isGenerating: boolean;
  
  setActiveFile: (id: string) => void;
  updateFileContent: (id: string, content: string) => void;
  addFile: (name: string, type: 'file' | 'folder', parentId?: string) => void;
  addLog: (log: string) => void;
  clearLogs: () => void;
  setGenerating: (val: boolean) => void;
}

export const useStudioStore = (initialFiles: FileNode[]) => {
  // Simple custom hook to simulate state management without heavy libraries
  // In a real app, this would use Zustand or Context
};

// Initial state for demo
export const MOCK_PROJECT: FileNode[] = [
  { id: '1', name: 'src', type: 'folder', isOpen: true },
  { id: '2', name: 'App.tsx', type: 'file', content: 'export default function App() {\n  return <div>Hello STStudio</div>\n}', language: 'typescript', parentId: '1' },
  { id: '3', name: 'styles.css', type: 'file', content: 'body { background: #121116; }', language: 'css', parentId: '1' },
  { id: '4', name: 'package.json', type: 'file', content: '{\n  "name": "ststudio-project",\n  "version": "1.0.0"\n}', language: 'json' },
];
