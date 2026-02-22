"use client";

import { useCallback, useRef, useState } from "react";

const ACCEPT = ".wav,.mp3,.flac,.ogg,.m4a,.webm";
const ACCEPT_MOBILE = "audio/*";

interface AudioUploaderProps {
  onFileSelected: (file: File) => void;
  loading: boolean;
}

export default function AudioUploader({ onFileSelected, loading }: AudioUploaderProps) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      setSelectedFile(file);
      onFileSelected(file);
    },
    [onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div
      className={`relative rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
        dragOver
          ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
          : "border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500"
      } ${loading ? "pointer-events-none opacity-60" : "cursor-pointer"}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        onChange={handleChange}
        className="hidden"
      />

      {/* Mobile also allows audio/* */}
      <input
        type="file"
        accept={ACCEPT_MOBILE}
        className="hidden"
      />

      <div className="flex flex-col items-center gap-3">
        <svg
          className="h-10 w-10 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>

        <div>
          <p className="text-base font-medium text-gray-700 dark:text-gray-300">
            {selectedFile ? selectedFile.name : "Drop audio file here or click to browse"}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            WAV, MP3, FLAC, OGG, M4A, WebM (max 50 MB)
          </p>
        </div>

        {selectedFile && (
          <p className="text-sm text-gray-500">
            {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB
          </p>
        )}
      </div>
    </div>
  );
}
