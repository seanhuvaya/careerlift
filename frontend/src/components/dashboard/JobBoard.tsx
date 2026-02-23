"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useApi } from "@/hooks/use-api";
import type { Job, ApplicationStatus } from "@/lib/api-types";
import { useToast } from "@/hooks/use-toast";
import { FileEdit, Pencil, Plus } from "lucide-react";
import { TailorJobDialog } from "@/components/jobs/tailor-job-dialog";

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  to_apply: "To apply",
  applied: "Applied",
  interviewing: "Interviewing",
  offer: "Offer",
  rejected: "Rejected",
};

export function JobBoard() {
  const api = useApi();
  const { toast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [tailorJob, setTailorJob] = useState<Job | null>(null);

  const fetchJobs = () => {
    api
      .listJobs()
      .then(setJobs)
      .catch((e) => {
        toast({
          title: "Error",
          description: e instanceof Error ? e.message : "Failed to load jobs",
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchJobs();
  }, [api]);

  const handleStatusChange = async (jobId: string, status: ApplicationStatus) => {
    try {
      const updated = await api.updateJob(jobId, { application_status: status });
      setJobs((prev) => prev.map((j) => (j.id === jobId ? updated : j)));
      toast({ title: "Updated", description: "Status updated." });
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to update",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 rounded-lg bg-slate-100 animate-pulse" />
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-12 text-center">
        <p className="font-medium text-slate-700">No jobs yet</p>
        <p className="text-sm text-slate-500">Add your first job to start tracking and tailoring.</p>
        <Button asChild className="mt-4">
          <Link href="/jobs/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Job
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <Button asChild size="sm">
          <Link href="/jobs/new">
            <Plus className="mr-2 h-4 w-4" />
            Add job
          </Link>
        </Button>
      </div>
      <ul className="space-y-2">
        {jobs.map((job, i) => (
          <motion.li
            key={job.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="transition-shadow hover:shadow-sm">
              <CardContent className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-slate-900">{job.job_title}</p>
                  <p className="text-sm text-slate-500">{job.company_name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Select
                    value={job.application_status}
                    onValueChange={(v) => handleStatusChange(job.id, v as ApplicationStatus)}
                  >
                    <SelectTrigger className="w-[130px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(Object.entries(STATUS_LABELS) as [ApplicationStatus, string][]).map(
                        ([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/jobs/${job.id}/edit`}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setTailorJob(job)}
                  >
                    <FileEdit className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.li>
        ))}
      </ul>

      {tailorJob && (
        <TailorJobDialog
          job={tailorJob}
          open={!!tailorJob}
          onOpenChange={(open) => !open && setTailorJob(null)}
          onDone={() => setTailorJob(null)}
        />
      )}
    </div>
  );
}
