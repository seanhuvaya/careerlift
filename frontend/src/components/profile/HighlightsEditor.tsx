"use client";

import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Resume } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

/** Path to a highlights array on Resume (e.g. experience.0.highlights or projects.0.highlights). */
export type HighlightsPath =
  | `experience.${number}.highlights`
  | `projects.${number}.highlights`;

interface HighlightsEditorProps {
  form: UseFormReturn<Resume>;
  path: HighlightsPath;
}

export function HighlightsEditor({ form, path }: HighlightsEditorProps) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: path as never,
  });
  return (
    <div className="mt-4 space-y-2">
      <Label className="text-xs">Highlights</Label>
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
