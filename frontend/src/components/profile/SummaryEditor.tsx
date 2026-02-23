"use client";

import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Resume } from "@/types/resume";

interface SummaryEditorProps {
  form: UseFormReturn<Resume>;
}

export function SummaryEditor({ form }: SummaryEditorProps) {
  return (
    <div className="space-y-2">
      <Label>Professional summary</Label>
      <Textarea
        {...form.register("summary")}
        rows={6}
        placeholder="2–4 sentences summarizing your experience and goals."
        className="resize-y"
      />
    </div>
  );
}
