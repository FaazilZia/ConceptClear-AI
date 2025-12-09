import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { UploadZone } from './components/UploadZone';
import { ResultCard } from './components/ResultCard';
import { analyzeImage } from './services/geminiService';
import { AnalysisStatus, FileUploadState } from './types';
import { Sparkles, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [fileState, setFileState] = useState<FileUploadState>({
    file: null,
    previewUrl: null
  });

  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    // Create local preview URL
    const url = URL.createObjectURL(file);
    setFileState({ file, previewUrl: url });
    
    // Reset previous results
    setStatus(AnalysisStatus.IDLE);
    setResult(null);
    setError(null);
  }, []);

  const handleClear = useCallback(() => {
    if (fileState.previewUrl) {
      URL.revokeObjectURL(fileState.previewUrl);
    }
    setFileState({ file: null, previewUrl: null });
    setStatus(AnalysisStatus.IDLE);
    setResult(null);
    setError(null);
  }, [fileState.previewUrl]);

  const handleAnalyze = async () => {
    if (!fileState.file) return;

    setStatus(AnalysisStatus.ANALYZING);
    setError(null);

    try {
      const analysisText = await analyzeImage(fileState.file);
      setResult(analysisText);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Hero />

        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Main Interaction Area */}
          <div className="bg-white p-2 rounded-3xl shadow-sm border border-slate-100">
            <UploadZone 
              onFileSelect={handleFileSelect}
              selectedFile={fileState.file}
              previewUrl={fileState.previewUrl}
              onClear={handleClear}
              isLoading={status === AnalysisStatus.ANALYZING}
            />
          </div>

          {/* Action Button */}
          {status === AnalysisStatus.IDLE && fileState.file && (
            <div className="flex justify-center animate-fade-in-up">
              <button
                onClick={handleAnalyze}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
              >
                <span className="mr-2 text-lg">Explain This</span>
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <div className="absolute -z-10 w-full h-full rounded-full bg-blue-600 opacity-20 blur-lg group-hover:opacity-40 transition-opacity"></div>
              </button>
            </div>
          )}

          {/* Results Section */}
          <ResultCard 
            status={status}
            result={result}
            error={error}
          />
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} ConceptClear AI. Built for accessibility and education.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;