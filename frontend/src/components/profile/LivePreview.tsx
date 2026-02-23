"use client";

import { ResumeTemplate } from "@/components/resume/ResumeTemplate";
import type { Resume } from "@/lib/resume/schema";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { FaDownload, FaSpinner } from "react-icons/fa";
import { useState } from "react";
import { log } from "console";

interface LivePreviewProps {
  data: Resume | null;
  className?: string;
}

export function LivePreview({ data, className }: LivePreviewProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const res = await fetch(`/api/resume/pdf?resumeId=${data?.id ?? ""}`);

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`PDF generation failed: ${res.status} ${text}`);
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
    }
    setIsDownloading(false);
  };

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-6 shadow-xl",
        className
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Live preview
        </h2>
        <Button onClick={handleDownload} disabled={isDownloading} className="text-xs bg-blue-500 text-white hover:bg-blue-600 gap-2" size="sm">
          {isDownloading ? <FaSpinner className="animate-spin" /> : <FaDownload />}
          Download Resume
        </Button>

      </div>
      <hr className="my-4" />
      {data ? (
        <ResumeTemplate data={data} />
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 text-slate-500">
          <p className="text-sm">Select a resume to preview</p>
        </div>
      )}
    </div>
  );
}
