export interface Transcription {
  id: number;
  audio_filename: string;
  audio_size_bytes: number;
  result_text: string;
  stages_json: Stage[];
  processing_time_s: number | null;
  source: "upload" | "microphone";
  created_at: string;
}

export interface Stage {
  name: string;
  time_s?: number;
  result?: string;
  [key: string]: unknown;
}

export interface HealthResponse {
  status: "ok" | "error";
  asr?: Record<string, unknown>;
  detail?: string;
}

export interface TranscribeError {
  error: string;
}
