"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ResumeTemplate } from "@/components/resume/ResumeTemplate";
import { resumeToText } from "@/lib/resume/export-text";
import { useApi } from "@/hooks/use-api";
import { useToast } from "@/hooks/use-toast";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import type { DashboardTab } from "@/components/dashboard/LogoNav";
import type { BaseResume } from "@/lib/api-types";
import type { Resume } from "@/types/resume";
import { defaultResume } from "@/types/resume";
import { ChevronLeft, Copy, Loader2 } from "lucide-react";
import { LivePreview } from "@/components/profile/LivePreview";

export default function QuickTailorPage() {
  const router = useRouter();
  const api = useApi();
  const { toast } = useToast();
  const [resumes, setResumes] = useState<BaseResume[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isTailoring, setIsTailoring] = useState(false);

  useEffect(() => {
    api.listBaseResumes().then(setResumes).catch(() => setResumes([]));
  }, [api]);

  const selectedResume = resumes.find((r) => r.id === selectedResumeId);
  const baseResume: Resume = selectedResume?.resume ?? defaultResume;

  const [tailoredResume, setTailoredResume] = useState<Resume>(baseResume);

  const setTab = (tab: DashboardTab) => {
    router.push(`/dashboard?tab=${tab}`);
  };

  const handleTailor = async () => {
    if (!selectedResumeId || !jobDescription.trim()) return;
    const resume = selectedResume?.resume;
    if (!resume) return;
    setIsTailoring(true);
    setTailoredResume(baseResume);
    try {
      const result = await api.tailorResume({
        resume,
        job_description: jobDescription.trim(),
      });
      setTailoredResume(result.tailored_resume);
      toast({ title: "Tailored", description: "Resume tailored for this job." });
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Tailoring failed",
        variant: "destructive",
      });
    } finally {
      setIsTailoring(false);
    }
  };

  const handleSelectResume = (resumeId: string) => {
    setSelectedResumeId(resumeId);
    setTailoredResume(resumes.find((r) => r.id === resumeId)?.resume ?? baseResume);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50/50">
        <DashboardHeader currentTab="jobs" onTabChange={setTab} />
        <main className="mx-auto max-w-7xl px-4 py-8">
          <Button variant="ghost" size="sm" asChild className="mb-6">
            <Link href="/dashboard" className="flex items-center gap-1">
              <ChevronLeft className="h-4 w-4" />
              Dashboard
            </Link>
          </Button>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold text-slate-900">Quick Tailor</h1>
                <p className="mt-1 text-slate-600">
                  Paste the job description and select a base resume. Preview updates live.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="job-desc">Job description</Label>
                <Textarea
                  id="job-desc"
                  placeholder="Paste the full job description here…"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={12}
                  className="resize-y font-mono text-sm"
                />
              </div>

              <div className="space-y-2">
                <Label>Base resume</Label>
                <Select value={selectedResumeId ?? ""} onValueChange={handleSelectResume}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a base resume" />
                  </SelectTrigger>
                  <SelectContent>
                    {resumes.map((r) => (
                      <SelectItem key={r.id} value={r.id}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                size="lg"
                disabled={!selectedResumeId || !jobDescription.trim() || isTailoring}
                onClick={handleTailor}
                className="w-full sm:w-auto"
              >
                {isTailoring ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Tailoring…
                  </>
                ) : (
                  "Tailor Resume"
                )}
              </Button>
            </div>

            <div className="lg:sticky lg:top-24">
              <LivePreview data={tailoredResume} />
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
