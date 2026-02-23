"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BaseResumeList } from "./BaseResumeList";
import { JobBoard } from "./JobBoard";
import { TailoringHistory } from "./TailoringHistory";
import { FileText, Briefcase, History } from "lucide-react";
import type { DashboardTab } from "./LogoNav";
import { cn } from "@/lib/utils";

interface DashboardTabsProps {
  value: DashboardTab;
  onValueChange: (tab: DashboardTab) => void;
  className?: string;
}

export function DashboardTabs({ value, onValueChange, className }: DashboardTabsProps) {
  return (
    <Tabs
      value={value}
      onValueChange={(v) => onValueChange(v as DashboardTab)}
      className={cn("w-full", className)}
    >
      <TabsList className="inline-flex h-11 w-full max-w-md items-center justify-start rounded-lg bg-slate-100 p-1 text-slate-600 sm:w-auto">
        <TabsTrigger value="jobs" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm">
          <Briefcase className="h-4 w-4" />
          Jobs
        </TabsTrigger>
        <TabsTrigger value="resumes" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm">
          <FileText className="h-4 w-4" />
          Resumes
        </TabsTrigger>
        <TabsTrigger value="history" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm">
          <History className="h-4 w-4" />
          History
        </TabsTrigger>
      </TabsList>
      <TabsContent value="jobs" className="mt-6">
        <JobBoard />
      </TabsContent>
      <TabsContent value="resumes" className="mt-6">
        <BaseResumeList />
      </TabsContent>
      <TabsContent value="history" className="mt-6">
        <TailoringHistory />
      </TabsContent>
    </Tabs>
  );
}
