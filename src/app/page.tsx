"use client";

import { useState } from "react";
import { Video, Zap, Shield, Clock } from "lucide-react";
import VideoInput from "@/components/VideoInput";
import SummaryCard from "@/components/SummaryCard";
import LoadingState from "@/components/LoadingState";
import ErrorAlert from "@/components/ErrorAlert";
import type { SummarizeResult, VideoSummary } from "@/types/summary";

const features = [
  {
    icon: Zap,
    title: "AI-Powered",
    description: "Professional summaries powered by advanced language models",
  },
  {
    icon: Clock,
    title: "Save Time",
    description: "Get the essence of any video in seconds, not hours",
  },
  {
    icon: Shield,
    title: "Accurate",
    description: "Based on actual video captions and transcripts",
  },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    videoId: string;
    summary: VideoSummary;
  } | null>(null);

  const handleSummarize = async (url: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data: SummarizeResult = await response.json();

      if (!data.success) {
        setError(data.error);
        return;
      }

      setResult({ videoId: data.videoId, summary: data.summary });
    } catch {
      setError("Failed to connect to the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-full flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-zinc-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-red-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-orange-600/5 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Header */}
      <header className="border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex items-center gap-3">
          <div className="p-2.5 bg-red-500/10 rounded-xl">
            <Video className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">
              VidBrief
            </h1>
            <p className="text-xs text-zinc-500">YouTube Video Summarizer</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-16">
        {/* Hero */}
        {!result && !isLoading && (
          <div className="text-center mb-10 sm:mb-14 animate-in fade-in duration-700">
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
              Summarize any{" "}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                YouTube video
              </span>{" "}
              instantly
            </h2>
            <p className="text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Paste a link and get a professional summary with key takeaways,
              topics, and detailed insights — in seconds.
            </p>
          </div>
        )}

        {/* Input */}
        <div className="mb-8">
          <VideoInput onSubmit={handleSummarize} isLoading={isLoading} />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-8">
            <ErrorAlert message={error} onDismiss={() => setError(null)} />
          </div>
        )}

        {/* Loading */}
        {isLoading && <LoadingState />}

        {/* Result */}
        {result && !isLoading && (
          <SummaryCard videoId={result.videoId} summary={result.summary} />
        )}

        {/* Features - show when no result */}
        {!result && !isLoading && (
          <div className="mt-16 sm:mt-20 grid sm:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl hover:border-white/10 transition-colors duration-300"
              >
                <div className="p-2.5 bg-white/5 rounded-lg w-fit mb-3">
                  <feature.icon className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="font-semibold text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 text-center text-xs text-zinc-600">
          VidBrief — Professional YouTube summaries powered by AI
        </div>
      </footer>
    </div>
  );
}
