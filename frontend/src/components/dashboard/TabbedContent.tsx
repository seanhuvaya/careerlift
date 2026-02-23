"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BaseResumeList } from "./BaseResumeList";
import { JobBoard } from "./JobBoard";
import { TailoringHistory } from "./TailoringHistory";
import { FileText, Briefcase, History } from "lucide-react";

export function TabbedContent({ defaultTab = "resumes" }: { defaultTab?: string }) {
  return (
    <Tabs defaultValue={defaultTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3 max-w-md">
        <TabsTrigger value="resumes" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Your Base Resumes
        </TabsTrigger>
        <TabsTrigger value="jobs" className="flex items-center gap-2">
          <Briefcase className="h-4 w-4" />
          Saved Jobs
        </TabsTrigger>
        <TabsTrigger value="history" className="flex items-center gap-2">
          <History className="h-4 w-4" />
          Tailoring History
        </TabsTrigger>
      </TabsList>
      <TabsContent value="resumes" className="mt-6">
        <BaseResumeList />
      </TabsContent>
      <TabsContent value="jobs" className="mt-6">
        <JobBoard />
      </TabsContent>
      <TabsContent value="history" className="mt-6" id="history">
        <TailoringHistory />
      </TabsContent>
    </Tabs>
  );
}
