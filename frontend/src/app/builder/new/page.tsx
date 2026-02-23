"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Nav } from "@/components/layout/nav";
import { Button } from "@/components/ui/button";
import { resumeSchema } from "@/lib/resume/resume-schema";
import type { Resume } from "@/types/resume";
import { defaultResume } from "@/types/resume";
import { parsedResumeToResume } from "@/lib/resume/adapters";
import { useApi } from "@/hooks/use-api";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useToast } from "@/hooks/use-toast";
import { UploadFirst, type UploadStatus } from "@/components/resume-builder/UploadFirst";
import { ConfirmationStepper } from "@/components/resume-builder/ConfirmationStepper";

export default function BuilderNewPage() {
  const [saving, setSaving] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle");
  const [parsedFileName, setParsedFileName] = useState<string | null>(null);
  const [label, setLabel] = useState("Imported resume");
  const { toast } = useToast();
  const api = useApi();

  const form = useForm<Resume>({
    resolver: zodResolver(resumeSchema),
    defaultValues: defaultResume,
  });

  const handleUpload = useCallback(
    async (file: File) => {
      const parsed = await api.parseResume(file);
      setParsedFileName(file.name);
      const resume = parsedResumeToResume(parsed);
      setLabel("Imported resume");
      form.reset(resume);
      toast({ title: "Resume imported", description: "Review your parsed details below." });
    },
    [api, form, toast]
  );

  const handleSave = async () => {
    const valid = await form.trigger();
    if (!valid) return;
    setSaving(true);
    try {
      const created = await api.createBaseResume({
        label: label.trim() || "Untitled",
        resume: form.getValues(),
      });
      toast({ title: "Base resume saved", description: "Edit any section on your profile." });
      window.location.href = `/profile?resume=${created.id}`;
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to save",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const showConfirmation = uploadStatus === "success";

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1 py-8">
          <div className="mx-auto max-w-3xl px-4">
            <Button variant="ghost" asChild>
              <Link href="/dashboard">← Dashboard</Link>
            </Button>
            <div className="mt-4">
              <h1 className="text-2xl font-semibold">New base resume</h1>
              <p className="text-muted-foreground">
                {showConfirmation
                  ? "Review and edit your parsed data, then save."
                  : "Upload your resume to get started (required)."}
              </p>
            </div>

            <div className="mt-8">
              <UploadFirst
                status={uploadStatus}
                onStatusChange={setUploadStatus}
                onUpload={handleUpload}
                parsedFileName={parsedFileName}
              />
              {showConfirmation && (
                <div className="mt-8">
                  <ConfirmationStepper
                    form={form}
                    label={label}
                    onLabelChange={setLabel}
                    onSave={handleSave}
                    saving={saving}
                  />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
