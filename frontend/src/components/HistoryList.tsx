"use client";

import { useCallback, useEffect, useState } from "react";

import { fetchHistory } from "@/lib/api";
import type { Transcription } from "@/types";

interface HistoryListProps {
  refreshTrigger: number;
}

export default function HistoryList({ refreshTrigger }: HistoryListProps) {
  const [items, setItems] = useState<Transcription[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchHistory();
      setItems(data);
    } catch {
      // silently fail — history is non-critical
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshTrigger]);

  if (loading && items.length === 0) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
        Loading history...
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
        No transcriptions yet. Upload or record audio to get started.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm text-gray-900 dark:text-gray-100 line-clamp-2">
              {item.result_text || "(empty)"}
            </p>
            <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
              {item.source}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
            <span>{item.audio_filename}</span>
            {item.processing_time_s && <span>{item.processing_time_s}s</span>}
            <span>{new Date(item.created_at).toLocaleString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
