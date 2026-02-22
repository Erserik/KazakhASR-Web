"use client";

import {
  formatDuration,
  getExtension,
  useAudioRecorder,
} from "@/hooks/useAudioRecorder";

interface AudioRecorderProps {
  onRecordingComplete: (blob: Blob, filename: string) => void;
  loading: boolean;
}

export default function AudioRecorder({ onRecordingComplete, loading }: AudioRecorderProps) {
  const recorder = useAudioRecorder();

  const handleTranscribe = () => {
    if (recorder.blob) {
      const ext = getExtension(recorder.mimeType);
      onRecordingComplete(recorder.blob, `recording${ext}`);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Record button */}
      <button
        type="button"
        onClick={recorder.isRecording ? recorder.stop : recorder.start}
        disabled={loading}
        className={`flex h-16 w-16 items-center justify-center rounded-full transition-all ${
          recorder.isRecording
            ? "animate-pulse bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30"
            : "bg-red-500 hover:bg-red-600"
        } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
        aria-label={recorder.isRecording ? "Stop recording" : "Start recording"}
      >
        {recorder.isRecording ? (
          <svg className="h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" rx="2" />
          </svg>
        ) : (
          <svg className="h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
          </svg>
        )}
      </button>

      {/* Timer */}
      {recorder.isRecording && (
        <p className="text-lg font-mono text-red-500 font-semibold">
          {formatDuration(recorder.duration)}
        </p>
      )}

      {/* Error */}
      {recorder.error && (
        <p className="text-sm text-red-500 text-center max-w-xs">{recorder.error}</p>
      )}

      {/* Playback + Transcribe */}
      {recorder.blobUrl && !recorder.isRecording && (
        <div className="flex flex-col items-center gap-3 w-full">
          <audio controls src={recorder.blobUrl} className="w-full max-w-sm" />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleTranscribe}
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 min-h-[44px]"
            >
              {loading ? "Transcribing..." : "Transcribe"}
            </button>
            <button
              type="button"
              onClick={recorder.reset}
              disabled={loading}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 disabled:opacity-50 min-h-[44px]"
            >
              Discard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
