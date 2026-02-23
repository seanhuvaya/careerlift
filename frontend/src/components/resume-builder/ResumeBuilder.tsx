"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Stepper } from "@/components/builder/stepper";
import type { Resume } from "@/types/resume";
import { PersonalStep } from "@/components/builder/steps/personal-step";
import { EducationStep } from "@/components/builder/steps/education-step";
import { ExperienceStep } from "@/components/builder/steps/experience-step";
import { SkillsStep } from "@/components/builder/steps/skills-step";
import { ProjectsStep } from "@/components/builder/steps/projects-step";
import { SummaryStep } from "@/components/builder/steps/summary-step";
import { UploadSection } from "./UploadSection";
import { DividerSection } from "./DividerSection";
import type { UseFormReturn } from "react-hook-form";
import type { UploadStatus } from "./UploadSection";

const STEPS = 6;

export type { UploadStatus };

interface ResumeBuilderProps {
  form: UseFormReturn<Resume>;
  label: string;
  onLabelChange: (value: string) => void;
  onUpload: (file: File) => Promise<void>;
  onSave: () => Promise<void>;
  saving: boolean;
  uploadStatus: UploadStatus;
  setUploadStatus: (s: UploadStatus) => void;
  parsedFileName: string | null;
  setParsedFileName: (s: string | null) => void;
}

export function ResumeBuilder({
  form,
  label,
  onLabelChange,
  onUpload,
  onSave,
  saving,
  uploadStatus,
  setUploadStatus,
  parsedFileName,
  setParsedFileName,
}: ResumeBuilderProps) {
  const [step, setStep] = useState(0);

  const handleUploadWithState = async (file: File) => {
    await onUpload(file);
    setParsedFileName(file.name);
    setStep(0);
  };

  const goNext = () => setStep((s) => Math.min(s + 1, STEPS - 1));
  const goPrev = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="w-full space-y-0">
      <UploadSection
        status={uploadStatus}
        onStatusChange={setUploadStatus}
        onUpload={handleUploadWithState}
        parsedFileName={parsedFileName}
      />
      <DividerSection />
      <Stepper currentStep={step} className="mt-2" />
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>
            {step === 0 && "Personal information"}
            {step === 1 && "Education"}
            {step === 2 && "Work experience"}
            {step === 3 && "Skills"}
            {step === 4 && "Projects"}
            {step === 5 && "Summary"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 0 && <PersonalStep form={form} />}
          {step === 1 && <EducationStep form={form} />}
          {step === 2 && <ExperienceStep form={form} />}
          {step === 3 && <SkillsStep form={form} />}
          {step === 4 && <ProjectsStep form={form} />}
          {step === 5 && (
            <SummaryStep form={form} label={label} onLabelChange={onLabelChange} />
          )}

          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={goPrev}
              disabled={step === 0}
            >
              Back
            </Button>
            {step < STEPS - 1 ? (
              <Button type="button" onClick={goNext}>
                Next
              </Button>
            ) : (
              <Button onClick={onSave} disabled={saving}>
                {saving ? "Saving…" : "Save base resume"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
