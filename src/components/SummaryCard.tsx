"use client";

import { useState } from "react";
import {
  Copy,
  Check,
  Lightbulb,
  FileText,
  Tag,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import type { VideoSummary } from "@/types/summary";
import { getThumbnailUrl } from "@/lib/youtube";

interface SummaryCardProps {
  videoId: string;
  summary: VideoSummary;
}

export default function SummaryCard({ videoId, summary }: SummaryCardProps) {
  const [copied, setCopied] = useState(false);

  const fullText = [
    `# ${summary.title}`,
    "",
    "## Overview",
    summary.overview,
    "",
    "## Key Points",
    ...summary.keyPoints.map((p) => `• ${p}`),
    "",
    "## Detailed Summary",
    summary.detailedSummary,
    "",
    "## Topics",
    summary.topics.join(", "),
  ].join("\n");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        {/* Header with thumbnail */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/80 to-transparent z-10" />
          <img
            src={getThumbnailUrl(videoId)}
            alt={summary.title}
            className="w-full h-48 sm:h-56 object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              {summary.title}
            </h2>
            <a
              href={`https://www.youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-2 text-sm text-red-400 hover:text-red-300 transition-colors"
            >
              Watch on YouTube
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Topics */}
          {summary.topics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {summary.topics.map((topic) => (
                <span
                  key={topic}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-zinc-300"
                >
                  <Tag className="w-3 h-3 text-red-400" />
                  {topic}
                </span>
              ))}
            </div>
          )}

          {/* Overview */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <FileText className="w-4 h-4 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Overview</h3>
            </div>
            <p className="text-zinc-300 leading-relaxed text-base">
              {summary.overview}
            </p>
          </section>

          {/* Key Points */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <Lightbulb className="w-4 h-4 text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Key Takeaways</h3>
            </div>
            <ul className="space-y-3">
              {summary.keyPoints.map((point, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-zinc-300 leading-relaxed"
                >
                  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-red-500/10 text-red-400 text-xs font-bold rounded-full mt-0.5">
                    {i + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Detailed Summary - collapsible on mobile */}
          <details className="group">
            <summary className="flex items-center gap-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <ChevronDown className="w-4 h-4 text-blue-400 transition-transform group-open:rotate-180" />
              </div>
              <h3 className="text-lg font-semibold text-white">Detailed Summary</h3>
            </summary>
            <p className="mt-4 text-zinc-300 leading-relaxed text-base pl-10">
              {summary.detailedSummary}
            </p>
          </details>

          {/* Copy button */}
          <div className="pt-4 border-t border-white/10">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-zinc-300 hover:text-white transition-all duration-200"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  Copied to clipboard
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy full summary
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
