"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import { TailorJobDialog } from "@/components/jobs/tailor-job-dialog";
import type { Job } from "@/lib/api-types";
import { useToast } from "@/hooks/use-toast";

export function QuickTailorForm({
  disabled,
  onJobCreated,
}: {
  disabled: boolean;
  onJobCreated?: () => void;
}) {
  const api = useApi();
  const { toast } = useToast();
  const [description, setDescription] = useState("");
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTailor = async () => {
    if (!description.trim()) return;
    setLoading(true);
    try {
      const newJob = await api.createJob({ job_description: description.trim() });
      setJob(newJob);
      onJobCreated?.();
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to create job",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex gap-2">
        <Input
          placeholder={disabled ? "Create a base resume first" : "Paste job description…"}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={disabled}
          className="flex-1"
        />
        <Button size="sm" disabled={disabled || !description.trim()} onClick={handleTailor}>
          {loading ? "…" : "Tailor now"}
        </Button>
      </div>
      {job && (
        <TailorJobDialog
          job={job}
          open={!!job}
          onOpenChange={(open) => !open && setJob(null)}
          onDone={() => {
            setJob(null);
            setDescription("");
          }}
        />
      )}
    </>
  );
}
