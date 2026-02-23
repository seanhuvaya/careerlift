"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ProfilePage } from "@/components/profile/ProfilePage";
import { ProtectedRoute } from "@/components/auth/protected-route";
import type { DashboardTab } from "@/components/dashboard/LogoNav";
import { useApi } from "@/hooks/use-api";
import type { BaseResume } from "@/lib/api-types";
import { log } from "console";

export default function ProfilePageRoute() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const resumeIdFromUrl = searchParams.get("resume");
  const api = useApi();
  const [resumes, setResumes] = useState<BaseResume[]>([]);
  const [loading, setLoading] = useState(true);

  const setTab = useCallback((tab: DashboardTab) => {
    router.push(`/dashboard?tab=${tab}`);
  }, [router]);

  useEffect(() => {
    api
      .listBaseResumes()
      .then(setResumes)
      .catch(() => setResumes([]))
      .finally(() => setLoading(false));
  }, [api]);

  const initialSelectedId =
    resumeIdFromUrl && resumes.some((r) => r.id === resumeIdFromUrl)
      ? resumeIdFromUrl
      : resumes[0]?.id ?? null;

  const selectedIdForEditor =
    resumeIdFromUrl && resumes.some((r) => r.id === resumeIdFromUrl)
      ? resumeIdFromUrl
      : initialSelectedId;


  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50/50">
        <DashboardHeader currentTab="resumes" onTabChange={setTab} />
        <main className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-2xl font-semibold text-slate-900">Profile</h1>
          <p className="mt-1 text-slate-600">
            Edit your base resumes. Live preview updates as you type. Changes are used in Quick Tailor.
          </p>
          {loading ? (
            <p className="mt-6 text-sm text-slate-500">Loading…</p>
          ) : (
            <div className="mt-8">
              <ProfilePage
                resumes={resumes}
                initialSelectedId={selectedIdForEditor ?? initialSelectedId}
                onResumesChange={setResumes}
                onSelectResume={() => { }}
              />
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
