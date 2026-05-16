'use client'

import { useEffect, useState } from "react";

interface LogInterface {
  monitorId: string;
  statusCode: number;
  region: string;
  uiTimestamp: string;
  latencyMs: number;
}
export default function Home() {
  const [logs, setLogs] = useState<LogInterface[]>([]);

  useEffect(() => {
    // Falls back to localhost:4000 if the environment variable is not picked up yet
    const apiBase = process.env.NEXT_PUBLIC_API || "http://localhost:4000";
    const eventSource = new EventSource(`${apiBase}/api/v1/logs/stream`);

    // FIX: Because the backend uses .name("pulse"), we must listen explicitly to "pulse"
    eventSource.addEventListener("pulse", (event) => {
      try {
        const newLog = JSON.parse(event.data);

        // Append new logs to the top of the list with a local timestamp for UI tracking
        const logWithTimestamp = {
          ...newLog,
          uiTimestamp: new Date().toLocaleTimeString()
        };

        setLogs((prevLogs) => [logWithTimestamp, ...prevLogs]);
      } catch (err) {
        console.error("Failed to parse incoming log data:", err);
      }
    });

    eventSource.onerror = (err) => {
      console.error("SSE Connection dropped. Reconnecting...", err);
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-mono">
      <header className="border-b border-slate-800 pb-4 mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-emerald-400">Project Aether</h1>
        <p className="text-xs text-slate-400 mt-1">Live Global Telemetry Feed</p>
      </header>

      <main className="max-w-5xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden shadow-2xl">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex justify-between items-center text-xs text-slate-400">
            <span>In-Flight Observations</span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Link Connected
            </span>
          </div>

          <div className="overflow-x-auto max-h-150">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/50 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="p-4">Time</th>
                  <th className="p-4">Region</th>
                  <th className="p-4">Monitor ID</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-500 text-xs">
                      Waiting for incoming gRPC telemetry packets...
                    </td>
                  </tr>
                ) : (
                  logs.map((log: LogInterface, index) => {
                    const isUp = log.statusCode >= 200 && log.statusCode < 300;
                    return (
                      <tr key={index} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4 text-slate-400 text-xs whitespace-nowrap">
                          {log.uiTimestamp}
                        </td>
                        <td className="p-4 font-semibold text-sky-400">
                          {log.region}
                        </td>
                        <td className="p-4 text-slate-300 font-light truncate max-w-xs">
                          {log.monitorId}
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${isUp
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            }`}>
                            {isUp ? `HTTP ${log.statusCode}` : `FAIL ${log.statusCode}`}
                          </span>
                        </td>
                        <td className="p-4 text-right font-semibold text-amber-400 whitespace-nowrap">
                          {log.latencyMs} ms
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}