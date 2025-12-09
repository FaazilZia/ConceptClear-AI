import React from 'react';
import ReactMarkdown from 'react-markdown';
import { BookOpen, AlertCircle } from 'lucide-react';
import { AnalysisStatus } from '../types';

interface ResultCardProps {
  status: AnalysisStatus;
  result: string | null;
  error: string | null;
}

export const ResultCard: React.FC<ResultCardProps> = ({ status, result, error }) => {
  if (status === AnalysisStatus.IDLE) return null;

  if (status === AnalysisStatus.ERROR) {
    return (
      <div className="mt-8 p-6 rounded-2xl bg-red-50 border border-red-100 flex items-start space-x-4 animate-fade-in">
        <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="text-lg font-semibold text-red-800 mb-1">Analysis Failed</h3>
          <p className="text-red-700">{error || "Something went wrong. Please try again."}</p>
        </div>
      </div>
    );
  }

  if (status === AnalysisStatus.ANALYZING) {
    return (
      <div className="mt-8 p-8 rounded-2xl bg-white border border-slate-200 shadow-sm text-center animate-pulse">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-slate-800">Analyzing Visuals...</h3>
            <p className="text-slate-500">Our AI tutor is studying your image.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-fade-in-up">
      <div className="bg-blue-600 px-6 py-4 flex items-center space-x-3">
        <BookOpen className="w-5 h-5 text-blue-100" />
        <h2 className="text-lg font-bold text-white">Explanation</h2>
      </div>
      
      <div className="p-6 sm:p-8">
        <div className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-slate-800 prose-p:text-slate-600 prose-li:text-slate-600 prose-strong:text-blue-700">
          <ReactMarkdown>{result || ''}</ReactMarkdown>
        </div>
      </div>
      
      <div className="bg-slate-50 px-6 py-3 border-t border-slate-100">
        <p className="text-xs text-slate-400 text-center">
          AI can make mistakes. Please verify important information.
        </p>
      </div>
    </div>
  );
};