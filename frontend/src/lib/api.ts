import type { HealthResponse, Transcription } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export async function transcribeAudio(
  file: File | Blob,
  source: "upload" | "microphone" = "upload",
  filename?: string
): Promise<Transcription> {
  const formData = new FormData();
  formData.append("file", file, filename || (file instanceof File ? file.name : "recording.webm"));
  formData.append("source", source);

  const res = await fetch(`${API_URL}/transcribe/`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({ error: "Unknown error" }));
    throw new Error(data.error || `HTTP ${res.status}`);
  }

  return res.json();
}

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch(`${API_URL}/health/`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export async function fetchHistory(): Promise<Transcription[]> {
  const res = await fetch(`${API_URL}/history/`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}
