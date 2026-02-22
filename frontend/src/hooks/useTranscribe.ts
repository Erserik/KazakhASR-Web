"use client";

import { useCallback, useState } from "react";

import { transcribeAudio } from "@/lib/api";
import type { Transcription } from "@/types";

interface UseTranscribeReturn {
  result: Transcription | null;
  loading: boolean;
  error: string | null;
  transcribe: (file: File | Blob, source?: "upload" | "microphone", filename?: string) => Promise<Transcription | null>;
  reset: () => void;
}

export function useTranscribe(): UseTranscribeReturn {
  const [result, setResult] = useState<Transcription | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const transcribe = useCallback(
    async (
      file: File | Blob,
      source: "upload" | "microphone" = "upload",
      filename?: string
    ): Promise<Transcription | null> => {
      setLoading(true);
      setError(null);
      setResult(null);
      try {
        const data = await transcribeAudio(file, source, filename);
        setResult(data);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setLoading(false);
  }, []);

  return { result, loading, error, transcribe, reset };
}
