"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileStack, Briefcase, Sparkles } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import type { DashboardTab } from "./LogoNav";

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

interface HeroCardsProps {
  currentTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
}

export function HeroCards({ currentTab, onTabChange }: HeroCardsProps) {
  const api = useApi();
  const [resumeCount, setResumeCount] = useState(0);
  const [jobCount, setJobCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.listBaseResumes(), api.listJobs()])
      .then(([resumes, jobs]) => {
        setResumeCount(resumes.length);
        setJobCount(jobs.length);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [api]);

  const countDuration = 600;
  const trigger = !loading;
  const baseNum = useCountUp(resumeCount, countDuration, trigger);
  const jobNum = useCountUp(jobCount, countDuration, trigger);
  const tailoredNum = useCountUp(0, countDuration, trigger);

  const handleCardClick = (tab: DashboardTab) => {
    onTabChange(tab);
  };

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0 }}
        >
          <Card
            role="button"
            tabIndex={0}
            className="h-full cursor-pointer transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand/20"
            onClick={() => handleCardClick("resumes")}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleCardClick("resumes")}
          >
            <CardContent className="p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <FileStack className="h-5 w-5" />
              </div>
              <p className="mt-3 text-2xl font-bold tabular-nums text-slate-900">{baseNum}</p>
              <p className="text-sm text-slate-600">Resumes</p>
              <Button variant="outline" size="sm" className="mt-3" asChild onClick={(e) => e.stopPropagation()}>
                <Link href="/dashboard?tab=resumes">View</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <Card
            role="button"
            tabIndex={0}
            className="h-full cursor-pointer transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand/20"
            onClick={() => handleCardClick("jobs")}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleCardClick("jobs")}
          >
            <CardContent className="p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Briefcase className="h-5 w-5" />
              </div>
              <p className="mt-3 text-2xl font-bold tabular-nums text-slate-900">{jobNum}</p>
              <p className="text-sm text-slate-600">Jobs</p>
              <Button variant="outline" size="sm" className="mt-3" asChild onClick={(e) => e.stopPropagation()}>
                <Link href="/dashboard?tab=jobs">View</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card
            role="button"
            tabIndex={0}
            className="h-full cursor-pointer transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand/20"
            onClick={() => handleCardClick("history")}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleCardClick("history")}
          >
            <CardContent className="p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="mt-3 text-2xl font-bold tabular-nums text-slate-900">{tailoredNum}</p>
              <p className="text-sm text-slate-600">Tailors</p>
              <Button variant="outline" size="sm" className="mt-3" asChild onClick={(e) => e.stopPropagation()}>
                <Link href="/dashboard?tab=history">View</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="mt-6"
      >
        <Link href="/quick-tailor" className="block">
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-brand/30 bg-brand/5 py-8 px-6 text-center transition-colors hover:border-brand/50 hover:bg-brand/10 sm:flex-row sm:gap-4">
            <Sparkles className="h-10 w-10 text-brand shrink-0" />
            <div>
              <p className="text-lg font-semibold text-slate-900">Quick Tailor</p>
              <p className="text-sm text-slate-600">Paste a job description, pick a resume, and get a tailored version in one place.</p>
            </div>
            <Button size="lg" className="mt-4 sm:mt-0 shrink-0 bg-brand hover:bg-brand/90">
              Open Quick Tailor
            </Button>
          </div>
        </Link>
      </motion.div>
    </>
  );
}
