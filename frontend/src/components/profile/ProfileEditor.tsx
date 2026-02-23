"use client";

import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { BaseResume } from "@/lib/api-types";
import type { Resume } from "@/types/resume";
import { defaultResume } from "@/types/resume";
import { resumeSchema } from "@/lib/resume/resume-schema";
import { baseResumeToResume } from "@/lib/resume/adapters";
import { PersonalStep } from "@/components/builder/steps/personal-step";
import { EducationStep } from "@/components/builder/steps/education-step";
import { ExperienceStep } from "@/components/builder/steps/experience-step";
import { SkillsStep } from "@/components/builder/steps/skills-step";
import { ProjectsStep } from "@/components/builder/steps/projects-step";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BaseResumeSelector, getPrimaryResumeId, setPrimaryResumeId } from "./BaseResumeSelector";
import { EditableSection } from "./EditableSection";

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
  return items.slice(0, 8).join(", ") + (items.length > 8 ? "…" : "");
}

function projectsPreview(values: Resume) {
  const p = values.projects?.[0];
  if (!p?.name) return "—";
  return p.highlights?.length ? `${p.name}: ${p.highlights[0].slice(0, 50)}…` : p.name;
}

function summaryPreview(values: Resume) {
  const s = values.summary;
  if (!s?.trim()) return "—";
  return s.length > 100 ? s.slice(0, 100) + "…" : s;
}

interface ProfileEditorProps {
  resumes: BaseResume[];
  initialSelectedId: string | null;
  onSelectResume: (id: string) => void;
  onUpdateResume: (id: string, data: { label?: string; resume?: Resume }) => Promise<void>;
  onDelete?: (id: string) => void;
}

export function ProfileEditor({
  resumes,
  initialSelectedId,
  onSelectResume,
  onUpdateResume,
  onDelete,
}: ProfileEditorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId);
  const [primaryId, setPrimaryIdState] = useState<string | null>(null);
  const [savingSection, setSavingSection] = useState<string | null>(null);
  const [label, setLabel] = useState("");

  const currentResume = resumes.find((r) => r.id === selectedId);
  const form = useForm<Resume>({
    resolver: zodResolver(resumeSchema),
    defaultValues: defaultResume,
  });

  useEffect(() => {
    setPrimaryIdState(getPrimaryResumeId());
  }, []);

  useEffect(() => {
    if (initialSelectedId && resumes.some((r) => r.id === initialSelectedId)) {
      setSelectedId(initialSelectedId);
    } else if (resumes.length && !selectedId) {
      setSelectedId(resumes[0].id);
    }
  }, [initialSelectedId, resumes, selectedId]);

  useEffect(() => {
    if (currentResume) {
      form.reset(baseResumeToResume(currentResume));
      setLabel(currentResume.label ?? "");
    }
  }, [currentResume?.id, currentResume?.updated_at, form]);

  const values = form.watch();

  const handleSelect = useCallback(
    (id: string) => {
      setSelectedId(id);
      onSelectResume(id);
    },
    [onSelectResume]
  );

  const handleSetPrimary = useCallback((id: string) => {
    setPrimaryResumeId(id);
    setPrimaryIdState(id);
  }, []);

  const saveSection = useCallback(
    async (section: string) => {
      if (!selectedId) return;
      setSavingSection(section);
      try {
        await onUpdateResume(selectedId, {
          label: section === "label_and_summary" ? label : undefined,
          resume: form.getValues(),
        });
      } finally {
        setSavingSection(null);
      }
    },
    [selectedId, label, form, onUpdateResume]
  );

  if (resumes.length === 0) {
    return (
      <p className="text-sm text-slate-600">
        No base resumes yet. Create one from the dashboard.
      </p>
    );
  }

  const effectiveSelectedId = selectedId ?? resumes[0]?.id ?? null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">My Base Resumes</h2>
        <p className="mt-1 text-sm text-slate-600">
          Edit any section. Changes save per section and are available for tailoring.
        </p>
        <div className="mt-4">
          <BaseResumeSelector
            resumes={resumes}
            selectedId={effectiveSelectedId}
            onSelect={handleSelect}
            primaryId={primaryId}
            onSetPrimary={handleSetPrimary}
            label={label}
            onLabelChange={setLabel}
            onDelete={onDelete ?? (() => Promise.resolve())}
          />
        </div>
      </div>

      {effectiveSelectedId && (
        <div className="space-y-3">
          <EditableSection
            title="Personal info"
            preview={personalPreview(values)}
            onSave={() => saveSection("header")}
            saving={savingSection === "header"}
          >
            <PersonalStep form={form} />
          </EditableSection>

          <EditableSection
            title="Education"
            preview={educationPreview(values)}
            onSave={() => saveSection("education")}
            saving={savingSection === "education"}
          >
            <EducationStep form={form} />
          </EditableSection>

          <EditableSection
            title="Work experience"
            preview={experiencePreview(values)}
            onSave={() => saveSection("experience")}
            saving={savingSection === "experience"}
          >
            <ExperienceStep form={form} />
          </EditableSection>

          <EditableSection
            title="Skills"
            preview={skillsPreview(values)}
            onSave={() => saveSection("skills")}
            saving={savingSection === "skills"}
          >
            <SkillsStep form={form} />
          </EditableSection>

          <EditableSection
            title="Projects"
            preview={projectsPreview(values)}
            onSave={() => saveSection("projects")}
            saving={savingSection === "projects"}
          >
            <ProjectsStep form={form} />
          </EditableSection>

          <EditableSection
            title="Summary"
            preview={summaryPreview(values)}
            onSave={() => saveSection("label_and_summary")}
            saving={savingSection === "label_and_summary"}
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Base resume label *</Label>
                <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Data Engineer" />
              </div>
              <div className="space-y-2">
                <Label>Professional summary</Label>
                <Textarea
                  {...form.register("summary")}
                  rows={5}
                  placeholder="2-4 sentences."
                />
              </div>
            </div>
          </EditableSection>
        </div>
      )}
    </div>
  );
}
