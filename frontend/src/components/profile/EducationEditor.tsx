"use client";

import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Resume, EducationItem } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

const defaultEducation: EducationItem = {
  school: "",
  degree: "",
  startDate: "",
  endDate: "",
  location: "",
};

interface EducationEditorProps {
  form: UseFormReturn<Resume>;
}

export function EducationEditor({ form }: EducationEditorProps) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "education" });

  return (
    <div className="space-y-4">
      {fields.map((_, index) => (
        <div key={_.id} className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-600">Education #{index + 1}</span>
            {fields.length > 1 && (
              <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>School</Label>
              <Input {...form.register(`education.${index}.school`)} placeholder="University name" />
            </div>
            <div className="space-y-2">
              <Label>Degree</Label>
              <Input {...form.register(`education.${index}.degree`)} placeholder="e.g. B.S. Computer Science" />
            </div>
            <div className="space-y-2">
              <Label>Start date</Label>
              <Input {...form.register(`education.${index}.startDate`)} placeholder="2020" />
            </div>
            <div className="space-y-2">
              <Label>End date</Label>
              <Input {...form.register(`education.${index}.endDate`)} placeholder="2024" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Location</Label>
              <Input {...form.register(`education.${index}.location`)} placeholder="City, State" />
            </div>
          </div>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => append(defaultEducation)}>
        <Plus className="mr-2 h-4 w-4" />
        Add education
      </Button>
    </div>
  );
}
