"use client";

import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Resume, ProjectItem } from "@/types/resume";
import { HighlightsEditor } from "./HighlightsEditor";
import { Plus, Trash2 } from "lucide-react";

const defaultProjectItem: ProjectItem = {
  name: "",
  highlights: [],
  githubLink: "",
  websiteLink: "",
};

interface ProjectEditorProps {
  form: UseFormReturn<Resume>;
}

export function ProjectEditor({ form }: ProjectEditorProps) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "projects",
  });

  const handleAppend = () => {
    append(defaultProjectItem);
  };

  return (
    <div className="space-y-6">
      {fields.map((proj, projIndex) => (
        <div key={proj.id} className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Project #{projIndex + 1}</span>
            {fields.length > 1 && (
              <Button type="button" variant="ghost" size="sm" onClick={() => remove(projIndex)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>Project name</Label>
              <Input {...form.register(`projects.${projIndex}.name`)} placeholder="e.g., NYC 311 Pipeline" />
            </div>
            <div className="space-y-2">
              <Label>GitHub link</Label>
              <Input {...form.register(`projects.${projIndex}.githubLink`)} placeholder="https://github.com/..." />
            </div>
            <div className="space-y-2">
              <Label>Website link</Label>
              <Input {...form.register(`projects.${projIndex}.websiteLink`)} placeholder="https://project.com" />
            </div>
          </div>
          <HighlightsEditor form={form} path={`projects.${projIndex}.highlights`} />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={handleAppend}>
        <Plus className="mr-2 h-4 w-4" />
        Add project
      </Button>
    </div>
  );
}
