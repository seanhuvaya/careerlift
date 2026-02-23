"use client";

import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Resume } from "@/types/resume";

export function SummaryStep({
  form,
  label,
  onLabelChange,
}: {
  form: UseFormReturn<Resume>;
  label: string;
  onLabelChange: (value: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Base resume label *</Label>
        <Input
          value={label}
          onChange={(e) => onLabelChange(e.target.value)}
          placeholder="e.g. Data Engineer, Backend SWE"
        />
      </div>

      <div className="space-y-2">
        <Label>Professional summary</Label>
        <Textarea
          {...form.register("summary")}
          rows={5}
          placeholder="2-4 sentences summarizing your experience and goals."
        />
      </div>
    </div>
  );
}
