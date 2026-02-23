"use client";

import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { Resume } from "@/types/resume";

export function SkillsStep({ form }: { form: UseFormReturn<Resume> }) {
  const skills = form.watch("skills") ?? [];
  const firstGroup = skills[0];
  const items = firstGroup?.items ?? [];
  const skillString = items.join(", ");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const list = value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (skills.length === 0) {
      form.setValue("skills", [{ category: "Skills", items: list }]);
    } else {
      form.setValue("skills.0.items", list);
    }
  };

  return (
    <div className="space-y-4">
      <Label>Skills (comma-separated)</Label>
      <Input
        value={skillString}
        onChange={handleChange}
        placeholder="Python, SQL, AWS, React, ..."
      />
      {items.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {items.length} skill(s) entered.
        </p>
      )}
    </div>
  );
}
