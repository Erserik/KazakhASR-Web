"use client";

import { useState } from "react";

import type { Transcription } from "@/types";

interface TranscriptionResultProps {
  result: Transcription;
}

export default function TranscriptionResult({ result }: TranscriptionResultProps) {
  const [showStages, setShowStages] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.result_text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const textarea = document.createElement("textarea");
      textarea.value = result.result_text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          Transcription Result
        </h3>
        <button
          type="button"
          onClick={handleCopy}
          className="shrink-0 rounded-md border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-400 dark:hover:bg-gray-800 min-h-[32px]"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <p className="mt-3 text-lg leading-relaxed text-gray-900 dark:text-gray-100">
        {result.result_text || "(empty result)"}
      </p>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
        <span>{result.audio_filename}</span>
        <span>{(result.audio_size_bytes / 1024).toFixed(0)} KB</span>
        {result.processing_time_s && <span>{result.processing_time_s}s</span>}
      </div>

      {/* Pipeline stages */}
      {result.stages_json && result.stages_json.length > 0 && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowStages(!showStages)}
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 min-h-[44px] flex items-center gap-1"
          >
            <svg
              className={`h-4 w-4 transition-transform ${showStages ? "rotate-90" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            Pipeline stages ({result.stages_json.length})
          </button>

          {showStages && (
            <div className="mt-2 space-y-2">
              {result.stages_json.map((stage, i) => (
                <div
                  key={i}
                  className="rounded-lg bg-gray-50 p-3 text-sm dark:bg-gray-800"
                >
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {stage.name}
                    </span>
                    {stage.time_s != null && (
                      <span className="text-gray-500">{stage.time_s.toFixed(2)}s</span>
                    )}
                  </div>
                  {stage.result && (
                    <p className="mt-1 text-gray-600 dark:text-gray-400 break-all">
                      {stage.result}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
