"use client";

import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Resume, CertificationItem } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

const defaultCertification: CertificationItem = {
  title: "",
  date: "",
};

interface CertificationEditorProps {
  form: UseFormReturn<Resume>;
}

export function CertificationEditor({ form }: CertificationEditorProps) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "certifications",
  });

  const handleAppend = () => {
    append(defaultCertification);
  };

  return (
    <div className="space-y-6">
      {fields.map((cert, certIndex) => (
        <div key={cert.id} className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Certification #{certIndex + 1}</span>
            {fields.length > 1 && (
              <Button type="button" variant="ghost" size="sm" onClick={() => remove(certIndex)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>Title</Label>
              <Input {...form.register(`certifications.${certIndex}.title`)} placeholder="e.g., AWS Certified Solutions Architect" />
            </div>
            <div className="space-y-2">
              <Label>Date</Label>
              <Input {...form.register(`certifications.${certIndex}.date`)} placeholder="Dec 2025" />
            </div>
          </div>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={handleAppend}>
        <Plus className="mr-2 h-4 w-4" />
        Add certification
      </Button>
    </div>
  );
}
