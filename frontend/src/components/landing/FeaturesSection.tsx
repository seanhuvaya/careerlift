"use client";

import { motion } from "framer-motion";
import { FeatureCard } from "./FeatureCard";
import { FileStack, Sparkles, GitBranch, ScanSearch } from "lucide-react";

const features = [
  {
    icon: FileStack,
    title: "Multiple base resumes",
    description: "Upload once, tailor forever. Keep separate bases for Data, Backend, or ML—pick the right one per job.",
  },
  {
    icon: Sparkles,
    title: "Smart job tracking",
    description: "Paste a job description and we auto-extract title and company. No more manual data entry.",
  },
  {
    icon: GitBranch,
    title: "Application pipeline",
    description: "Move jobs through to_apply → applied → interviewing → offer. See your funnel at a glance.",
  },
  {
    icon: ScanSearch,
    title: "ATS-optimized",
    description: "Perfect keyword matching every time. Tailored bullets and summary so your resume gets past the bots.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="text-center text-3xl font-bold text-slate-900 sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Built for how you apply
        </motion.h2>
        <motion.p
          className="mx-auto mt-3 max-w-xl text-center text-slate-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          One workflow for base resumes, tailoring, and tracking.
        </motion.p>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
