"use client";

import { useState } from "react";
import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Resume, SkillGroup } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

const defaultSkillGroup: SkillGroup = { category: "Skills", items: [] };

interface SkillsEditorProps {
  form: UseFormReturn<Resume>;
}

export function SkillsEditor({ form }: SkillsEditorProps) {
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "skills" });
  const skills = form.watch("skills") ?? [];

  return (
    <div className="space-y-4">
      {fields.map((_, index) => (
        <SkillGroupEditor
          key={_.id}
          form={form}
          index={index}
          onRemove={() => remove(index)}
          canRemove={fields.length > 1}
        />
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => append(defaultSkillGroup)}>
        <Plus className="mr-2 h-4 w-4" />
        Add skill category
      </Button>
    </div>
  );
}

function SkillGroupEditor({
  form,
  index,
  onRemove,
  canRemove,
}: {
  form: UseFormReturn<Resume>;
  index: number;
  onRemove: () => void;
  canRemove: boolean;
}) {
  const items = form.watch(`skills.${index}.items`) ?? [];
  const category = form.watch(`skills.${index}.category`);
  const [tagInput, setTagInput] = useState("");

  const addItem = () => {
    const v = tagInput.trim();
    if (!v) return;
    form.setValue(`skills.${index}.items`, [...items, v]);
    setTagInput("");
  };

  const removeItem = (i: number) => {
    form.setValue(
      `skills.${index}.items`,
      items.filter((_, j) => j !== i)
    );
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <Input
          {...form.register(`skills.${index}.category`)}
          placeholder="Category (e.g. Technical, Soft)"
          className="max-w-[200px] font-medium"
        />
        {canRemove && (
          <Button type="button" variant="ghost" size="sm" onClick={onRemove}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-3 py-1 text-sm"
          >
            {item}
            <button
              type="button"
              onClick={() => removeItem(i)}
              className="ml-1 rounded-full hover:bg-slate-300 p-0.5"
              aria-label="Remove"
            >
              ×
            </button>
          </span>
        ))}
        <div className="flex gap-1">
          <Input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addItem())}
            placeholder="Add skill..."
            className="w-32"
          />
          <Button type="button" variant="ghost" size="sm" onClick={addItem}>
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}

