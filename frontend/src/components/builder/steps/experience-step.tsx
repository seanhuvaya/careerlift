"use client";

import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Resume, ExperienceItem } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

function nextId(resume: Resume): number {
  const ids = resume.experience?.map((e) => e.id) ?? [];
  return ids.length ? Math.max(0, ...ids) + 1 : 1;
}

const defaultItem: ExperienceItem = {
  id: 0,
  organization: "",
  location: "",
  position: "",
  startDate: "",
  endDate: "",
  current: false,
  highlights: [],
};

export function ExperienceStep({ form }: { form: UseFormReturn<Resume> }) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "experience",
  });

  const handleAppend = () => {
    const resume = form.getValues();
    append({ ...defaultItem, id: nextId(resume) });
  };

  return (
    <section className="space-y-4">
      <h3 className="text-xl font-bold text-slate-900">Work Experience</h3>
      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-border p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Experience #{index + 1}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>Organization</Label>
              <Input {...form.register(`experience.${index}.organization`)} placeholder="Company name" />
            </div>
            <div className="space-y-2">
              <Label>Position</Label>
              <Input {...form.register(`experience.${index}.position`)} placeholder="Job title" />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input {...form.register(`experience.${index}.location`)} placeholder="City or Remote" />
            </div>
            <div className="space-y-2">
              <Label>Start date</Label>
              <Input {...form.register(`experience.${index}.startDate`)} placeholder="2024" />
            </div>
            <div className="space-y-2">
              <Label>End date</Label>
              <Input {...form.register(`experience.${index}.endDate`)} placeholder="Present" />
            </div>
          </div>
          <HighlightsEditor form={form} path={`experience.${index}.highlights`} />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={handleAppend}>
        <Plus className="mr-2 h-4 w-4" />
        Add experience
      </Button>
    </section>
  );
}

function HighlightsEditor({
  form,
  path,
}: {
  form: UseFormReturn<Resume>;
  path: `experience.${number}.highlights`;
}) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: path as never,
  });
  return (
    <div className="space-y-2">
      <Label className="text-xs">Highlights (bullets)</Label>
      {fields.map((_, i) => (
        <div key={i} className="flex gap-2">
          <Input {...form.register(`${path}.${i}`)} placeholder={`Bullet ${i + 1}`} className="flex-1" />
          <Button type="button" variant="ghost" size="sm" onClick={() => remove(i)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="ghost" size="sm" onClick={() => append("" as never)}>
        <Plus className="mr-2 h-4 w-4" />
        Add bullet
      </Button>
    </div>
  );
}
