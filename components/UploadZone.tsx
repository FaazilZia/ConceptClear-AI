import React, { useCallback, useState } from 'react';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  previewUrl: string | null;
  onClear: () => void;
  isLoading: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ 
  onFileSelect, 
  selectedFile, 
  previewUrl, 
  onClear,
  isLoading 
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onFileSelect(file);
      } else {
        alert("Please upload an image file.");
      }
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  }, [onFileSelect]);

  if (selectedFile && previewUrl) {
    return (
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
        <div className="absolute top-3 right-3 z-10">
          <button 
            onClick={onClear}
            disabled={isLoading}
            className="p-2 bg-white/90 backdrop-blur-sm text-slate-600 rounded-full hover:bg-red-50 hover:text-red-600 transition-all shadow-sm border border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <img 
          src={previewUrl} 
          alt="Upload preview" 
          className="w-full h-64 sm:h-80 object-cover opacity-90"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/70 to-transparent p-4">
          <p className="text-white font-medium text-sm truncate px-2">
            {selectedFile.name}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative group cursor-pointer
        flex flex-col items-center justify-center
        h-64 sm:h-80 w-full
        rounded-2xl border-2 border-dashed
        transition-all duration-300 ease-out
        ${isDragOver 
          ? 'border-blue-500 bg-blue-50/50 scale-[1.01]' 
          : 'border-slate-300 bg-white hover:border-blue-400 hover:bg-slate-50'
        }
      `}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={isLoading}
      />
      
      <div className="flex flex-col items-center text-center p-6 space-y-4">
        <div className={`
          p-4 rounded-full transition-colors duration-300
          ${isDragOver ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-500'}
        `}>
          {isDragOver ? <UploadCloud className="w-8 h-8" /> : <ImageIcon className="w-8 h-8" />}
        </div>
        
        <div className="space-y-1">
          <p className="text-lg font-semibold text-slate-700">
            {isDragOver ? 'Drop image here' : 'Click or drag image to upload'}
          </p>
          <p className="text-sm text-slate-500">
            Supports PNG, JPG, WEBP
          </p>
        </div>
      </div>
    </div>
  );
};