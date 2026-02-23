"use client";

import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Resume, ExperienceItem } from "@/types/resume";
import { HighlightsEditor } from "./HighlightsEditor";
import { Plus, Trash2 } from "lucide-react";

function nextId(resume: Resume): number {
  const ids = resume.experience?.map((e) => e.id) ?? [];
  return ids.length ? Math.max(0, ...ids) + 1 : 1;
}

const defaultExperienceItem: ExperienceItem = {
  id: 0,
  organization: "",
  location: "",
  position: "",
  startDate: "",
  endDate: "",
  current: false,
  highlights: [],
};

interface ExperienceEditorProps {
  form: UseFormReturn<Resume>;
}

export function ExperienceEditor({ form }: ExperienceEditorProps) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "experience" });

  const handleAppend = () => {
    const resume = form.getValues();
    append({ ...defaultExperienceItem, id: nextId(resume) });
  };

  return (
    <div className="space-y-6">
      {fields.map((exp, expIndex) => (
        <div key={exp.id} className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Experience #{expIndex + 1}</span>
            {fields.length > 1 && (
              <Button type="button" variant="ghost" size="sm" onClick={() => remove(expIndex)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>Organization</Label>
              <Input {...form.register(`experience.${expIndex}.organization`)} placeholder="Company name" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Position</Label>
              <Input {...form.register(`experience.${expIndex}.position`)} placeholder="Job title" />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input {...form.register(`experience.${expIndex}.location`)} placeholder="City or Remote" />
            </div>
            <div className="space-y-2">
              <Label>Start date</Label>
              <Input {...form.register(`experience.${expIndex}.startDate`)} placeholder="2024" />
            </div>
            <div className="space-y-2">
              <Label>End date</Label>
              <Input {...form.register(`experience.${expIndex}.endDate`)} placeholder="Present" />
            </div>
            <div className="space-y-2 flex items-center gap-2">
              <input
                type="checkbox"
                {...form.register(`experience.${expIndex}.current`)}
                id={`exp-${expIndex}-current`}
                className="h-4 w-4"
              />
              <Label htmlFor={`exp-${expIndex}-current`}>Current role</Label>
            </div>
          </div>
          <HighlightsEditor form={form} path={`experience.${expIndex}.highlights`} />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={handleAppend}>
        <Plus className="mr-2 h-4 w-4" />
        Add experience
      </Button>
    </div>
  );
}
