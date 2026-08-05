import React from 'react';
import { useUpload } from '../../context/UploadContext';
import { Loader2, AlertCircle, RefreshCw, X } from 'lucide-react';
import { Button } from '../ui/Button';

export function FeedUploadProgress() {
  const { isUploading, uploadProgress, error, retryUpload, clearUpload, hasActiveTask } = useUpload();

  if (!hasActiveTask) return null;

  return (
    <div className="bg-surface border border-border rounded-xl p-4 mb-6 shadow-sm overflow-hidden relative">
      {isUploading ? (
        <>
          <div className="flex items-center gap-3 mb-2">
            <Loader2 className="w-5 h-5 text-primary animate-spin" />
            <span className="text-sm font-medium text-text-primary">
              Sharing your recipe... {uploadProgress}%
            </span>
          </div>
          <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-primary h-1.5 rounded-full transition-all duration-300 ease-out" 
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </>
      ) : error ? (
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-500 mb-1">Failed to share recipe</p>
              <p className="text-xs text-text-secondary">{error}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={retryUpload} className="h-8 gap-1 text-xs">
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </Button>
            <button onClick={clearUpload} className="p-1.5 text-text-secondary hover:text-text-primary transition-colors cursor-pointer rounded-md hover:bg-bg-base">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
