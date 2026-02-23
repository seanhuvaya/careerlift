"use client";

import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Resume, ProjectItem } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

const defaultProject: ProjectItem = {
  name: "",
  highlights: [],
  githubLink: "",
  websiteLink: "",
};

export function ProjectsStep({ form }: { form: UseFormReturn<Resume> }) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "projects",
  });

  return (
    <div className="space-y-6">
      {fields.map((field, index) => (
        <div key={field.id} className="rounded-lg border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Project #{index + 1}</span>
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
              <Label>Project name</Label>
              <Input {...form.register(`projects.${index}.name`)} placeholder="Project name" />
            </div>
            <div className="space-y-2">
              <Label>GitHub link</Label>
              <Input {...form.register(`projects.${index}.githubLink`)} placeholder="https://github.com/..." />
            </div>
            <div className="space-y-2">
              <Label>Website link</Label>
              <Input {...form.register(`projects.${index}.websiteLink`)} placeholder="https://..." />
            </div>
          </div>
          <HighlightsEditor form={form} path={`projects.${index}.highlights`} />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => append(defaultProject)}>
        <Plus className="mr-2 h-4 w-4" />
        Add project
      </Button>
    </div>
  );
}

function HighlightsEditor({
  form,
  path,
}: {
  form: UseFormReturn<Resume>;
  path: `projects.${number}.highlights`;
}) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: path as never,
  });
  return (
    <div className="mt-3 space-y-2">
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
