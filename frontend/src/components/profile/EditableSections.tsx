"use client";

import { UseFormReturn } from "react-hook-form";
import type { Resume } from "@/types/resume";
import { EditableSection } from "./EditableSection";
import { HeaderEditor } from "./HeaderEditor";
import { SummaryEditor } from "./SummaryEditor";
import { ExperienceEditor } from "./ExperienceEditor";
import { EducationEditor } from "./EducationEditor";
import { ProjectEditor } from "./ProjectEditor";
import { CertificationEditor } from "./CertificationEditor";
import { SkillsEditor } from "./SkillsEditor";
interface EditableSectionsProps {
  form: UseFormReturn<Resume>;
  onSaveSection: () => Promise<void>;
  saving: boolean;
}

function headerPreview(data: Resume) {
  const h = data.header;
  const parts = [h?.name, h?.email, h?.phone].filter(Boolean);
  return parts.length ? parts.join(" · ") : "—";
}

function summaryPreview(data: Resume) {
  const s = data.summary;
  if (!s?.trim()) return "—";
  return s.length > 80 ? s.slice(0, 80) + "…" : s;
}

function experiencePreview(data: Resume) {
  const exp = data.experience?.[0];
  if (!exp) return "—";
  return [exp.position, exp.organization].filter(Boolean).join(" at ") || "—";
}

function educationPreview(data: Resume) {
  const ed = data.education?.[0];
  if (!ed) return "—";
  return [ed.degree, ed.school].filter(Boolean).join(" · ") || "—";
}

function projectsPreview(data: Resume) {
  const proj = data.projects?.[0];
  if (!proj?.name) return "—";
  return proj.name + (proj.githubLink ? " (GitHub)" : "");
}

function certificationsPreview(data: Resume) {
  const certs = data.certifications ?? [];
  if (!certs.length) return "—";
  return certs.slice(0, 2).map((c) => c.title).filter(Boolean).join(", ") + (certs.length > 2 ? "…" : "");
}

function skillsPreview(data: Resume) {
  const groups = data.skills ?? [];
  const items = groups.flatMap((g) => g.items ?? []);
  if (!items.length) return "—";
  return items.slice(0, 6).join(", ") + (items.length > 6 ? "…" : "");
}

export function EditableSections({ form, onSaveSection, saving }: EditableSectionsProps) {
  const data = form.watch();

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-slate-900">Editable sections</h2>
      <EditableSection
        title="Header"
        preview={headerPreview(data)}
        onSave={onSaveSection}
        saving={saving}
      >
        <HeaderEditor form={form} />
      </EditableSection>
      <EditableSection
        title="Summary"
        preview={summaryPreview(data)}
        onSave={onSaveSection}
        saving={saving}
      >
        <SummaryEditor form={form} />
      </EditableSection>
      <EditableSection
        title="Experience"
        preview={experiencePreview(data)}
        onSave={onSaveSection}
        saving={saving}
      >
        <ExperienceEditor form={form} />
      </EditableSection>
      <EditableSection
        title="Education"
        preview={educationPreview(data)}
        onSave={onSaveSection}
        saving={saving}
      >
        <EducationEditor form={form} />
      </EditableSection>
      <EditableSection
        title="Projects"
        preview={projectsPreview(data)}
        onSave={onSaveSection}
        saving={saving}
      >
        <ProjectEditor form={form} />
      </EditableSection>
      <EditableSection
        title="Certifications"
        preview={certificationsPreview(data)}
        onSave={onSaveSection}
        saving={saving}
      >
        <CertificationEditor form={form} />
      </EditableSection>
      <EditableSection
        title="Skills"
        preview={skillsPreview(data)}
        onSave={onSaveSection}
        saving={saving}
      >
        <SkillsEditor form={form} />
      </EditableSection>
    </div>
  );
}
