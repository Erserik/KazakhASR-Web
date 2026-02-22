"use client";

import { useCallback, useEffect, useState } from "react";

import { fetchHealth } from "@/lib/api";

export default function HealthStatus() {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  const check = useCallback(async () => {
    try {
      const data = await fetchHealth();
      setStatus(data.status === "ok" ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    check();
    const interval = setInterval(check, 30_000);
    return () => clearInterval(interval);
  }, [check]);

  const colors = {
    loading: "bg-yellow-400",
    ok: "bg-green-500",
    error: "bg-red-500",
  };

  const labels = {
    loading: "Checking...",
    ok: "ASR Online",
    error: "ASR Offline",
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${colors[status]}`} />
      <span className="text-gray-600 dark:text-gray-400">{labels[status]}</span>
    </div>
  );
}
