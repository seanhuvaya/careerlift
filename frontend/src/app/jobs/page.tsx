"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { ProtectedRoute } from "@/components/auth/protected-route";

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  to_apply: "To apply",
  applied: "Applied",
  interviewing: "Interviewing",
  offer: "Offer",
  rejected: "Rejected",
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [tailorJob, setTailorJob] = useState<Job | null>(null);
  const { toast } = useToast();
  const api = useApi();

  const fetchJobs = async () => {
    try {
      const data = await api.listJobs();
      setJobs(data);
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to load jobs",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStatusChange = async (jobId: string, status: ApplicationStatus) => {
    try {
      const updated = await api.updateJob(jobId, { application_status: status });
      setJobs((prev) => prev.map((j) => (j.id === jobId ? updated : j)));
      toast({ title: "Updated", description: "Job status updated." });
    } catch (e) {
      toast({
        title: "Error",
        description: e instanceof Error ? e.message : "Failed to update",
        variant: "destructive",
      });
    }
  };

  return (
    <ProtectedRoute>
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">Jobs</h1>
              <p className="text-muted-foreground">
                Saved jobs and application status. Tailor your resume for any job.
              </p>
            </div>
            <Button asChild>
              <Link href="/jobs/new">
                <Plus className="mr-2 h-4 w-4" />
                Add job
              </Link>
            </Button>
          </div>

          {loading ? (
            <p className="mt-6 text-muted-foreground">Loading…</p>
          ) : jobs.length === 0 ? (
            <Card className="mt-6">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No jobs yet.</p>
                <Button asChild className="mt-4">
                  <Link href="/jobs/new">Add your first job</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="mt-6 space-y-3">
              {jobs.map((job) => (
                <Card key={job.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <CardTitle className="text-base">{job.job_title}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {job.company_name}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Select
                          value={job.application_status}
                          onValueChange={(v) =>
                            handleStatusChange(job.id, v as ApplicationStatus)
                          }
                        >
                          <SelectTrigger className="w-[140px]">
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
                            <Pencil className="mr-1 h-4 w-4" />
                            Edit
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setTailorJob(job)}
                        >
                          <FileEdit className="mr-1 h-4 w-4" />
                          Tailor resume
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                      {job.job_description}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Updated {new Date(job.updated_at).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      {tailorJob && (
        <TailorJobDialog
          job={tailorJob}
          open={!!tailorJob}
          onOpenChange={(open) => !open && setTailorJob(null)}
          onDone={() => {
            setTailorJob(null);
          }}
        />
      )}
    </div>
    </ProtectedRoute>
  );
}
