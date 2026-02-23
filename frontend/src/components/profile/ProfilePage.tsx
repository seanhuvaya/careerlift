"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { useApi } from "@/hooks/use-api";
import type { BaseResume } from "@/lib/api-types";
import type { Resume } from "@/types/resume";
import { defaultResume } from "@/types/resume";
import { resumeSchema } from "@/lib/resume/resume-schema";
import { baseResumeToResume } from "@/lib/resume/adapters";
import { BaseResumeSelector, getPrimaryResumeId, setPrimaryResumeId } from "./BaseResumeSelector";
import { LivePreview } from "./LivePreview";
import { EditableSections } from "./EditableSections";
import { Button } from "@/components/ui/button";

interface ProfilePageProps {
  resumes: BaseResume[];
  initialSelectedId: string | null;
  onResumesChange: (resumes: BaseResume[]) => void;
  onSelectResume: (id: string) => void;
}

export function ProfilePage({
  resumes,
  initialSelectedId,
  onResumesChange,
  onSelectResume,
}: ProfilePageProps) {
  const api = useApi();
  const { toast } = useToast();
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId);
  const [primaryId, setPrimaryId] = useState<string | null>(null);
  const [label, setLabel] = useState("");
  const [saving, setSaving] = useState(false);

  const selectedResume = resumes.find((r) => r.id === selectedId);
  const resumeData: Resume = selectedResume
    ? baseResumeToResume(selectedResume)
    : defaultResume;

  const form = useForm<Resume>({
    resolver: zodResolver(resumeSchema),
    defaultValues: resumeData,
  });

  useEffect(() => {
    setPrimaryId(getPrimaryResumeId());
  }, []);

  useEffect(() => {
    if (initialSelectedId && resumes.some((r) => r.id === initialSelectedId)) {
      setSelectedId(initialSelectedId);
    } else if (resumes.length && !selectedId) {
      setSelectedId(resumes[0].id);
    }
  }, [initialSelectedId, resumes, selectedId]);

  useEffect(() => {
    if (selectedResume) {
      form.reset(baseResumeToResume(selectedResume));
      setLabel(selectedResume.label);
    }
  }, [selectedResume?.id, form]);

  const handleSelect = useCallback(
    (id: string) => {
      setSelectedId(id);
      onSelectResume(id);
      const r = resumes.find((res) => res.id === id);
      if (r) setLabel(r.label);
    },
    [onSelectResume, resumes]
  );

  const handleSetPrimary = useCallback((id: string) => {
    setPrimaryResumeId(id);
    setPrimaryId(id);
    toast({ title: "Primary resume set", description: "Used by default for Quick Tailor." });
  }, [toast]);

  const saveResume = useCallback(async () => {
    if (!selectedId) return;
    setSaving(true);
    try {
      const values = form.getValues();
      await api.updateBaseResume(selectedId, {
        label: label.trim() || "Untitled",
        resume: values,
      });
      const updated = await api.getBaseResume(selectedId);
      onResumesChange(resumes.map((r) => (r.id === selectedId ? updated : r)));
      toast({ title: "Saved", description: "Resume updated." });
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to save",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  }, [selectedId, label, form, api, onResumesChange, resumes, toast]);

  const handleDelete = useCallback(
    async (id: string) => {
      try {
        await api.deleteBaseResume(id);
        onResumesChange(resumes.filter((r) => r.id !== id));
        if (selectedId === id) {
          setSelectedId(resumes[0]?.id ?? null);
          if (resumes[0]) setLabel(resumes[0].label);
        }
        toast({ title: "Deleted", description: "Base resume removed." });
      } catch (e) {
        toast({
          title: "Error",
          description: e instanceof Error ? e.message : "Failed to delete",
          variant: "destructive",
        });
      }
    },
    [api, onResumesChange, resumes, selectedId, toast]
  );

  if (resumes.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-12 text-center">
        <p className="font-medium text-slate-700">No base resumes yet</p>
        <p className="mt-1 text-sm text-slate-500">Create your first resume to edit and use in Quick Tailor.</p>
        <Button asChild className="mt-4">
          <Link href="/builder/new">Upload resume</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <BaseResumeSelector
          resumes={resumes}
          selectedId={selectedId}
          onSelect={handleSelect}
          primaryId={primaryId}
          onSetPrimary={handleSetPrimary}
          label={label}
          onLabelChange={setLabel}
          onDelete={handleDelete}
        />
      </div>

      {selectedId && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <EditableSections form={form} onSaveSection={saveResume} saving={saving} />
          <LivePreview data={form.watch()} />
        </div>
      )}

      {!selectedId && (
        <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-12 text-center text-slate-500">
          Select a resume to edit
        </div>
      )}
    </div>
  );
}
