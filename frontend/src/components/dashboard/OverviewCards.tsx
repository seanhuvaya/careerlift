"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileStack, Briefcase, Sparkles, Zap } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { useAuth } from "@/contexts/auth-context";
import { TailorJobDialog } from "@/components/jobs/tailor-job-dialog";
import type { Job } from "@/lib/api-types";
import { useToast } from "@/hooks/use-toast";

function useCountUp(end: number, duration: number, trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start: number;
    const step = (t: number) => {
      if (!start) start = t;
      const progress = Math.min((t - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, trigger]);
  return count;
}

export function OverviewCards() {
  const api = useApi();
  const { user } = useAuth();
  const [baseCount, setBaseCount] = useState(0);
  const [jobCount, setJobCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [quickDescription, setQuickDescription] = useState("");
  const [tailorJob, setTailorJob] = useState<Job | null>(null);
  const { toast } = useToast();
  const hasBaseResumes = (user?.has_base_resumes ?? false) || baseCount > 0;

  useEffect(() => {
    Promise.all([api.listBaseResumes(), api.listJobs()])
      .then(([resumes, jobs]) => {
        setBaseCount(resumes.length);
        setJobCount(jobs.length);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [api]);

  const showQuickSetup = !loading && !hasBaseResumes;
  const countDuration = 600;
  const trigger = !loading;

  const baseNum = useCountUp(baseCount, countDuration, trigger);
  const jobNum = useCountUp(jobCount, countDuration, trigger);
  const tailoredNum = useCountUp(0, countDuration, trigger); // placeholder: no history API yet

  const cards = [
    {
      icon: FileStack,
      label: "Base Resumes",
      value: baseNum,
      cta: "New Resume",
      href: "/builder/new",
      delay: 0,
    },
    {
      icon: Briefcase,
      label: "Saved Jobs",
      value: jobNum,
      cta: "Add job",
      href: "/jobs/new",
      delay: 0.1,
    },
    {
      icon: Sparkles,
      label: "Tailored This Week",
      value: tailoredNum,
      cta: "View history",
      href: "/dashboard?tab=history",
      delay: 0.2,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {showQuickSetup && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="sm:col-span-2 lg:col-span-4"
        >
          <Card className="border-brand/30 bg-brand/5">
            <CardContent className="p-6">
              <h3 className="font-semibold text-slate-900">Quick Setup</h3>
              <p className="mt-1 text-sm text-slate-600">
                Create your first base resume to start tailoring for jobs.
              </p>
              <Button asChild className="mt-4 bg-brand hover:bg-brand/90">
                <Link href="/builder/new">New Resume</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
      {cards.map(({ icon: Icon, label, value, cta, href, delay }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: delay }}
        >
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardContent className="p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-3 text-2xl font-bold tabular-nums text-slate-900">{value}</p>
              <p className="text-sm text-slate-600">{label}</p>
              <Button asChild variant="outline" size="sm" className="mt-3">
                <Link href={href}>{cta}</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ))}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card className="h-full transition-shadow hover:shadow-md">
          <CardContent className="p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Zap className="h-5 w-5" />
            </div>
            <p className="mt-3 font-semibold text-slate-900">Quick Tailor</p>
            <p className="text-sm text-slate-600">Paste a job description</p>
            <QuickTailorInput
              value={quickDescription}
              onChange={setQuickDescription}
              disabled={!hasBaseResumes}
              onTailorNow={async () => {
                if (!quickDescription.trim()) return;
                try {
                  const job = await api.createJob({ job_description: quickDescription.trim() });
                  setTailorJob(job);
                  setJobCount((c) => c + 1);
                } catch (e) {
                  toast({
                    title: "Error",
                    description: e instanceof Error ? e.message : "Failed to create job",
                    variant: "destructive",
                  });
                }
              }}
            />
          </CardContent>
        </Card>
      </motion.div>

      {tailorJob && (
        <TailorJobDialog
          job={tailorJob}
          open={!!tailorJob}
          onOpenChange={(open) => !open && setTailorJob(null)}
          onDone={() => {
            setTailorJob(null);
            setQuickDescription("");
          }}
        />
      )}
    </div>
  );
}

function QuickTailorInput({
  value,
  onChange,
  disabled,
  onTailorNow,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled: boolean;
  onTailorNow: () => Promise<void>;
}) {
  const [loading, setLoading] = useState(false);
  return (
    <div className="mt-3 flex gap-2">
      <Input
        placeholder={disabled ? "Create a base resume first" : "Paste job description…"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="flex-1"
      />
      <Button
        size="sm"
        disabled={disabled || !value.trim()}
        onClick={async () => {
          setLoading(true);
          await onTailorNow();
          setLoading(false);
        }}
      >
        {loading ? "…" : "Tailor now"}
      </Button>
    </div>
  );
}
