import React from 'react';
import { BrainCircuit, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">ConceptClear AI</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How it Works</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Examples</a>
          <div className="flex items-center space-x-1 text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
            <Sparkles className="w-3 h-3" />
            <span>Powered by Gemini</span>
          </div>
        </nav>
      </div>
    </header>
  );
};