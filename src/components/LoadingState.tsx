"use client";

import { Loader2 } from "lucide-react";

const steps = [
  "Fetching video captions...",
  "Analyzing transcript content...",
  "Generating professional summary...",
];

export default function LoadingState() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-8">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-red-400 animate-spin" />
            </div>
            <div className="absolute inset-0 rounded-full border-2 border-red-500/30 animate-ping" />
          </div>

          <h3 className="text-xl font-semibold text-white mb-2">
            Creating your summary
          </h3>
          <p className="text-zinc-400 mb-8 max-w-sm">
            This usually takes 10–30 seconds depending on video length.
          </p>

          <div className="w-full max-w-md space-y-3">
            {steps.map((step, i) => (
              <div
                key={step}
                className="flex items-center gap-3 text-sm text-zinc-400"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <div className="w-2 h-2 rounded-full bg-red-500/50 animate-pulse" />
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
