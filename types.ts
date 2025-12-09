export interface AnalysisState {
  isLoading: boolean;
  result: string | null;
  error: string | null;
}

export interface FileUploadState {
  file: File | null;
  previewUrl: string | null;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}