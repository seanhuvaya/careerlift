"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Upload, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ACCEPT = ".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export type UploadStatus = "idle" | "uploading" | "success" | "error";

interface UploadFirstProps {
  status: UploadStatus;
  onStatusChange: (status: UploadStatus) => void;
  onUpload: (file: File) => Promise<void>;
  parsedFileName?: string | null;
}

export function UploadFirst({
  status,
  onStatusChange,
  onUpload,
  parsedFileName,
}: UploadFirstProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File | null) => {
      if (!file) return;
      const valid =
        file.type === "application/pdf" ||
        file.name.endsWith(".docx") ||
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
      if (!valid) {
        setErrorMessage("Please use a PDF or DOCX file.");
        onStatusChange("error");
        return;
      }
      setErrorMessage(null);
      onStatusChange("uploading");
      try {
        await onUpload(file);
        onStatusChange("success");
      } catch (e) {
        setErrorMessage(e instanceof Error ? e.message : "Upload failed");
        onStatusChange("error");
      }
    },
    [onUpload, onStatusChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      handleFile(file ?? null);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      handleFile(file ?? null);
      e.target.value = "";
    },
    [handleFile]
  );

  const handleChangeFile = useCallback(() => {
    onStatusChange("idle");
    setErrorMessage(null);
    inputRef.current?.click();
  }, [onStatusChange]);

  return (
    <section className="w-full">
      <div
        role="button"
        tabIndex={0}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => status !== "uploading" && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (status !== "uploading") inputRef.current?.click();
          }
        }}
        className={cn(
          "relative flex min-h-[200px] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed transition-colors",
          isDragging && "border-brand bg-brand/5",
          status === "idle" && !isDragging && "border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50",
          status === "success" && "border-green-200 bg-green-50/50",
          status === "error" && "border-destructive/50 bg-destructive/5"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          onChange={handleInputChange}
          className="absolute inset-0 cursor-pointer opacity-0"
          disabled={status === "uploading"}
        />

        {status === "uploading" && (
          <div className="flex w-full max-w-md flex-col items-center gap-3 px-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-2/3 animate-pulse rounded-full bg-brand/70" />
            </div>
            <p className="text-sm text-slate-600">Extracting your info…</p>
          </div>
        )}

        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2 px-4 text-center"
          >
            <CheckCircle2 className="h-10 w-10 text-green-600" />
            <p className="font-medium text-slate-900">Parsed! Review your data below</p>
            {parsedFileName && (
              <p className="text-xs text-slate-500">{parsedFileName}</p>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleChangeFile();
              }}
              className="mt-2"
            >
              Change file
            </Button>
          </motion.div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <p className="text-sm font-medium text-destructive">{errorMessage}</p>
            <Button type="button" variant="outline" size="sm" onClick={handleChangeFile}>
              Try again
            </Button>
          </div>
        )}

        {status === "idle" && (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200/80 text-slate-600">
              <Upload className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Upload your resume to get started (required)
            </p>
            <p className="mt-1 text-xs text-slate-500">
              We&apos;ll extract all your info automatically. Drop PDF or DOCX here or click to browse.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
