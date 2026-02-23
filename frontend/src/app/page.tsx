"use client";

import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Hero } from "@/components/landing/Hero";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { DemoMockup } from "@/components/landing/DemoMockup";
import { Timeline } from "@/components/landing/Timeline";
import { CTASection } from "@/components/landing/CTASection";
import { useAuth } from "@/contexts/auth-context";

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();
  const showOnboardingPrompt = isAuthenticated && user && !user.has_base_resumes;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Nav />
      <main className="flex-1">
        <Hero />
        <FeaturesSection />
        <DemoMockup />
        <Timeline />
        <CTASection />
        {showOnboardingPrompt && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-lg text-sm text-slate-600">
            No base resume yet.{" "}
                <Link href="/builder/new" className="font-medium text-brand underline">
              Create one
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
