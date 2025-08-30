import React, { useCallback, useRef } from 'react';
import { Controller, Control } from 'react-hook-form';
import { FormData } from '../types/formTypes';

interface FileUploadProps {
  name: keyof FormData;
  control: Control<FormData>;
  onChange: (value: FileList | null) => void;
  error?: string;
  config: {
    maxSize: number;
    allowedTypes: string[];
    allowedExtensions: string[];
  };
}

const FileUpload: React.FC<FileUploadProps> = ({
  name,
  control,
  onChange,
  error,
  config
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = useCallback((bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    onChange(files);
  }, [onChange]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onChange(files);
    }
  }, [onChange]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const openFileDialog = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const fileList = field.value as FileList | null;
        const firstFile = fileList && fileList[0];
        
        return (
          <div className="file-upload-container">
            <div
              className={`file-upload-area ${error ? 'error' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={openFileDialog}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openFileDialog();
                }
              }}
              aria-describedby={error ? `${name}-error` : undefined}
            >
              <div className="file-upload-content">
                <div className="file-upload-icon">📄</div>
                <div className="file-upload-text">
                  <p className="file-upload-main-text">
                    {firstFile 
                      ? firstFile.name 
                      : 'Click to upload or drag and drop'
                    }
                  </p>
                  <p className="file-upload-sub-text">
                    {firstFile 
                      ? formatFileSize(firstFile.size)
                      : 'PDF, DOC, or DOCX (Max 2MB)'
                    }
                  </p>
                </div>
              </div>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="file-input-hidden"
              aria-describedby={error ? `${name}-error` : undefined}
            />
            
            {firstFile && (
              <div className="file-preview">
                <div className="file-info">
                  <span className="file-name">{firstFile.name}</span>
                  <span className="file-size">{formatFileSize(firstFile.size)}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onChange(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                      }
                    }}
                    className="file-remove"
                    aria-label="Remove file"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}
            
            {error && (
              <span id={`${name}-error`} className="error-message" role="alert">
                {error}
              </span>
            )}
            
            <div className="file-upload-help">
              <p>Supported formats: PDF, DOC, DOCX</p>
              <p>Maximum file size: 2MB</p>
            </div>
          </div>
        );
      }}
    />
  );
};

export default FileUpload;
