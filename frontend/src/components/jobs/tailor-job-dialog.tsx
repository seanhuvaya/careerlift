"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ResumeTemplate } from "@/components/resume/ResumeTemplate";
import { resumeToText } from "@/lib/resume/export-text";
import { useApi } from "@/hooks/use-api";
import type { BaseResume, Job } from "@/lib/api-types";
import type { Resume } from "@/types/resume";
import { useToast } from "@/hooks/use-toast";
import { Copy, Loader2 } from "lucide-react";

interface TailorJobDialogProps {
  job: Job;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDone?: () => void;
}

export function TailorJobDialog({
  job,
  open,
  onOpenChange,
  onDone,
}: TailorJobDialogProps) {
  const [baseResumes, setBaseResumes] = useState<BaseResume[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [tailoring, setTailoring] = useState(false);
  const [tailoredResume, setTailoredResume] = useState<Resume | null>(null);
  const { toast } = useToast();
  const api = useApi();

  useEffect(() => {
    if (!open) return;
    setTailoredResume(null);
    setSelectedId(null);
    setLoading(true);
    api
      .listBaseResumes()
      .then(setBaseResumes)
      .catch(() => {
        toast({
          title: "Error",
          description: "Failed to load base resumes",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  }, [open, job.id, api, toast]);

  const handleTailor = async () => {
    if (!selectedId) {
      toast({
        title: "Select a base resume",
        description: "Choose one base resume to tailor for this job.",
        variant: "destructive",
      });
      return;
    }
    const br = baseResumes.find((r) => r.id === selectedId);
    if (!br?.resume) return;
    setTailoring(true);
    try {
      const result = await api.tailorResume({
        resume: br.resume,
        job_description: job.job_description,
      });
      setTailoredResume(result.tailored_resume);
      toast({ title: "Tailored", description: "Resume tailored successfully." });
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Tailoring failed",
        variant: "destructive",
      });
    } finally {
      setTailoring(false);
    }
  };

  const hasResumes = baseResumes.length > 0;
  const showOnboarding = open && !loading && !hasResumes;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tailor resume for {job.job_title || "this job"}</DialogTitle>
          <DialogDescription>
            Select a base resume to tailor for this job. You need at least one base resume.
          </DialogDescription>
        </DialogHeader>

        {loading && (
          <div className="flex items-center gap-2 py-4">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading base resumes…
          </div>
        )}

        {showOnboarding && (
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              You don&apos;t have any base resumes yet. Create one first, then come back to tailor for this job.
            </p>
            <Button asChild>
              <Link href={`/builder?new=1&returnJobId=${job.id}`}>
                Create base resume
              </Link>
            </Button>
          </div>
        )}

        {hasResumes && !tailoredResume && (
          <div className="space-y-4 py-4">
            <p className="text-sm font-medium">Select base resume</p>
            <ul className="space-y-2">
              {baseResumes.map((br) => (
                <li key={br.id}>
                  <label className="flex cursor-pointer items-center gap-2 rounded-md border border-border p-3 hover:bg-muted/50">
                    <input
                      type="radio"
                      name="baseResume"
                      checked={selectedId === br.id}
                      onChange={() => setSelectedId(br.id)}
                      className="h-4 w-4"
                    />
                    <span className="font-medium">{br.label}</span>
                    <span className="text-xs text-muted-foreground">
                      Updated {new Date(br.updated_at).toLocaleDateString()}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">
              Or <Link href="/builder?new=1" className="underline">create a new base resume</Link>.
            </p>
          </div>
        )}

        {tailoredResume && (
          <div className="space-y-3 py-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Tailored content</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  void navigator.clipboard.writeText(resumeToText(tailoredResume));
                  toast({ title: "Copied", description: "Tailored resume copied to clipboard." });
                }}
              >
                <Copy className="mr-1.5 h-4 w-4" />
                Copy
              </Button>
            </div>
            <div className="max-h-60 overflow-auto">
              <ResumeTemplate data={tailoredResume} />
            </div>
          </div>
        )}

        <DialogFooter>
          {showOnboarding ? (
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          ) : tailoredResume ? (
            <Button
              onClick={() => {
                setTailoredResume(null);
                onDone?.();
              }}
            >
              Done
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleTailor}
                disabled={!selectedId || tailoring}
              >
                {tailoring ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Tailoring…
                  </>
                ) : (
                  "Tailor resume"
                )}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
