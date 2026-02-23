"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useCallback } from "react";
import { motion } from "framer-motion";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { HeroCards } from "@/components/dashboard/HeroCards";
import { DashboardTabs } from "@/components/dashboard/DashboardTabs";
import { ProtectedRoute } from "@/components/auth/protected-route";
import type { DashboardTab } from "@/components/dashboard/LogoNav";

function getTabFromSearchParams(searchParams: ReturnType<typeof useSearchParams>): DashboardTab {
  const tab = searchParams.get("tab");
  if (tab === "jobs" || tab === "resumes" || tab === "history") return tab;
  return "jobs";
}

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentTab = getTabFromSearchParams(searchParams);

  const setTab = useCallback(
    (tab: DashboardTab) => {
      router.replace(`/dashboard?tab=${tab}`, { scroll: false });
    },
    [router]
  );

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50/50">
        <DashboardHeader currentTab={currentTab} onTabChange={setTab} />
        <main className="mx-auto max-w-6xl px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-slate-600">Overview and quick actions</p>
          </motion.div>

          <motion.section
            className="mt-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <HeroCards currentTab={currentTab} onTabChange={setTab} />
          </motion.section>

          <motion.section
            className="mt-10"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Content</h2>
            <DashboardTabs value={currentTab} onValueChange={setTab} />
          </motion.section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
