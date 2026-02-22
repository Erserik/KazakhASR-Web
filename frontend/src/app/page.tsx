"use client";

import { useCallback, useState } from "react";

import AudioRecorder from "@/components/AudioRecorder";
import AudioUploader from "@/components/AudioUploader";
import HealthStatus from "@/components/HealthStatus";
import HistoryList from "@/components/HistoryList";
import TranscriptionResult from "@/components/TranscriptionResult";
import { useTranscribe } from "@/hooks/useTranscribe";

type Tab = "upload" | "record";

export default function Home() {
  const [tab, setTab] = useState<Tab>("upload");
  const { result, loading, error, transcribe, reset } = useTranscribe();
  const [historyRefresh, setHistoryRefresh] = useState(0);

  const handleFileSelected = useCallback(
    async (file: File) => {
      const res = await transcribe(file, "upload");
      if (res) setHistoryRefresh((n) => n + 1);
    },
    [transcribe]
  );

  const handleRecordingComplete = useCallback(
    async (blob: Blob, filename: string) => {
      const res = await transcribe(blob, "microphone", filename);
      if (res) setHistoryRefresh((n) => n + 1);
    },
    [transcribe]
  );

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:py-10">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            KazakhASR
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Kazakh Speech Recognition
          </p>
        </div>
        <HealthStatus />
      </header>

      {/* Tabs */}
      <div className="flex rounded-lg bg-gray-100 p-1 dark:bg-gray-800 mb-6">
        <button
          type="button"
          onClick={() => { setTab("upload"); reset(); }}
          className={`flex-1 rounded-md py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
            tab === "upload"
              ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
              : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          }`}
        >
          Upload File
        </button>
        <button
          type="button"
          onClick={() => { setTab("record"); reset(); }}
          className={`flex-1 rounded-md py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
            tab === "record"
              ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
              : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          }`}
        >
          Record
        </button>
      </div>

      {/* Input */}
      <div className="mb-6">
        {tab === "upload" ? (
          <AudioUploader onFileSelected={handleFileSelected} loading={loading} />
        ) : (
          <AudioRecorder onRecordingComplete={handleRecordingComplete} loading={loading} />
        )}
      </div>

      {/* Loading spinner */}
      {loading && (
        <div className="flex items-center justify-center gap-3 py-8">
          <svg
            className="h-5 w-5 animate-spin text-blue-600"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="text-gray-600 dark:text-gray-400">Transcribing audio...</span>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="mb-8">
          <TranscriptionResult result={result} />
        </div>
      )}

      {/* History */}
      <section>
        <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
          Recent Transcriptions
        </h2>
        <HistoryList refreshTrigger={historyRefresh} />
      </section>
    </div>
  );
}
