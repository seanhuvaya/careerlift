"use client";

import { useState } from "react";
import { CheckCircle2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ParsedSectionProps {
  title: string;
  stepNumber: number;
  hasContent: boolean;
  preview: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function ParsedSection({
  title,
  stepNumber,
  hasContent,
  preview,
  children,
  className,
}: ParsedSectionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={cn("rounded-lg border border-slate-200 bg-white", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-medium text-slate-600">
            {stepNumber}
          </span>
          <div>
            <p className="font-medium text-slate-900">{title}</p>
            {!expanded && (
              <div className="mt-0.5 text-sm text-slate-500 line-clamp-2">
                {preview}
              </div>
            )}
          </div>
          {hasContent && (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" aria-hidden />
          )}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setExpanded((e) => !e)}
          className="shrink-0"
        >
          <Pencil className="mr-1.5 h-3.5 w-3.5" />
          {expanded ? "Hide" : "Edit"}
        </Button>
      </div>
      {expanded && (
        <div className="border-t border-slate-200 bg-slate-50/50 p-4">
          {children}
        </div>
      )}
    </div>
  );
}
