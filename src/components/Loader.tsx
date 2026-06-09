"use client";

import { useEffect, useState } from "react";
import { Terminal, Cpu } from "lucide-react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  const logs = [
    "Initializing Abinaya's compiler...",
    "Linking Java frameworks...",
    "Loading Data Structures and Algorithms module...",
    "Importing CampusConnect parameters...",
    "Securing blockchain certificates...",
    "Resolving GitHub & LeetCode statistics...",
    "Compilation successful. Launching portfolio..."
  ];

  useEffect(() => {
    // 1. Progress increment
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Small pause for smooth fade
          return 100;
        }
        const step = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + step, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    // 2. Cycle compiler logs as progress moves
    const currentStep = Math.floor((progress / 100) * logs.length);
    if (currentStep < logs.length && currentStep !== logIndex) {
      setLogIndex(currentStep);
    }
  }, [progress, logIndex]);

  return (
    <div className="fixed inset-0 bg-brand-darker z-[9999] flex flex-col justify-center items-center p-6 select-none font-mono">
      <div className="w-full max-w-md p-6 glass-card border border-brand-primary/20 rounded-2xl relative shadow-2xl shadow-brand-primary/10">
        
        {/* Header bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-brand-secondary animate-pulse" />
            <span className="text-xs font-bold text-slate-300">Java Developer Boot.sh</span>
          </div>
          <Cpu className="w-4 h-4 text-brand-primary animate-spin" style={{ animationDuration: "3s" }} />
        </div>

        {/* Loader Body */}
        <div className="space-y-4 text-left">
          {/* Active Log */}
          <div className="min-h-[40px] text-xs sm:text-sm text-brand-secondary">
            <span className="text-slate-500 mr-2">$</span>
            {logs[logIndex]}
          </div>

          {/* Progress Percent */}
          <div className="flex justify-between items-baseline font-bold">
            <span className="text-xs text-slate-500 uppercase tracking-widest">Compiler status</span>
            <span className="text-2xl text-gradient">{progress}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary rounded-full transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Subtle Ambient Glow */}
        <div className="absolute inset-0 bg-brand-primary/5 rounded-2xl blur-xl pointer-events-none -z-10" />
      </div>
    </div>
  );
}
