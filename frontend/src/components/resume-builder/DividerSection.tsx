"use client";

import { cn } from "@/lib/utils";

export function DividerSection({ className }: { className?: string }) {
  return (
    <div className={cn("flex w-full flex-col items-center gap-1 py-6", className)}>
      <div className="flex w-full items-center gap-4">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-sm font-medium text-slate-500">OR</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
      <div className="flex w-full justify-between gap-4 px-4 text-center">
        <span className="text-xs text-slate-400">Upload existing resume</span>
        <span className="text-xs text-slate-400">Enter details manually</span>
      </div>
    </div>
  );
}
