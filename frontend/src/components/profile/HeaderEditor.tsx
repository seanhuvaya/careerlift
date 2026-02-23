"use client";

import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { Resume } from "@/types/resume";

interface HeaderEditorProps {
  form: UseFormReturn<Resume>;
}

export function HeaderEditor({ form }: HeaderEditorProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2 sm:col-span-2">
        <Label>Name</Label>
        <Input {...form.register("header.name")} placeholder="Full name" />
      </div>
      <div className="space-y-2">
        <Label>Email</Label>
        <Input type="email" {...form.register("header.email")} placeholder="email@example.com" />
      </div>
      <div className="space-y-2">
        <Label>Phone</Label>
        <Input {...form.register("header.phone")} placeholder="+1 234 567 8900" />
      </div>
      <div className="space-y-2 sm:col-span-2">
        <Label>Location</Label>
        <Input {...form.register("header.location")} placeholder="City, Country" />
      </div>
      <div className="space-y-2">
        <Label>LinkedIn</Label>
        <Input {...form.register("header.linkedin")} placeholder="https://linkedin.com/in/..." />
      </div>
      <div className="space-y-2">
        <Label>GitHub</Label>
        <Input {...form.register("header.github")} placeholder="https://github.com/..." />
      </div>
      <div className="space-y-2">
        <Label>Website</Label>
        <Input {...form.register("header.website")} placeholder="https://..." />
      </div>
      <div className="space-y-2">
        <Label>Relocation</Label>
        <Input {...form.register("header.relocation")} placeholder="Open to remote / NYC" />
      </div>
    </div>
  );
}
