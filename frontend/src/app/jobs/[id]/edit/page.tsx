"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useApi } from "@/hooks/use-api";
import { ProtectedRoute } from "@/components/auth/protected-route";
import type { Job } from "@/lib/api-types";
import { useToast } from "@/hooks/use-toast";

const DEBOUNCE_MS = 800;

export default function EditJobPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [job, setJob] = useState<Job | null>(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { toast } = useToast();
  const api = useApi();

  const saveDescription = useCallback(
    async (text: string) => {
      try {
        const updated = await api.updateJob(id, { job_description: text });
        setJob(updated);
        toast({ title: "Saved", description: "Job description updated." });
      } catch (e) {
        toast({
          title: "Error",
          description: e instanceof Error ? e.message : "Failed to save",
          variant: "destructive",
        });
      }
    },
    [id, api, toast]
  );

  useEffect(() => {
    api.getJob(id)
      .then((j) => {
        setJob(j);
        setDescription(j.job_description);
      })
      .catch(() => router.push("/jobs"))
      .finally(() => setLoading(false));
  }, [id, api, router]);

  useEffect(() => {
    if (!job || description === job.job_description) return;
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      saveDescription(description);
      saveTimeoutRef.current = null;
    }, DEBOUNCE_MS);
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, [description, job, saveDescription]);

  if (loading || !job) {
    return (
      <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1 py-8 flex items-center justify-center">
          <p className="text-muted-foreground">Loading…</p>
        </main>
      </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-2xl px-4">
          <Button variant="ghost" asChild>
            <Link href="/jobs">← Jobs</Link>
          </Button>
          <h1 className="mt-4 text-2xl font-semibold">{job.job_title}</h1>
          <p className="text-muted-foreground">{job.company_name}</p>
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Job description</CardTitle>
              <p className="text-sm text-muted-foreground">
                Edits are auto-saved after you stop typing.
              </p>
            </CardHeader>
            <CardContent>
              <Label htmlFor="desc" className="sr-only">Job description</Label>
              <Textarea
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={12}
                className="font-mono text-sm"
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
    </ProtectedRoute>
  );
}
