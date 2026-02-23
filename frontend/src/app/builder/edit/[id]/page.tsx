"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Nav } from "@/components/layout/nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stepper } from "@/components/builder/stepper";
import { resumeSchema } from "@/lib/resume/resume-schema";
import type { Resume } from "@/types/resume";
import { defaultResume } from "@/types/resume";
import { baseResumeToResume } from "@/lib/resume/adapters";
import { useApi } from "@/hooks/use-api";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useToast } from "@/hooks/use-toast";
import { PersonalStep } from "@/components/builder/steps/personal-step";
import { EducationStep } from "@/components/builder/steps/education-step";
import { ExperienceStep } from "@/components/builder/steps/experience-step";
import { SkillsStep } from "@/components/builder/steps/skills-step";
import { ProjectsStep } from "@/components/builder/steps/projects-step";
import { SummaryStep } from "@/components/builder/steps/summary-step";

const STEPS = 6;

export default function EditBaseResumePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [label, setLabel] = useState("");
  const { toast } = useToast();
  const api = useApi();

  const form = useForm<Resume>({
    resolver: zodResolver(resumeSchema),
    defaultValues: defaultResume,
  });

  useEffect(() => {
    api
      .getBaseResume(id)
      .then((br) => {
        const resume = baseResumeToResume(br);
        form.reset(resume);
        setLabel(br.label ?? "");
      })
      .catch((e) => {
        toast({
          title: "Error",
          description: e instanceof Error ? e.message : "Failed to load",
          variant: "destructive",
        });
        router.push("/builder");
      })
      .finally(() => setLoading(false));
  }, [id, api, form, router, toast]);

  const goNext = () => setStep((s) => Math.min(s + 1, STEPS - 1));
  const goPrev = () => setStep((s) => Math.max(s - 1, 0));

  const handleSave = async () => {
    const valid = await form.trigger();
    if (!valid) return;
    setSaving(true);
    try {
      await api.updateBaseResume(id, {
        label: label.trim() || "Untitled",
        resume: form.getValues(),
      });
      toast({ title: "Updated", description: "Base resume saved." });
      router.push("/builder");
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

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex flex-col">
          <Nav />
          <main className="flex-1 py-8 flex items-center justify-center">
            <p className="text-muted-foreground">Loading…</p>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1 py-8">
          <div className="mx-auto max-w-3xl px-4">
            <Button variant="ghost" asChild>
              <Link href="/builder">← Base resumes</Link>
            </Button>
            <h1 className="mt-4 text-2xl font-semibold">Edit base resume</h1>

            <Stepper currentStep={step} className="mt-8" />

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>
                  {step === 0 && "Personal information"}
                  {step === 1 && "Education"}
                  {step === 2 && "Work experience"}
                  {step === 3 && "Skills"}
                  {step === 4 && "Projects"}
                  {step === 5 && "Summary & label"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {step === 0 && <PersonalStep form={form} />}
                {step === 1 && <EducationStep form={form} />}
                {step === 2 && <ExperienceStep form={form} />}
                {step === 3 && <SkillsStep form={form} />}
                {step === 4 && <ProjectsStep form={form} />}
                {step === 5 && (
                  <SummaryStep
                    form={form}
                    label={label}
                    onLabelChange={setLabel}
                  />
                )}

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={goPrev} disabled={step === 0}>
                    Back
                  </Button>
                  {step < STEPS - 1 ? (
                    <Button onClick={goNext}>Next</Button>
                  ) : (
                    <Button onClick={handleSave} disabled={saving}>
                      {saving ? "Saving…" : "Save changes"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
