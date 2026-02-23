"use client";

import type { UseFormReturn } from "react-hook-form";
import type { Resume } from "@/types/resume";
import { PersonalStep } from "@/components/builder/steps/personal-step";
import { EducationStep } from "@/components/builder/steps/education-step";
import { ExperienceStep } from "@/components/builder/steps/experience-step";
import { SkillsStep } from "@/components/builder/steps/skills-step";
import { ProjectsStep } from "@/components/builder/steps/projects-step";
import { SummaryStep } from "@/components/builder/steps/summary-step";
import { Button } from "@/components/ui/button";
import { ParsedSection } from "./ParsedSection";

function personalPreview(values: Resume) {
  const p = values.header;
  const parts = [p?.name, p?.email, p?.phone].filter(Boolean);
  return parts.length ? parts.join(" · ") : "—";
}

function educationPreview(values: Resume) {
  const ed = values.education?.[0];
  if (!ed) return "—";
  return [ed.degree, ed.school].filter(Boolean).join(", ") || "—";
}

function experiencePreview(values: Resume) {
  const exp = values.experience?.[0];
  if (!exp) return "—";
  return [exp.position, exp.organization].filter(Boolean).join(" at ") || "—";
}

function skillsPreview(values: Resume) {
  const items = values.skills?.flatMap((g) => g.items ?? []) ?? [];
  if (!items.length) return "—";
  return items.slice(0, 5).join(", ") + (items.length > 5 ? "…" : "");
}

function projectsPreview(values: Resume) {
  const p = values.projects?.[0];
  if (!p?.name) return "—";
  return p.highlights?.length ? `${p.name}: ${p.highlights[0].slice(0, 60)}…` : p.name;
}

function summaryPreview(values: Resume) {
  const s = values.summary;
  if (!s?.trim()) return "—";
  return s.length > 80 ? s.slice(0, 80) + "…" : s;
}

interface ConfirmationStepperProps {
  form: UseFormReturn<Resume>;
  label: string;
  onLabelChange: (value: string) => void;
  onSave: () => Promise<void>;
  saving: boolean;
}

export function ConfirmationStepper({
  form,
  label,
  onLabelChange,
  onSave,
  saving,
}: ConfirmationStepperProps) {
  const values = form.watch();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Review your parsed data</h2>
        <p className="mt-1 text-sm text-slate-600">
          Everything looks good? Edit any section or save as base resume.
        </p>
      </div>

      <div className="space-y-3">
        <ParsedSection
          title="Personal info"
          stepNumber={1}
          hasContent={!!(values.header?.name || values.header?.email)}
          preview={personalPreview(values)}
        >
          <PersonalStep form={form} />
        </ParsedSection>

        <ParsedSection
          title="Education"
          stepNumber={2}
          hasContent={
            !!(
              values.education?.length &&
              (values.education[0]?.degree || values.education[0]?.school)
            )
          }
          preview={educationPreview(values)}
        >
          <EducationStep form={form} />
        </ParsedSection>

        <ParsedSection
          title="Work experience"
          stepNumber={3}
          hasContent={
            !!(
              values.experience?.length &&
              (values.experience[0]?.position || values.experience[0]?.organization)
            )
          }
          preview={experiencePreview(values)}
        >
          <ExperienceStep form={form} />
        </ParsedSection>

        <ParsedSection
          title="Skills"
          stepNumber={4}
          hasContent={!!(values.skills?.flatMap((g) => g.items).length)}
          preview={skillsPreview(values)}
        >
          <SkillsStep form={form} />
        </ParsedSection>

        <ParsedSection
          title="Projects"
          stepNumber={5}
          hasContent={!!(values.projects?.length && values.projects[0]?.name)}
          preview={projectsPreview(values)}
        >
          <ProjectsStep form={form} />
        </ParsedSection>

        <ParsedSection
          title="Summary"
          stepNumber={6}
          hasContent={!!values.summary?.trim()}
          preview={summaryPreview(values)}
        >
          <SummaryStep form={form} label={label} onLabelChange={onLabelChange} />
        </ParsedSection>
      </div>

      <div className="flex justify-end pt-4">
        <Button onClick={onSave} disabled={saving}>
          {saving ? "Saving…" : "Save as Base Resume"}
        </Button>
      </div>
    </div>
  );
}
